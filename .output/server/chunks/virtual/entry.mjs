import { v as createError$1, D as defu, l as joinURL, E as parseURL, F as decodePath, G as isScriptProtocol, H as hasProtocol, I as stringifyParsedURL, J as sanitizeStatusCode, K as klona, L as withTrailingSlash, M as withoutTrailingSlash, O as parse, P as parseSetCookie, Q as isEqual, R as getRequestHeader, S as splitCookiesString, T as getResponseHeader, U as getCookie, V as serialize, $ as $fetch, W as setCookie, X as deleteCookie, Y as setResponseStatus$1 } from '../nitro/nitro.mjs';
import { c as createHooks, b as baseURL } from '../routes/renderer.mjs';
import { defineProdDiagnostics } from 'nostics';
import { ansiFormatter } from 'nostics/formatters/ansi';
import { RouterView, useRoute as useRoute$1, parseQuery as parseQuery$1, stringifyQuery as stringifyQuery$1, createMemoryHistory, createRouter, START_LOCATION, isNavigationFailure, NavigationFailureType } from 'vue-router';
import { defineStore, createPinia, setActivePinia, shouldHydrate } from 'pinia';
import { FlatMetaPlugin } from 'unhead/plugins';
import { walkResolver, hasOwn } from 'unhead/utils';
import { c as createApp, p as provide, o as onErrorCaptured, d as onServerPrefetch, f as ssrRenderSuspense, u as unref, g as ssrRenderComponent, h as renderVNode, j as createVNode, k as resolveDynamicComponent, s as shallowReactive, r as reactive, l as effectScope, m as hasInjectionContext, n as inject, w as withAsyncContext, q as mergeProps, v as defineComponent, x as ssrRenderAttrs, y as withCtx, z as getCurrentScope, A as getCurrentInstance, B as toRef, C as h, D as ref, E as computed, F as shallowRef, G as watchEffect, H as onScopeDispose, I as watch, J as defineAsyncComponent, K as cloneVNode, L as createElementBlock, M as isVNode, N as createCommentVNode, O as isRef, P as resolveComponent, Q as camelize, e as escapeHtml, R as customRef, S as toValue, T as nextTick, U as queuePostFlushCb, V as isReadonly, t as toRaw, W as Suspense, X as useSSRContext, Y as Fragment, a as isShallow, i as isReactive } from '../_/vue.mjs';
import axios from 'axios';

function _getAsyncLocalStorage() {
	return globalThis.AsyncLocalStorage || globalThis.process?.getBuiltinModule?.("node:async_hooks")?.AsyncLocalStorage;
}
const _WeakRef = globalThis.WeakRef || class StrongRef {
	#value;
	constructor(value) {
		this.#value = value;
	}
	deref() {
		return this.#value;
	}
};
function createContext(opts = {}) {
	let currentInstance;
	let isSingleton = false;
	const checkConflict = (instance) => {
		if (currentInstance && currentInstance !== instance) throw new Error("Context conflict");
	};
	let als;
	if (opts.asyncContext) {
		const _AsyncLocalStorage = opts.AsyncLocalStorage || _getAsyncLocalStorage();
		if (_AsyncLocalStorage) als = new _AsyncLocalStorage();
		else console.warn("[unctx] `AsyncLocalStorage` is not provided.");
	}
	const _wrapInstance = (instance) => als && instance !== null && typeof instance === "object" ? { __unctx_weak: new _WeakRef(instance) } : instance;
	const _unwrapInstance = (store) => store && store.__unctx_weak ? store.__unctx_weak.deref() : store;
	const _getCurrentInstance = () => {
		if (als) {
			const store = als.getStore();
			if (store !== void 0) return _unwrapInstance(store);
		}
		return currentInstance;
	};
	return {
		use: () => {
			const _instance = _getCurrentInstance();
			if (_instance === void 0) throw new Error("Context is not available");
			return _instance;
		},
		tryUse: () => {
			return _getCurrentInstance() ?? null;
		},
		set: (instance, replace) => {
			if (!replace) checkConflict(instance);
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
				return als ? als.run(_wrapInstance(instance), callback) : callback();
			} finally {
				if (!isSingleton) currentInstance = void 0;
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
				const r = als ? als.run(_wrapInstance(instance), callback) : callback();
				if (!isSingleton) currentInstance = void 0;
				return await r;
			} finally {
				asyncHandlers.delete(onLeave);
			}
		}
	};
}
function createNamespace(defaultOpts = {}) {
	const contexts = {};
	return { get(key, opts = {}) {
		if (!contexts[key]) contexts[key] = createContext({
			...defaultOpts,
			...opts
		});
		return contexts[key];
	} };
}
const _globalThis = typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : typeof global !== "undefined" ? global : {};
const globalKey = "__unctx__";
const defaultNamespace = _globalThis[globalKey] || (_globalThis[globalKey] = createNamespace());
const getContext$1 = (key, opts = {}) => defaultNamespace.get(key, opts);
const asyncHandlersKey = "__unctx_async_handlers__";
const asyncHandlers = _globalThis[asyncHandlersKey] || (_globalThis[asyncHandlersKey] = /* @__PURE__ */ new Set());
function executeAsync(function_) {
	const restores = [];
	for (const leaveHandler of asyncHandlers) {
		const restore = leaveHandler();
		if (restore) restores.push(restore);
	}
	const restore = () => {
		for (const restore of restores) restore();
	};
	let awaitable = function_();
	if (awaitable && typeof awaitable === "object" && "catch" in awaitable) awaitable = awaitable.catch((error) => {
		restore();
		throw error;
	});
	return [awaitable, restore];
}

// virtual:nuxt:%23build%2Ffetch.server.mjs
if (!globalThis.$fetch) globalThis.$fetch = $fetch.create({ baseURL: baseURL() });
// virtual:nuxt:%23build%2Fglobal-polyfills.mjs
if (!("global" in globalThis)) globalThis.global = globalThis;
// node_modules/nuxt/dist/app/internal/context.js
globalThis.__nuxt_app_ctx__ ||= {};
function getContext(key, opts) {
	return getContext$1(key, opts);
}
// node_modules/nuxt/dist/app/diagnostics/_shared.js
/**
* Shared configuration for the runtime (E<N>xxx) diagnostics catalogs.
*
* Catalogs are split by domain and imported directly where used (no barrel),
* so the browser bundle only pulls in the codes a module references. Pair the
* pure-call annotations on each `defineDiagnostics()` with dev-guarded,
* statement-level report calls so report-only diagnostics strip from production.
*
* Codes are stable, fully-qualified `NUXT_E<NNNN>` identifiers. Codes with a
* dedicated docs page resolve a `see:` URL via {@link docsBase}; the rest opt
* out with `docs: false`.
*/
function docsBase(code) {
	return `https://nuxt.com/docs/4.x/errors/${code.replace("NUXT_", "").toLowerCase()}`;
}
var ansi = (open, close) => (s) => `\x1B[${open}m${s}\x1B[${close}m`;
var colors = {
	red: ansi(31, 39),
	yellow: ansi(33, 39),
	cyan: ansi(36, 39),
	gray: ansi(90, 39),
	bold: ansi(1, 22),
	dim: ansi(2, 22)
};
ansiFormatter(colors);
var prodReporter = (diagnostic) => {
	console.error(`[${diagnostic.name}]`);
};
var prodReporters = [prodReporter];
// node_modules/nuxt/dist/app/diagnostics/core.js
/**
* E1xxx
* Core / Nuxt-instance / lifecycle runtime diagnostics.
*/
var appDiagnostics = /* #__PURE__ */ defineProdDiagnostics({
	docsBase,
	reporters: prodReporters
});
// node_modules/nuxt/dist/app/utils.js
var PROBE_ORIGIN_A = "https://a.invalid";
var PROBE_ORIGIN_B = "http://b.invalid";
var PROBE_BASE_A = `${PROBE_ORIGIN_A}/probe/`;
var PROBE_BASE_B = `${PROBE_ORIGIN_B}/probe/`;
function parseAnchorURL(value, base = PROBE_BASE_A) {
	try {
		return new URL(value, base);
	} catch {
		return null;
	}
}
function resolvesWithoutBase(value) {
	const a = parseAnchorURL(value);
	const b = parseAnchorURL(value, PROBE_BASE_B);
	return !!a && !!b && (a.origin !== PROBE_ORIGIN_A || b.origin !== PROBE_ORIGIN_B);
}
/** Whether a URL string is a path rooted at the current origin, so carries no protocol. */
function isRootedPath(value) {
	if (value[0] !== "/" || value[1] === "/" || value[1] === "\\") return false;
	return value[1] !== "	" && value[1] !== "\n" && value[1] !== "\r" || !resolvesWithoutBase(value);
}
/** Whether a URL string carries its own protocol or authority. */
function isAbsoluteHref(value) {
	return !!value && !isRootedPath(value) && resolvesWithoutBase(value);
}
/** The script-capable protocol a URL string would navigate to, or `null` when it is safe. */
function getScriptProtocol(value) {
	if (!value || isRootedPath(value)) return null;
	let resolved = parseAnchorURL(value.replace(/[\u0000-\u001F\u007F\s]+/g, ""));
	while (resolved?.protocol === "view-source:") resolved = parseAnchorURL(resolved.pathname);
	if (!resolved) return "";
	return isScriptProtocol(resolved.protocol) ? resolved.protocol : null;
}
/** Returns the value unchanged when safe to use as an anchor `href`, or `null`. */
function sanitizeAnchorHref(value) {
	return getScriptProtocol(value) === null ? value : null;
}
/** @since 3.9.0 */
function toArray(value) {
	return Array.isArray(value) ? value : [value];
}
// virtual:nuxt:%23build%2Fnuxt.config.mjs
var nuxtLinkDefaults = {
	"componentName": "NuxtLink"};
var asyncDataDefaults = { "deep": false };
// node_modules/nuxt/dist/app/nuxt.js
function getNuxtAppCtx(id = "nuxt-app") {
	return getContext(id, { asyncContext: false });
}
var NuxtPluginIndicator = "__nuxt_plugin";
/** @since 3.0.0 */
function createNuxtApp(options) {
	let hydratingCount = 0;
	const nuxtApp = {
		_id: options.id || "nuxt-app",
		_scope: effectScope(),
		provide: void 0,
		versions: {
			get nuxt() {
				return "4.7.1";
			},
			get vue() {
				return nuxtApp.vueApp.version;
			}
		},
		payload: shallowReactive({
			...options.ssrContext?.payload || {},
			data: shallowReactive({}),
			state: reactive({}),
			once: /* @__PURE__ */ new Set(),
			_errors: shallowReactive({})
		}),
		static: { data: {} },
		runWithContext(fn) {
			if (nuxtApp._scope.active && !getCurrentScope()) return nuxtApp._scope.run(() => callWithNuxt(nuxtApp, fn));
			return callWithNuxt(nuxtApp, fn);
		},
		isHydrating: false,
		deferHydration() {
			if (!nuxtApp.isHydrating) return () => {};
			hydratingCount++;
			let called = false;
			return () => {
				if (called) return;
				called = true;
				hydratingCount--;
				if (hydratingCount === 0) {
					nuxtApp.isHydrating = false;
					return nuxtApp.callHook("app:suspense:resolve");
				}
			};
		},
		_asyncDataPromises: Object.create(null),
		_asyncData: shallowReactive(Object.create(null)),
		_state: shallowReactive({}),
		_payloadRevivers: {},
		...options
	};
	nuxtApp.payload.serverRendered = true;
	if (nuxtApp.ssrContext) {
		nuxtApp.payload.path = nuxtApp.ssrContext.url;
		nuxtApp.ssrContext.nuxt = nuxtApp;
		nuxtApp.ssrContext.payload = nuxtApp.payload;
		nuxtApp.ssrContext.config = {
			public: nuxtApp.ssrContext.runtimeConfig.public,
			app: nuxtApp.ssrContext.runtimeConfig.app
		};
	}
	nuxtApp.hooks = createHooks();
	nuxtApp.hook = nuxtApp.hooks.hook;
	{
		const runHooks = async (hooks, args) => {
			for (const hook of hooks) await nuxtApp.runWithContext(() => hook(...args));
		};
		const contextCaller = runHooks;
		nuxtApp.hooks.callHook = (name, ...args) => nuxtApp.hooks.callHookWith(contextCaller, name, args);
	}
	nuxtApp.callHook = nuxtApp.hooks.callHook;
	nuxtApp.provide = (name, value) => {
		const $name = "$" + name;
		defineGetter(nuxtApp, $name, value);
		defineGetter(nuxtApp.vueApp.config.globalProperties, $name, value);
	};
	defineGetter(nuxtApp.vueApp, "$nuxt", nuxtApp);
	defineGetter(nuxtApp.vueApp.config.globalProperties, "$nuxt", nuxtApp);
	const runtimeConfig = options.ssrContext.runtimeConfig;
	nuxtApp.provide("config", runtimeConfig);
	return nuxtApp;
}
/** @since 3.0.0 */
async function applyPlugin(nuxtApp, plugin) {
	if (typeof plugin === "function") {
		const run = () => nuxtApp.runWithContext(() => plugin(nuxtApp));
		const { provide } = await run() || {};
		if (provide && typeof provide === "object") for (const key in provide) nuxtApp.provide(key, provide[key]);
	}
}
/** @since 3.0.0 */
async function applyPlugins(nuxtApp, plugins) {
	let error;
	for (const plugin of plugins) try {
		await applyPlugin(nuxtApp, plugin);
	} catch (e) {
		if (!nuxtApp.payload.error) throw e;
		error ||= e;
	}
	if (error) throw nuxtApp.payload.error || error;
}
/** @since 3.0.0 */
/* @__NO_SIDE_EFFECTS__ */
function defineNuxtPlugin(plugin) {
	if (typeof plugin === "function") return plugin;
	const _name = plugin._name || plugin.name;
	delete plugin.name;
	return Object.assign(plugin.setup || (() => {}), plugin, {
		[NuxtPluginIndicator]: true,
		_name
	});
}
var definePayloadPlugin = defineNuxtPlugin;
/**
* Ensures that the setup function passed in has access to the Nuxt instance via `useNuxtApp`.
* @param nuxt A Nuxt instance
* @param setup The function to call
* @since 3.0.0
*/
function callWithNuxt(nuxt, setup, args) {
	const fn = () => setup();
	const nuxtAppCtx = getNuxtAppCtx(nuxt._id);
	return nuxt.vueApp.runWithContext(() => nuxtAppCtx.callAsync(nuxt, fn));
}
function tryUseNuxtApp(id) {
	let nuxtAppInstance;
	if (hasInjectionContext()) nuxtAppInstance = getCurrentInstance()?.appContext.app.$nuxt;
	nuxtAppInstance ||= getNuxtAppCtx(id).tryUse();
	return nuxtAppInstance || null;
}
function useNuxtApp(id) {
	const nuxtAppInstance = tryUseNuxtApp(id);
	if (!nuxtAppInstance) throw appDiagnostics.NUXT_E1001();
	return nuxtAppInstance;
}
/** @since 3.0.0 */
/* @__NO_SIDE_EFFECTS__ */
function useRuntimeConfig(_event) {
	return useNuxtApp().$config;
}
function defineGetter(obj, key, val) {
	Object.defineProperty(obj, key, { get: () => val });
}
// node_modules/nuxt/dist/app/components/injections.js
var LayoutMetaSymbol = Symbol("layout-meta");
var LayoutSymbol = Symbol("layout");
var PageRouteSymbol = Symbol("route");
// node_modules/nuxt/dist/app/error.js
var NUXT_ERROR_SIGNATURE = "__nuxt_error";
/** @since 3.0.0 */
var isNuxtError = (error) => !!error && typeof error === "object" && "__nuxt_error" in error;
/** @since 3.0.0 */
var createError = (error) => {
	if (isNuxtError(error)) return error;
	if (typeof error !== "string" && error?.statusText) error.message ??= error.statusText;
	const nuxtError = createError$1(error ?? {});
	Object.defineProperty(nuxtError, NUXT_ERROR_SIGNATURE, {
		value: true,
		configurable: false,
		writable: false
	});
	if (typeof nuxtError.status !== "number") {
		Object.defineProperty(nuxtError, "status", {
			get: () => nuxtError.statusCode,
			configurable: true
		});
		Object.defineProperty(nuxtError, "statusText", {
			get: () => nuxtError.statusMessage,
			configurable: true
		});
	}
	return nuxtError;
};
/** An error raised deliberately with an HTTP status, as h3 recognises one. */
function isHTTPError(value) {
	return value instanceof Error && value.constructor?.__h3_error__ === true;
}
/**
* Wrap whatever the app threw. Anything other than an HTTP error is marked `unhandled`,
* which keeps its message and `data` out of the response and the payload. In development
* the thrown value and where the app was are remembered for the error report.
*
* @internal
*/
function createErrorFromThrown(thrown, context) {
	const error = createError(thrown);
	if (error !== thrown && !isHTTPError(thrown)) error.unhandled = true;
	return error;
}
/**
* Whether an error thrown on the server should be masked from the client.
*
* Only errors deliberately raised with an HTTP status and `$fetch` errors with a
* response status share their status, message and data.
*
* @internal
*/
function isUntrustedError(error) {
	if (error instanceof Error && error.name === "FetchError" && typeof error.status === "number") return false;
	return !!createErrorFromThrown(error).unhandled;
}
// node_modules/nuxt/dist/app/diagnostics/navigation.js
/**
* E2xxx
* Navigation / routing / middleware runtime diagnostics.
*/
var navigationDiagnostics = /* #__PURE__ */ defineProdDiagnostics({
	docsBase,
	reporters: prodReporters
});
// node_modules/nuxt/dist/app/components/vfor.js
/**
* Upper bound on `v-for` iterations expanded server-side in a server component or island.
* Island props are attacker-controllable, so a large numeric `v-for` source is a
* memory-amplification vector; this caps it.
*
* @internal
*/
var MAX_VFOR_LENGTH = 1e4;
/**
* Clamp a numeric `v-for` source before iteration. Only numbers are bounded (the
* amplification vector); other sources are returned unchanged.
*
* @internal
*/
function vforBound(source) {
	if (typeof source !== "number" || source <= 1e4) return source;
	return MAX_VFOR_LENGTH;
}
// node_modules/nuxt/dist/app/components/utils.js
/**
* Internal utility
* @private
*/
var _wrapInTransition = (props, children) => {
	return { default: () => children.default?.() };
};
function getRouteKey(route) {
	const key = route.meta.key ?? route.path;
	return typeof key === "function" ? key(route) : key;
}
/**
* Utility used within router guards
* return true if the route has been changed with a page change during navigation
*/
function isChangingPage(to, from) {
	if (to === from || from === START_LOCATION) return false;
	if (getRouteKey(to) !== getRouteKey(from)) return true;
	return !to.matched.every((comp, index) => comp.components && comp.components.default === from.matched[index]?.components?.default);
}
var VALID_TAG_RE = /^[a-z][a-z0-9-]*$/i;
/** Return `tag` if it is a safe HTML tag name, otherwise `fallback`. */
function sanitizeTag(tag, fallback) {
	return tag && VALID_TAG_RE.test(tag) ? tag : fallback;
}
/**
* Internal utility
* @private
*/
function _mergeTransitionProps(routeProps) {
	const _props = [];
	for (const prop of routeProps) {
		if (!prop) continue;
		_props.push({
			...prop,
			onAfterLeave: prop.onAfterLeave ? toArray(prop.onAfterLeave) : void 0,
			onBeforeLeave: prop.onBeforeLeave ? toArray(prop.onBeforeLeave) : void 0
		});
	}
	return defu(..._props);
}
function _startTransition(nuxtApp) {
	nuxtApp["~transitionPromise"] ||= new Promise((resolve) => {
		nuxtApp["~transitionFinish"] = resolve;
	});
}
function _finishTransition(nuxtApp) {
	nuxtApp["~transitionFinish"]?.();
	delete nuxtApp["~transitionFinish"];
	delete nuxtApp["~transitionPromise"];
}
function _getHashElementScrollMarginTop(hash) {
	const elem = (void 0).getElementById(hash.slice(1));
	if (!elem) return 0;
	return (Number.parseFloat(getComputedStyle(elem).scrollMarginTop) || 0) + (Number.parseFloat(getComputedStyle((void 0).documentElement).scrollPaddingTop) || 0);
}
function _calculatePosition(to, from, savedPosition, defaultHashScrollBehaviour) {
	if (savedPosition) return savedPosition;
	if (to.hash) return {
		el: to.hash,
		top: _getHashElementScrollMarginTop(to.hash),
		behavior: isChangingPage(to, from) ? defaultHashScrollBehaviour : "instant"
	};
	return {
		left: 0,
		top: 0
	};
}
var virtual_nuxt__23build_2Frouter_options_default = {
	hashMode: false,
	scrollBehaviorType: "auto",
	sensitive: false,
	scrollBehavior(to, from, savedPosition) {
		const nuxtApp = useNuxtApp();
		const router = useRouter();
		const hashScrollBehaviour = router.options?.scrollBehaviorType ?? "auto";
		if (from === START_LOCATION && !savedPosition && !to.hash) return false;
		if (to.path.replace(/\/$/, "") === from.path.replace(/\/$/, "")) {
			if (from.hash && !to.hash) return savedPosition ?? {
				left: 0,
				top: 0
			};
			if (to.hash) return {
				el: to.hash,
				top: _getHashElementScrollMarginTop(to.hash),
				behavior: hashScrollBehaviour
			};
			return false;
		}
		if ((typeof to.meta.scrollToTop === "function" ? to.meta.scrollToTop(to, from) : to.meta.scrollToTop) === false) return false;
		if (from === START_LOCATION) return _calculatePosition(to, from, savedPosition, hashScrollBehaviour);
		return new Promise((resolve) => {
			const doScroll = () => {
				requestAnimationFrame(() => {
					if (router.currentRoute.value.fullPath !== to.fullPath) {
						resolve(false);
						return;
					}
					resolve(_calculatePosition(to, from, savedPosition, hashScrollBehaviour));
				});
			};
			nuxtApp.hooks.hookOnce("page:loading:end", () => {
				const transitionPromise = nuxtApp["~transitionPromise"];
				if (transitionPromise) transitionPromise.then(doScroll);
				else doScroll();
			});
		});
	}
};
// virtual:nuxt:%23build%2Fpages.mjs
var parseQuery = (search) => (virtual_nuxt__23build_2Frouter_options_default.parseQuery || parseQuery$1)(search[0] === "?" ? search.slice(1) : search);
var stringifyQuery = (query) => (virtual_nuxt__23build_2Frouter_options_default.stringifyQuery || stringifyQuery$1)(query);
// node_modules/nuxt/dist/app/composables/router.js
/** @since 3.0.0 */
var useRouter = (() => {
	return useNuxtApp()?.$router;
});
/**
* Whether the current effect scope is (a descendant of) the component instance's scope.
* A detached scope (e.g. `createSharedComposable`) outlives the component, so the
* per-page route injected there would freeze after navigation (#18903).
*/
function getParentScope(scope) {
	const internal = scope;
	return internal.parent ?? internal.subs?.sub;
}
function isScopeWithinInstance(instance) {
	const instanceScope = instance.scope;
	let scope = getCurrentScope();
	while (scope) {
		if (scope === instanceScope) return true;
		scope = getParentScope(scope);
	}
	return false;
}
/** @since 3.0.0 */
var useRoute = (() => {
	if (hasInjectionContext()) {
		const instance = getCurrentInstance();
		if (!instance || isScopeWithinInstance(instance)) return inject(PageRouteSymbol, useNuxtApp()._route);
	}
	return useNuxtApp()._route;
});
/** @since 3.0.0 */
/* @__NO_SIDE_EFFECTS__ */
function defineNuxtRouteMiddleware(middleware) {
	return middleware;
}
/** @since 3.0.0 */
var isProcessingMiddleware = () => {
	try {
		if (useNuxtApp()._processingMiddleware) return true;
	} catch {
		return false;
	}
	return false;
};
var HTML_ATTR_UNSAFE_RE = /[&"'<>]/g;
var HTML_ATTR_ENCODE_MAP = {
	"&": "&amp;",
	"\"": "&quot;",
	"'": "&#x27;",
	"<": "&lt;",
	">": "&gt;"
};
function encodeForHtmlAttr(value) {
	return value.replace(HTML_ATTR_UNSAFE_RE, (c) => HTML_ATTR_ENCODE_MAP[c]);
}
function navigateTo(to, options) {
	to ||= "/";
	const toPath = typeof to === "string" ? to : "path" in to ? resolveRouteObject(to) : useRouter().resolve(to).href;
	if (options?.open) {
		const protocol = getScriptProtocol(toPath);
		if (protocol !== null) throw navigationDiagnostics.NUXT_E2002({
			toPath,
			protocol
		});
		return Promise.resolve();
	}
	const isExternalHost = isAbsoluteHref(toPath);
	const isExternal = options?.external || isExternalHost;
	if (isExternal) {
		if (!options?.external) throw navigationDiagnostics.NUXT_E2001({ toPath });
		const protocol = getScriptProtocol(toPath);
		if (protocol !== null) throw navigationDiagnostics.NUXT_E2002({
			toPath,
			protocol
		});
	}
	const inMiddleware = isProcessingMiddleware();
	const router = useRouter();
	const nuxtApp = useNuxtApp();
	if (nuxtApp.ssrContext) {
		const fullPath = typeof to === "string" || isExternal ? toPath : router.resolve(to).fullPath || "/";
		let location = isExternal ? toPath : joinURL((/* @__PURE__ */ useRuntimeConfig()).app.baseURL, fullPath);
		const redirect = async function(response) {
			const encodedHeader = encodeURL(location, isExternalHost);
			const encodedLoc = encodeForHtmlAttr(encodedHeader);
			nuxtApp.ssrContext["~renderResponse"] = {
				statusCode: sanitizeStatusCode(options?.redirectCode || 302, 302),
				body: `<!DOCTYPE html><html><head><meta http-equiv="refresh" content="0; url=${encodedLoc}"></head></html>`,
				headers: { location: encodedHeader }
			};
			await nuxtApp.callHook("app:redirected");
			return response;
		};
		if (!isExternal && inMiddleware) {
			let expectedPath = fullPath;
			if (typeof to === "string" && toPath.includes("?")) {
				const target = router.resolve(to);
				expectedPath = router.resolve({
					path: target.path,
					query: target.query,
					hash: target.hash
				}).fullPath || "/";
				location = joinURL((/* @__PURE__ */ useRuntimeConfig()).app.baseURL, expectedPath);
			}
			router.afterEach((final) => final.fullPath === expectedPath ? redirect(false) : void 0);
			return to;
		}
		return redirect(!inMiddleware ? void 0 : false);
	}
	if (isExternal) {
		nuxtApp._cookieWriters?.forEach((write) => write());
		(void 0).addEventListener("pagehide", (event) => {
			if (!event.persisted) nuxtApp._scope.stop();
		}, { once: true });
		if (options?.replace) (void 0).replace(toPath);
		else (void 0).href = toPath;
		if (inMiddleware) {
			if (!nuxtApp.isHydrating) return false;
			return new Promise(() => {});
		}
		return Promise.resolve();
	}
	const encodedTo = typeof to === "string" ? encodeRoutePath(to) : to;
	return options?.replace ? router.replace(encodedTo) : router.push(encodedTo);
}
/**
* @internal
*/
function resolveRouteObject(to) {
	const parsed = parseURL(to.path || "");
	const search = stringifyQuery({
		...parsed.search && parseQuery(parsed.search),
		...to.query
	});
	parsed.search = search && "?" + search;
	return stringifyParsedURL(parsed) + (to.hash || "");
}
/**
* @internal
*/
function encodeURL(location, isExternalHost = false) {
	const url = new URL(location, "http://localhost");
	if (!isExternalHost) return url.pathname.replace(/^\/{2,}/, "/") + url.search + url.hash;
	if (location.startsWith("//")) return url.toString().replace(url.protocol, "");
	return url.toString();
}
/**
* Encode the pathname of a route location string. Ensures decoded paths like
* `/café` are percent-encoded to match vue-router's encoded route records.
* Already-encoded paths are not double-encoded.
* @internal
*/
function encodeRoutePath(url) {
	const parsed = parseURL(url);
	return encodeVueRouterPath(decodePath(parsed.pathname)) + parsed.search + parsed.hash;
}
var ENC_PIPE_RE = /%7C/g;
var ENC_BRACKET_OPEN_RE = /%5B/g;
var ENC_BRACKET_CLOSE_RE = /%5D/g;
var ENC_ENC_SLASH_RE = /%252F/gi;
var HASH_RE = /#/g;
var QUESTION_MARK_RE = /\?/g;
/**
* Apply vue-router's own path encoding, which leaves sub-delimiters like `&`
* and `+` literal. This must stay in sync with `encodeVueRouterPath` in
* `unrouting`, which encodes the route records we need to match against.
*/
function encodeVueRouterPath(value) {
	return encodeURI(value).replace(ENC_PIPE_RE, "|").replace(ENC_BRACKET_OPEN_RE, "[").replace(ENC_BRACKET_CLOSE_RE, "]").replace(HASH_RE, "%23").replace(QUESTION_MARK_RE, "%3F").replace(ENC_ENC_SLASH_RE, "%2F");
}
// node_modules/nuxt/dist/app/composables/error.js
/** @since 3.0.0 */
var useError = /* @__NO_SIDE_EFFECTS__ */ () => toRef(useNuxtApp().payload, "error");
/** @since 3.0.0 */
var showError = (error) => {
	const nuxtError = createError(error);
	try {
		const error = /* @__PURE__ */ useError();
		error.value ||= nuxtError;
	} catch {
		throw nuxtError;
	}
	return nuxtError;
};
/**
* Call a user-provided `app.config.errorHandler` for an error stopped by an
* `onErrorCaptured` hook, which prevents Vue from invoking it (#22691).
*
* @internal
*/
var _invokeAppErrorHandler = (nuxtApp, err, target, info) => {
	const errorHandler = nuxtApp.vueApp.config.errorHandler;
	if (errorHandler && !errorHandler.__nuxt_default) try {
		errorHandler(err, target, info);
	} catch (handlerError) {
		console.error("[nuxt] Error in `app.config.errorHandler`", handlerError);
	}
};
/**
* Show the error page unless the current client is a crawler, in which case the
* bot receives the already server-rendered HTML instead (#32137, #35338).
*
* @internal
*/
var _showErrorUnlessCrawler = async (nuxtApp, error) => {
	await nuxtApp.runWithContext(() => showError(createErrorFromThrown(error)));
};
// @__NO_SIDE_EFFECTS__
function injectHead$1() {
	const instance = hasInjectionContext() && inject("usehead");
	if (instance) return instance;
	throw new Error("useHead() was called without provide context, ensure you call it through the setup() function.");
}
// node_modules/@unhead/vue/dist/shared/vue.CRUyf2JW.mjs
var resolveRefs = (_, value) => unref(value);
function useHead$1(input, options = {}) {
	const head = options.head || /* @__PURE__ */ injectHead$1();
	if (head.ssr) return head.push(input || {}, options);
	const scope = getCurrentScope();
	if (scope && !scope.active) return {
		patch() {},
		dispose() {},
		_i: -1
	};
	const deactivated = ref(false);
	if (options.onRendered && scope) {
		const _onRendered = options.onRendered;
		options = {
			...options,
			onRendered: (ctx) => scope.run(() => _onRendered(ctx))
		};
	}
	let entry;
	watchEffect(() => {
		const i = deactivated.value ? {} : walkResolver(input, resolveRefs);
		if (entry) entry.patch(i);
		else entry = head.push(i, options);
	});
	if (getCurrentInstance()) ; else if (scope) onScopeDispose(() => entry.dispose());
	return entry;
}
function normalizeSeoMetaInput(input) {
	if (input._flatMeta) return input;
	const meta = {};
	for (const key in input) {
		if (!hasOwn(input, key) || key === "title" || key === "titleTemplate") continue;
		meta[key] = input[key];
	}
	return {
		title: input.title,
		titleTemplate: input.titleTemplate,
		_flatMeta: meta
	};
}
function useSeoMeta$1(input = {}, options = {}) {
	(options.head || /* @__PURE__ */ injectHead$1()).use(FlatMetaPlugin);
	const entry = useHead$1(normalizeSeoMetaInput(input), options);
	const corePatch = entry.patch;
	if (!entry.__patched) {
		entry.patch = (input2) => corePatch(normalizeSeoMetaInput(input2));
		entry.__patched = true;
	}
	return entry;
}
// node_modules/nuxt/dist/app/diagnostics/manifest.js
/**
* E5xxx
* App manifest / route-rules runtime diagnostics.
*/
var manifestDiagnostics = /* #__PURE__ */ defineProdDiagnostics({
	docsBase,
	reporters: prodReporters
});
// virtual:nuxt:%23build%2Froute-rules.mjs
var virtual_nuxt__23build_2Froute_rules_default = () => ({});
// node_modules/nuxt/dist/app/composables/manifest.js
function routeRulesMatcher(path) {
	return virtual_nuxt__23build_2Froute_rules_default();
}
function getRouteRules(arg) {
	const path = typeof arg === "string" ? arg : arg.path;
	try {
		return routeRulesMatcher(path);
	} catch (e) {
		manifestDiagnostics.NUXT_E5003({
			path,
			cause: e
		});
		return {};
	}
}
// node_modules/nuxt/dist/app/diagnostics/state.js
/**
* E7xxx
* Payload / state / cookie runtime diagnostics.
*/
var stateDiagnostics = /* #__PURE__ */ defineProdDiagnostics({
	docsBase,
	reporters: prodReporters
});
// node_modules/nuxt/dist/app/composables/payload.js
/**
* This is an experimental function for configuring passing rich data from server -> client.
* @since 3.4.0
*/
function definePayloadReducer(name, reduce) {
	useNuxtApp().ssrContext["~payloadReducers"][name] = reduce;
}
// node_modules/@pinia/nuxt/dist/runtime/payload-plugin.js
var payloadPlugin = definePayloadPlugin(() => {
	definePayloadReducer("skipHydrate", (data) => !shouldHydrate(data) && 1);
});
// node_modules/nuxt/dist/head/runtime/island-head.js
/**
* No-op `head.push` until the returned `unfreeze` runs. Plugin/transformer
* augmentations on the same head are unaffected.
*/
function freezeHead(head) {
	const realPush = head.push;
	head.push = () => ({
		dispose: () => {},
		patch: () => {},
		_i: 0
	});
	return () => {
		head.push = realPush;
	};
}
// virtual:nuxt:%23build%2Funhead.config.mjs
var appComponentHead = [];
// node_modules/nuxt/dist/head/runtime/plugins/unhead.server.js
var plugin$3 = /* @__PURE__ */ defineNuxtPlugin({
	name: "nuxt:head",
	enforce: "pre",
	setup(nuxtApp) {
		const head = nuxtApp.ssrContext.head;
		if (nuxtApp.ssrContext.islandContext) {
			const unfreeze = freezeHead(head);
			nuxtApp.hooks.hookOnce("app:created", unfreeze);
		} else if (appComponentHead.length) nuxtApp.hooks.hookOnce("vue:setup", () => {
			for (const input of appComponentHead) head.push(input);
		});
		nuxtApp.vueApp.use(head);
	}
});
// node_modules/nuxt/dist/pages/runtime/utils.js
var ROUTE_KEY_PARENTHESES_RE = /(:\w+)\([^)]+\)/g;
var ROUTE_KEY_SYMBOLS_RE = /(:\w+)[?+*]/g;
var ROUTE_KEY_NORMAL_RE = /:\w+/g;
var interpolatePath = (route, match) => {
	return match.path.replace(ROUTE_KEY_PARENTHESES_RE, "$1").replace(ROUTE_KEY_SYMBOLS_RE, "$1").replace(ROUTE_KEY_NORMAL_RE, (r) => route.params[r.slice(1)]?.toString() || "");
};
var generateRouteKey = (routeProps, override) => {
	const matchedRoute = routeProps.route.matched.find((m) => m.components?.default === routeProps.Component.type);
	const source = matchedRoute?.meta.key ?? (matchedRoute && interpolatePath(routeProps.route, matchedRoute));
	return typeof source === "function" ? source(routeProps.route) : source;
};
/**
* Shares a lazy route component import between every router created from the route table,
* as vue-router only caches the resolved component per router.
* @internal
*/
function memoizeRouteComponent(load) {
	let promise;
	return () => promise ||= load().catch((error) => {
		promise = void 0;
		throw error;
	});
}
// app/pages/my-activities/academic-activity/add.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$157 = {
	layout: "app",
	requiresAuth: true
};
// app/pages/my-activities/applications/add.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$156 = {
	layout: "app",
	requiresAuth: true
};
// app/pages/my-activities/news/add.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$155 = {
	layout: "app",
	requiresAuth: true
};
// app/pages/my-activities/researches/add.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$154 = {
	layout: "app",
	requiresAuth: true
};
// app/pages/settings/academic-activity/add.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$153 = {
	layout: "admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/settings/ec-committees/add.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$152 = {
	layout: "admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/settings/news/add.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$151 = {
	layout: "admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/settings/notices/add.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$150 = {
	layout: "admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/settings/publications/add.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$149 = {
	layout: "admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/my-activities/academic-activity/[id]/edit.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$148 = {
	layout: "app",
	requiresAuth: true
};
// app/pages/my-activities/applications/[id]/edit.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$147 = {
	layout: "app",
	requiresAuth: true
};
// app/pages/my-activities/applications/[id]/show.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$146 = {
	layout: "app",
	requiresAuth: true
};
// app/pages/my-activities/news/[id]/edit.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$145 = {
	layout: "app",
	requiresAuth: true
};
// app/pages/my-activities/researches/[id]/edit.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$144 = {
	layout: "app",
	requiresAuth: true
};
// app/pages/my-activities/researches/[id]/show.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$143 = {
	layout: "app",
	requiresAuth: true
};
// app/pages/settings/academic-activity/[id]/edit.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$142 = {
	layout: "admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/settings/ec-committees/[id]/edit.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$141 = {
	layout: "admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/settings/news/[id]/edit.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$140 = {
	layout: "admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/settings/notices/[id]/edit.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$139 = {
	layout: "admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/settings/publications/[id]/edit.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$138 = {
	layout: "admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/settings/publications/[id]/orders.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$137 = {
	layout: "admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/settings/publications/[id]/payment.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$136 = {
	layout: "app",
	requiresAuth: true
};
// app/pages/print/event-response/[id]/[regId].vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$135 = {
	layout: "admin",
	requiresAuth: true
};
// app/pages/print/event-response/[id]/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$134 = {
	layout: "admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/print/member-list/[id].vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$133 = {
	layout: "admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/settings/institutes/[id].vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$132 = {
	layout: "admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/settings/journals/[id].vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$131 = {
	layout: "admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/settings/user-list/[id].vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$130 = {
	layout: "admin",
	roles: ["Admin", "Super Admin"]
};
// app/pages/articles/published.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$129 = { layout: "home" };
// app/pages/articles/submit.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$128 = { layout: "home" };
// app/pages/conference-admin/new.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$127 = {
	layout: "conference-admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/event-list/add.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$126 = {
	layout: "admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/members/create.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$125 = {
	layout: "admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/my-activities/academic-activity/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$124 = {
	layout: "app",
	requiresAuth: true
};
// app/pages/my-activities/applications/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$123 = {
	layout: "app",
	requiresAuth: true
};
// app/pages/my-activities/news/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$122 = {
	layout: "app",
	requiresAuth: true
};
// app/pages/my-activities/researches/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$121 = {
	layout: "app",
	requiresAuth: true
};
// app/pages/my-activities/videos/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$120 = {
	layout: "app",
	requiresAuth: true
};
// app/pages/my-articles/add.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$119 = {
	layout: "app",
	requiresAuth: true
};
// app/pages/my-membership/attachments.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$118 = {
	layout: "app",
	requiresAuth: true
};
// app/pages/my-membership/edit.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$117 = {
	layout: "app",
	requiresAuth: true
};
// app/pages/my-membership/payment.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$116 = {
	layout: "app",
	requiresAuth: true
};
// app/pages/my-membership/payment-for-life-member.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$115 = {
	layout: "app",
	requiresAuth: true
};
// app/pages/my-membership/payment-renew.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$114 = {
	layout: "app",
	requiresAuth: true
};
// app/pages/my-membership/register.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$113 = {
	layout: "app",
	requiresAuth: true
};
// app/pages/my-profile/change-password.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$112 = {
	layout: "app",
	requiresAuth: true
};
// app/pages/my-profile/update.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$111 = {
	layout: "app",
	requiresAuth: true
};
// app/pages/print/event-response/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$110 = {
	layout: "admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/print/member-list/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$109 = {
	layout: "admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/print/payments/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$108 = {
	layout: "admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/researches/published.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$107 = { layout: "home" };
// app/pages/researches/submit.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$106 = { layout: "home" };
// app/pages/settings/academic-activity/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$105 = {
	layout: "admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/settings/ec-committees/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$104 = {
	layout: "admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/settings/gallery/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$103 = {
	layout: "admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/settings/institutes/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$102 = {
	layout: "admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/settings/journals/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$101 = {
	layout: "admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/settings/membership-fees/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$100 = {
	layout: "admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/settings/news/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$99 = {
	layout: "admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/settings/notices/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$98 = {
	layout: "admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/settings/publications/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$97 = {
	layout: "admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/settings/site-content.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$96 = {
	layout: "admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/settings/user-list/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$95 = {
	layout: "admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/settings/videos/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$94 = {
	layout: "admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/events/[eventId]/abstracts/form.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$93 = {
	layout: "home",
	requiresAuth: true
};
// app/pages/events/[eventId]/abstracts/submission-success.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$92 = {
	layout: "home",
	requiresAuth: true
};
// app/pages/events/[eventId]/registrations/form.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$91 = {
	layout: "home",
	requiresAuth: true
};
// app/pages/event-list/[id]/registrations/[editId]/edit.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$90 = {
	layout: "admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/events/[eventId]/registrations/[registrationId]/payment.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$89 = {
	layout: "home",
	requiresAuth: true
};
// app/pages/event-list/[id]/registrations/[regId].vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$88 = {
	layout: "admin",
	requiresAuth: true
};
// app/pages/event-list/[id]/submitted-abstracts/[abstractId]/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$87 = {
	layout: "admin",
	requiresAuth: true
};
// app/pages/applications/[id]/show.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$86 = {
	layout: "admin",
	requiresAuth: true
};
// app/pages/articles/[id]/public-show.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$85 = { layout: "home" };
// app/pages/articles/[id]/show.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$84 = {
	layout: "admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/event-list/[id]/certificate-template.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$83 = {
	layout: "admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/event-list/[id]/duplicate.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$82 = {
	layout: "admin",
	requiresAuth: true
};
// app/pages/event-list/[id]/edit.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$81 = {
	layout: "admin",
	requiresAuth: true
};
// app/pages/event-list/[id]/edit-properties.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$80 = {
	layout: "admin",
	requiresAuth: true
};
// app/pages/event-list/[id]/form.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$79 = {
	layout: "admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/event-list/[id]/publish-on-date.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$78 = {
	layout: "admin",
	requiresAuth: true
};
// app/pages/event-list/[id]/response.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$77 = {
	layout: "admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/event-list/[id]/show.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$76 = {
	layout: "admin",
	requiresAuth: true
};
// app/pages/event-list/[id]/submitted-abstracts/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$75 = {
	layout: "admin",
	requiresAuth: true
};
// app/pages/events/[eventId]/show.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$74 = { layout: "home" };
// app/pages/members/[id]/attachments.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$73 = {
	layout: "admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/members/[id]/edit.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$72 = {
	layout: "admin",
	roles: ["Admin", "Super Admin"]
};
// app/pages/members/[id]/payment.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$71 = {
	layout: "admin",
	requiresAuth: true
};
// app/pages/members/[id]/show.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$70 = {
	layout: "admin",
	roles: ["Admin", "Super Admin"]
};
// app/pages/my-articles/[id]/edit.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$69 = {
	layout: "app",
	requiresAuth: true
};
// app/pages/my-articles/[id]/show.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$68 = {
	layout: "app",
	requiresAuth: true
};
// app/pages/my-registrations/[regId]/edit.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$67 = {
	layout: "app",
	requiresAuth: true
};
// app/pages/my-registrations/[regId]/show.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$66 = {
	layout: "app",
	requiresAuth: true
};
// app/pages/notices/[id]/show.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$65 = { layout: "home" };
// app/pages/researches/[id]/public-show.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$64 = { layout: "home" };
// app/pages/researches/[id]/show.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$63 = {
	layout: "admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/academic-activities/[id].vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$62 = { layout: "home" };
// app/pages/certificates/[code].vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$61 = { layout: "home" };
// app/pages/conference-admin/[id]/registrations/[regId].vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$60 = {
	layout: "conference-admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/conference-admin/[id]/abstracts.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$59 = {
	layout: "conference-admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/conference-admin/[id]/award-applications.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$58 = {
	layout: "conference-admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/conference-admin/[id]/awards.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$57 = {
	layout: "conference-admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/conference-admin/[id]/categories.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$56 = {
	layout: "conference-admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/conference-admin/[id]/certificates.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$55 = {
	layout: "conference-admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/conference-admin/[id]/committee.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$54 = {
	layout: "conference-admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/conference-admin/[id]/content.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$53 = {
	layout: "conference-admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/conference-admin/[id]/diary.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$52 = {
	layout: "conference-admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/conference-admin/[id]/donations.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$51 = {
	layout: "conference-admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/conference-admin/[id]/gallery.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$50 = {
	layout: "conference-admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/conference-admin/[id]/guests.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$49 = {
	layout: "conference-admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/conference-admin/[id]/home-highlights.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$48 = {
	layout: "conference-admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/conference-admin/[id]/journal.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$47 = {
	layout: "conference-admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/conference-admin/[id]/program.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$46 = {
	layout: "conference-admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/conference-admin/[id]/registrations/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$45 = {
	layout: "conference-admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/conference-admin/[id]/settings.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$44 = {
	layout: "conference-admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/conference-admin/[id]/speakers.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$43 = {
	layout: "conference-admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/conference-admin/[id]/sponsors.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$42 = {
	layout: "conference-admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/conference-admin/[id]/video-gallery.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$41 = {
	layout: "conference-admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/conference-admin/[id]/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$40 = {
	layout: "conference-admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/conference-admin/[id].vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$39 = {
	layout: "conference-admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/journal/[id].vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$38 = { layout: "home" };
// app/pages/news/[id].vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$37 = { layout: "home" };
// app/pages/publications/[id].vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$36 = { layout: "home" };
// app/pages/about.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$35 = { layout: "home" };
// app/pages/academic-activities/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$34 = { layout: "home" };
// app/pages/admin/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$33 = {
	layout: "admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/applications/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$32 = {
	layout: "admin",
	requiresAuth: true
};
// app/pages/articles/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$31 = {
	layout: "admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/conference-admin/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$30 = {
	layout: "conference-admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/contact.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$29 = { layout: "home" };
// app/pages/dashboard/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$28 = {
	layout: "app",
	requiresAuth: true
};
// app/pages/ec-committee/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$27 = { layout: "home" };
// app/pages/event-list/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$26 = {
	layout: "admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/events/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$25 = { layout: "home" };
// app/pages/find-physiatrist/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$24 = { layout: "home" };
// app/pages/general-members/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$23 = { layout: "home" };
// app/pages/join.vue?macro=true
var __nuxt_page_meta$22 = { layout: "home" };
// app/pages/journal/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$21 = { layout: "home" };
// app/pages/life-members/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$20 = { layout: "home" };
// app/pages/members/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$19 = {
	layout: "admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/membership.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$18 = { layout: "home" };
// app/pages/my-activities/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$17 = {
	layout: "app",
	requiresAuth: true
};
// app/pages/my-articles/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$16 = {
	layout: "app",
	requiresAuth: true
};
// app/pages/my-membership/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$15 = {
	layout: "app",
	requiresAuth: true
};
// app/pages/my-payments/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$14 = {
	layout: "app",
	requiresAuth: true
};
// app/pages/my-profile/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$13 = {
	layout: "app",
	requiresAuth: true
};
// app/pages/my-publication/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$12 = {
	layout: "app",
	requiresAuth: true
};
// app/pages/my-registrations/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$11 = {
	layout: "app",
	requiresAuth: true
};
// app/pages/news/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$10 = { layout: "home" };
// app/pages/notices/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$9 = { layout: "home" };
// app/pages/print/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$8 = {
	layout: "admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/privacy.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$7 = { layout: "home" };
// app/pages/publications/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$6 = { layout: "home" };
// app/pages/researches/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$5 = {
	layout: "admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/return-refund-policy.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$4 = { layout: "home" };
// app/pages/settings/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$3 = {
	layout: "admin",
	requiresAuth: true,
	roles: ["Admin", "Super Admin"]
};
// app/pages/terms.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$2 = { layout: "home" };
// app/pages/videos/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta$1 = { layout: "home" };
// app/pages/index.vue?macro=true&vue&type=script&setup=true&lang.ts
var __nuxt_page_meta = { layout: "home" };
// virtual:nuxt:%23build%2Froutes.mjs
var virtual_nuxt__23build_2Froutes_default = [
	{
		name: "my-activities-academic-activity-add",
		path: "/my-activities/academic-activity/add",
		meta: {
			...__nuxt_page_meta$157 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/add-Dt0LtnO8.mjs'))
	},
	{
		name: "my-activities-applications-add",
		path: "/my-activities/applications/add",
		meta: {
			...__nuxt_page_meta$156 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/add-CZYldH0K.mjs'))
	},
	{
		name: "my-activities-news-add",
		path: "/my-activities/news/add",
		meta: {
			...__nuxt_page_meta$155 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/add-BeqLc2Bv.mjs'))
	},
	{
		name: "my-activities-researches-add",
		path: "/my-activities/researches/add",
		meta: {
			...__nuxt_page_meta$154 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/add-DrTEKFmz.mjs'))
	},
	{
		name: "settings-academic-activity-add",
		path: "/settings/academic-activity/add",
		meta: {
			...__nuxt_page_meta$153 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/add-K4aYKil_.mjs'))
	},
	{
		name: "settings-ec-committees-add",
		path: "/settings/ec-committees/add",
		meta: {
			...__nuxt_page_meta$152 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/add-w9S4oPBq.mjs'))
	},
	{
		name: "settings-news-add",
		path: "/settings/news/add",
		meta: {
			...__nuxt_page_meta$151 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/add-fmYH5P5h.mjs'))
	},
	{
		name: "settings-notices-add",
		path: "/settings/notices/add",
		meta: {
			...__nuxt_page_meta$150 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/add-D0GGHsIn.mjs'))
	},
	{
		name: "settings-publications-add",
		path: "/settings/publications/add",
		meta: {
			...__nuxt_page_meta$149 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/add-DN0v344j.mjs'))
	},
	{
		name: "my-activities-academic-activity-id-edit",
		path: "/my-activities/academic-activity/:id()/edit",
		meta: {
			...__nuxt_page_meta$148 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/edit-B9dbQ3rm.mjs'))
	},
	{
		name: "my-activities-applications-id-edit",
		path: "/my-activities/applications/:id()/edit",
		meta: {
			...__nuxt_page_meta$147 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/edit-CV7qcup7.mjs'))
	},
	{
		name: "my-activities-applications-id-show",
		path: "/my-activities/applications/:id()/show",
		meta: {
			...__nuxt_page_meta$146 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/show-SrQac3e7.mjs'))
	},
	{
		name: "my-activities-news-id-edit",
		path: "/my-activities/news/:id()/edit",
		meta: {
			...__nuxt_page_meta$145 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/edit-kxsExHHf.mjs'))
	},
	{
		name: "my-activities-researches-id-edit",
		path: "/my-activities/researches/:id()/edit",
		meta: {
			...__nuxt_page_meta$144 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/edit-DPfXFBOg.mjs'))
	},
	{
		name: "my-activities-researches-id-show",
		path: "/my-activities/researches/:id()/show",
		meta: {
			...__nuxt_page_meta$143 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/show-BzkTEx4u.mjs'))
	},
	{
		name: "settings-academic-activity-id-edit",
		path: "/settings/academic-activity/:id()/edit",
		meta: {
			...__nuxt_page_meta$142 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/edit-4fIcMsL5.mjs'))
	},
	{
		name: "settings-ec-committees-id-edit",
		path: "/settings/ec-committees/:id()/edit",
		meta: {
			...__nuxt_page_meta$141 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/edit-IIFZiQqu.mjs'))
	},
	{
		name: "settings-news-id-edit",
		path: "/settings/news/:id()/edit",
		meta: {
			...__nuxt_page_meta$140 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/edit-CojG3Ozc.mjs'))
	},
	{
		name: "settings-notices-id-edit",
		path: "/settings/notices/:id()/edit",
		meta: {
			...__nuxt_page_meta$139 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/edit-Dm_QIJ_1.mjs'))
	},
	{
		name: "settings-notices-id-show",
		path: "/settings/notices/:id()/show",
		component: memoizeRouteComponent(() => import('../build/show-B0rpvqPX.mjs'))
	},
	{
		name: "settings-publications-id-edit",
		path: "/settings/publications/:id()/edit",
		meta: {
			...__nuxt_page_meta$138 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/edit-BcQn942v.mjs'))
	},
	{
		name: "settings-publications-id-orders",
		path: "/settings/publications/:id()/orders",
		meta: {
			...__nuxt_page_meta$137 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/orders-DeqoEp0R.mjs'))
	},
	{
		name: "settings-publications-id-payment",
		path: "/settings/publications/:id()/payment",
		meta: {
			...__nuxt_page_meta$136 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/payment-D96_ZazB.mjs'))
	},
	{
		name: "print-event-response-id-regId",
		path: "/print/event-response/:id()/:regId()",
		meta: {
			...__nuxt_page_meta$135 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/_regId_-BkcSZOfu.mjs'))
	},
	{
		name: "print-event-response-id",
		path: "/print/event-response/:id()",
		meta: {
			...__nuxt_page_meta$134 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/_id_-DseQzQ7H.mjs'))
	},
	{
		name: "print-member-list-id",
		path: "/print/member-list/:id()",
		meta: {
			...__nuxt_page_meta$133 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/_id_-BUOk3pP-.mjs'))
	},
	{
		name: "settings-institutes-id",
		path: "/settings/institutes/:id()",
		meta: {
			...__nuxt_page_meta$132 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/_id_-aee80PGV.mjs'))
	},
	{
		name: "settings-journals-id",
		path: "/settings/journals/:id()",
		meta: {
			...__nuxt_page_meta$131 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/_id_-B9uFkCOH.mjs'))
	},
	{
		name: "settings-user-list-id",
		path: "/settings/user-list/:id()",
		meta: {
			...__nuxt_page_meta$130 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/_id_-BVBeGkG3.mjs'))
	},
	{
		name: "articles-published",
		path: "/articles/published",
		meta: __nuxt_page_meta$129 || {},
		component: memoizeRouteComponent(() => import('../build/published-BHYg3s7e.mjs'))
	},
	{
		name: "articles-submit",
		path: "/articles/submit",
		meta: __nuxt_page_meta$128 || {},
		component: memoizeRouteComponent(() => import('../build/submit-gPyuLylq.mjs'))
	},
	{
		name: "conference-admin-new",
		path: "/conference-admin/new",
		meta: {
			...__nuxt_page_meta$127 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/new-BXlrS-kw.mjs'))
	},
	{
		name: "event-list-add",
		path: "/event-list/add",
		meta: {
			...__nuxt_page_meta$126 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/add-Cv1Fjds0.mjs'))
	},
	{
		name: "members-create",
		path: "/members/create",
		meta: {
			...__nuxt_page_meta$125 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/create-BOOyf0Qx.mjs'))
	},
	{
		name: "my-activities-academic-activity",
		path: "/my-activities/academic-activity",
		meta: {
			...__nuxt_page_meta$124 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/academic-activity-DACpRWDg.mjs'))
	},
	{
		name: "my-activities-applications",
		path: "/my-activities/applications",
		meta: {
			...__nuxt_page_meta$123 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/applications-Cmwyor9a.mjs'))
	},
	{
		name: "my-activities-news",
		path: "/my-activities/news",
		meta: {
			...__nuxt_page_meta$122 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/news-CQPfJCz7.mjs'))
	},
	{
		name: "my-activities-researches",
		path: "/my-activities/researches",
		meta: {
			...__nuxt_page_meta$121 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/researches-B-Jb_1pG.mjs'))
	},
	{
		name: "my-activities-videos",
		path: "/my-activities/videos",
		meta: {
			...__nuxt_page_meta$120 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/videos-Blcdn4Sz.mjs'))
	},
	{
		name: "my-articles-add",
		path: "/my-articles/add",
		meta: {
			...__nuxt_page_meta$119 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/add-B6derda6.mjs'))
	},
	{
		name: "my-membership-attachments",
		path: "/my-membership/attachments",
		meta: {
			...__nuxt_page_meta$118 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/attachments-Pqs7eHh-.mjs'))
	},
	{
		name: "my-membership-edit",
		path: "/my-membership/edit",
		meta: {
			...__nuxt_page_meta$117 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/edit-Ssqziwh8.mjs'))
	},
	{
		name: "my-membership-payment",
		path: "/my-membership/payment",
		meta: {
			...__nuxt_page_meta$116 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/payment-BC8iY1PJ.mjs'))
	},
	{
		name: "my-membership-payment-for-life-member",
		path: "/my-membership/payment-for-life-member",
		meta: {
			...__nuxt_page_meta$115 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/payment-for-life-member-Cc5kqVDJ.mjs'))
	},
	{
		name: "my-membership-payment-renew",
		path: "/my-membership/payment-renew",
		meta: {
			...__nuxt_page_meta$114 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/payment-renew-DCpC12FL.mjs'))
	},
	{
		name: "my-membership-register",
		path: "/my-membership/register",
		meta: {
			...__nuxt_page_meta$113 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/register-BNAzhtys.mjs'))
	},
	{
		name: "my-profile-change-password",
		path: "/my-profile/change-password",
		meta: {
			...__nuxt_page_meta$112 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/change-password-l6KXL0SY.mjs'))
	},
	{
		name: "my-profile-update",
		path: "/my-profile/update",
		meta: {
			...__nuxt_page_meta$111 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/update-DJPF4-fw.mjs'))
	},
	{
		name: "print-event-response",
		path: "/print/event-response",
		meta: {
			...__nuxt_page_meta$110 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/event-response-Cg26qgnS.mjs'))
	},
	{
		name: "print-member-list",
		path: "/print/member-list",
		meta: {
			...__nuxt_page_meta$109 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/member-list-DwOTKlet.mjs'))
	},
	{
		name: "print-payments",
		path: "/print/payments",
		meta: {
			...__nuxt_page_meta$108 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/payments-DNDMDgBn.mjs'))
	},
	{
		name: "researches-published",
		path: "/researches/published",
		meta: __nuxt_page_meta$107 || {},
		component: memoizeRouteComponent(() => import('../build/published-CNsn23jg.mjs'))
	},
	{
		name: "researches-submit",
		path: "/researches/submit",
		meta: __nuxt_page_meta$106 || {},
		component: memoizeRouteComponent(() => import('../build/submit-ZN6MMTPQ.mjs'))
	},
	{
		name: "settings-academic-activity",
		path: "/settings/academic-activity",
		meta: {
			...__nuxt_page_meta$105 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/academic-activity-BTcvRzC1.mjs'))
	},
	{
		name: "settings-ec-committees",
		path: "/settings/ec-committees",
		meta: {
			...__nuxt_page_meta$104 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/ec-committees-D-7AQSZc.mjs'))
	},
	{
		name: "settings-gallery",
		path: "/settings/gallery",
		meta: {
			...__nuxt_page_meta$103 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/gallery-Cyk7JDAD.mjs'))
	},
	{
		name: "settings-institutes",
		path: "/settings/institutes",
		meta: {
			...__nuxt_page_meta$102 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/institutes-blx6y6kH.mjs'))
	},
	{
		name: "settings-journals",
		path: "/settings/journals",
		meta: {
			...__nuxt_page_meta$101 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/journals-BHRwCJu2.mjs'))
	},
	{
		name: "settings-membership-fees",
		path: "/settings/membership-fees",
		meta: {
			...__nuxt_page_meta$100 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/membership-fees-xY9sYFNI.mjs'))
	},
	{
		name: "settings-news",
		path: "/settings/news",
		meta: {
			...__nuxt_page_meta$99 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/news-CLA3aatX.mjs'))
	},
	{
		name: "settings-notices",
		path: "/settings/notices",
		meta: {
			...__nuxt_page_meta$98 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/notices-BVW_7S33.mjs'))
	},
	{
		name: "settings-publications",
		path: "/settings/publications",
		meta: {
			...__nuxt_page_meta$97 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/publications-kGvvUi6O.mjs'))
	},
	{
		name: "settings-site-content",
		path: "/settings/site-content",
		meta: {
			...__nuxt_page_meta$96 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/site-content-CeWWo2X0.mjs'))
	},
	{
		name: "settings-user-list",
		path: "/settings/user-list",
		meta: {
			...__nuxt_page_meta$95 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/user-list-DcMYApZR.mjs'))
	},
	{
		name: "settings-videos",
		path: "/settings/videos",
		meta: {
			...__nuxt_page_meta$94 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/videos-C5x2UFZp.mjs'))
	},
	{
		name: "events-eventId-abstracts-form",
		path: "/events/:eventId()/abstracts/form",
		meta: {
			...__nuxt_page_meta$93 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/form-CPzVv9gY.mjs'))
	},
	{
		name: "events-eventId-abstracts-submission-success",
		path: "/events/:eventId()/abstracts/submission-success",
		meta: {
			...__nuxt_page_meta$92 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/submission-success-JddvvQSj.mjs'))
	},
	{
		name: "events-eventId-registrations-form",
		path: "/events/:eventId()/registrations/form",
		meta: {
			...__nuxt_page_meta$91 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/form-esZ9oPrZ.mjs'))
	},
	{
		name: "event-list-id-registrations-editId-edit",
		path: "/event-list/:id()/registrations/:editId()/edit",
		meta: {
			...__nuxt_page_meta$90 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/edit-BuLwSchq.mjs'))
	},
	{
		name: "events-eventId-registrations-registrationId-payment",
		path: "/events/:eventId()/registrations/:registrationId()/payment",
		meta: {
			...__nuxt_page_meta$89 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/payment-3kPNI6Xs.mjs'))
	},
	{
		name: "event-list-id-registrations-regId",
		path: "/event-list/:id()/registrations/:regId()",
		meta: {
			...__nuxt_page_meta$88 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/_regId_-D3SKTf2b.mjs'))
	},
	{
		name: "event-list-id-submitted-abstracts-abstractId",
		path: "/event-list/:id()/submitted-abstracts/:abstractId()",
		meta: {
			...__nuxt_page_meta$87 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/_abstractId_-Bh8EveIV.mjs'))
	},
	{
		name: "applications-id-show",
		path: "/applications/:id()/show",
		meta: {
			...__nuxt_page_meta$86 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/show-Bd5pUcRv.mjs'))
	},
	{
		name: "articles-id-public-show",
		path: "/articles/:id()/public-show",
		meta: __nuxt_page_meta$85 || {},
		component: memoizeRouteComponent(() => import('../build/public-show-D5BK86_n.mjs'))
	},
	{
		name: "articles-id-show",
		path: "/articles/:id()/show",
		meta: {
			...__nuxt_page_meta$84 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/show-rN1ppT6b.mjs'))
	},
	{
		name: "event-list-id-certificate-template",
		path: "/event-list/:id()/certificate-template",
		meta: {
			...__nuxt_page_meta$83 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/certificate-template-C8LL_8Wa.mjs'))
	},
	{
		name: "event-list-id-duplicate",
		path: "/event-list/:id()/duplicate",
		meta: {
			...__nuxt_page_meta$82 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/duplicate-Bg-u4m6M.mjs'))
	},
	{
		name: "event-list-id-edit",
		path: "/event-list/:id()/edit",
		meta: {
			...__nuxt_page_meta$81 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/edit-DUUKbRtN.mjs'))
	},
	{
		name: "event-list-id-edit-properties",
		path: "/event-list/:id()/edit-properties",
		meta: {
			...__nuxt_page_meta$80 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/edit-properties-BgXJl_-_.mjs'))
	},
	{
		name: "event-list-id-form",
		path: "/event-list/:id()/form",
		meta: {
			...__nuxt_page_meta$79 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/form-D0gPTXfO.mjs'))
	},
	{
		name: "event-list-id-publish-on-date",
		path: "/event-list/:id()/publish-on-date",
		meta: {
			...__nuxt_page_meta$78 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/publish-on-date-CNrmp4Mg.mjs'))
	},
	{
		name: "event-list-id-response",
		path: "/event-list/:id()/response",
		meta: {
			...__nuxt_page_meta$77 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/response-CvRXcn4H.mjs'))
	},
	{
		name: "event-list-id-show",
		path: "/event-list/:id()/show",
		meta: {
			...__nuxt_page_meta$76 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/show-CI-5d65w.mjs'))
	},
	{
		name: "event-list-id-submitted-abstracts",
		path: "/event-list/:id()/submitted-abstracts",
		meta: {
			...__nuxt_page_meta$75 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/submitted-abstracts-DFeBFQHk.mjs'))
	},
	{
		name: "events-eventId-show",
		path: "/events/:eventId()/show",
		meta: __nuxt_page_meta$74 || {},
		component: memoizeRouteComponent(() => import('../build/show-SLsKQiqf.mjs'))
	},
	{
		name: "members-id-attachments",
		path: "/members/:id()/attachments",
		meta: {
			...__nuxt_page_meta$73 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/attachments-C5ICzDCh.mjs'))
	},
	{
		name: "members-id-edit",
		path: "/members/:id()/edit",
		meta: {
			...__nuxt_page_meta$72 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/edit-Ln0LZSpq.mjs'))
	},
	{
		name: "members-id-payment",
		path: "/members/:id()/payment",
		meta: {
			...__nuxt_page_meta$71 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/payment-n3xrEyVm.mjs'))
	},
	{
		name: "members-id-show",
		path: "/members/:id()/show",
		meta: {
			...__nuxt_page_meta$70 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/show-BXjV_lNP.mjs'))
	},
	{
		name: "my-articles-id-edit",
		path: "/my-articles/:id()/edit",
		meta: {
			...__nuxt_page_meta$69 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/edit-BTyZNCPt.mjs'))
	},
	{
		name: "my-articles-id-show",
		path: "/my-articles/:id()/show",
		meta: {
			...__nuxt_page_meta$68 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/show-CDU0ACuS.mjs'))
	},
	{
		name: "my-registrations-regId-edit",
		path: "/my-registrations/:regId()/edit",
		meta: {
			...__nuxt_page_meta$67 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/edit-BzzmDxhX.mjs'))
	},
	{
		name: "my-registrations-regId-show",
		path: "/my-registrations/:regId()/show",
		meta: {
			...__nuxt_page_meta$66 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/show-CC9HFRgF.mjs'))
	},
	{
		name: "notices-id-show",
		path: "/notices/:id()/show",
		meta: __nuxt_page_meta$65 || {},
		component: memoizeRouteComponent(() => import('../build/show-3_CHZS34.mjs'))
	},
	{
		name: "researches-id-public-show",
		path: "/researches/:id()/public-show",
		meta: __nuxt_page_meta$64 || {},
		component: memoizeRouteComponent(() => import('../build/public-show-Du8RO-_u.mjs'))
	},
	{
		name: "researches-id-show",
		path: "/researches/:id()/show",
		meta: {
			...__nuxt_page_meta$63 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/show-Cxsq6Awt.mjs'))
	},
	{
		name: "academic-activities-id",
		path: "/academic-activities/:id()",
		meta: __nuxt_page_meta$62 || {},
		component: memoizeRouteComponent(() => import('../build/_id_-BE1GX3C6.mjs'))
	},
	{
		name: "certificates-code",
		path: "/certificates/:code()",
		meta: __nuxt_page_meta$61 || {},
		component: memoizeRouteComponent(() => import('../build/_code_-BlhPve10.mjs'))
	},
	{
		name: __nuxt_page_meta$39?.name,
		path: "/conference-admin/:id()",
		meta: {
			...__nuxt_page_meta$39 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/_id_-BVjnJbRG.mjs')),
		children: [
			{
				name: "conference-admin-id-registrations-regId",
				path: "registrations/:regId()",
				meta: {
					...__nuxt_page_meta$60 || {},
					"middleware": "auth"
				},
				component: memoizeRouteComponent(() => import('../build/_regId_-DkudeSzM.mjs'))
			},
			{
				name: "conference-admin-id-abstracts",
				path: "abstracts",
				meta: {
					...__nuxt_page_meta$59 || {},
					"middleware": "auth"
				},
				component: memoizeRouteComponent(() => import('../build/abstracts-1vChGUjF.mjs'))
			},
			{
				name: "conference-admin-id-award-applications",
				path: "award-applications",
				meta: {
					...__nuxt_page_meta$58 || {},
					"middleware": "auth"
				},
				component: memoizeRouteComponent(() => import('../build/award-applications-Bt_xayfy.mjs'))
			},
			{
				name: "conference-admin-id-awards",
				path: "awards",
				meta: {
					...__nuxt_page_meta$57 || {},
					"middleware": "auth"
				},
				component: memoizeRouteComponent(() => import('../build/awards-B66Jdwxn.mjs'))
			},
			{
				name: "conference-admin-id-categories",
				path: "categories",
				meta: {
					...__nuxt_page_meta$56 || {},
					"middleware": "auth"
				},
				component: memoizeRouteComponent(() => import('../build/categories-Cqq7PtYQ.mjs'))
			},
			{
				name: "conference-admin-id-certificates",
				path: "certificates",
				meta: {
					...__nuxt_page_meta$55 || {},
					"middleware": "auth"
				},
				component: memoizeRouteComponent(() => import('../build/certificates-HroqwJYC.mjs'))
			},
			{
				name: "conference-admin-id-committee",
				path: "committee",
				meta: {
					...__nuxt_page_meta$54 || {},
					"middleware": "auth"
				},
				component: memoizeRouteComponent(() => import('../build/committee-CiezYOM-.mjs'))
			},
			{
				name: "conference-admin-id-content",
				path: "content",
				meta: {
					...__nuxt_page_meta$53 || {},
					"middleware": "auth"
				},
				component: memoizeRouteComponent(() => import('../build/content-Dpb9Uo6r.mjs'))
			},
			{
				name: "conference-admin-id-diary",
				path: "diary",
				meta: {
					...__nuxt_page_meta$52 || {},
					"middleware": "auth"
				},
				component: memoizeRouteComponent(() => import('../build/diary-B87pWIw8.mjs'))
			},
			{
				name: "conference-admin-id-donations",
				path: "donations",
				meta: {
					...__nuxt_page_meta$51 || {},
					"middleware": "auth"
				},
				component: memoizeRouteComponent(() => import('../build/donations-DWSz83zg.mjs'))
			},
			{
				name: "conference-admin-id-gallery",
				path: "gallery",
				meta: {
					...__nuxt_page_meta$50 || {},
					"middleware": "auth"
				},
				component: memoizeRouteComponent(() => import('../build/gallery-DHHzT5fj.mjs'))
			},
			{
				name: "conference-admin-id-guests",
				path: "guests",
				meta: {
					...__nuxt_page_meta$49 || {},
					"middleware": "auth"
				},
				component: memoizeRouteComponent(() => import('../build/guests-BBnKjQSg.mjs'))
			},
			{
				name: "conference-admin-id-home-highlights",
				path: "home-highlights",
				meta: {
					...__nuxt_page_meta$48 || {},
					"middleware": "auth"
				},
				component: memoizeRouteComponent(() => import('../build/home-highlights-DFpU_CrQ.mjs'))
			},
			{
				name: "conference-admin-id-journal",
				path: "journal",
				meta: {
					...__nuxt_page_meta$47 || {},
					"middleware": "auth"
				},
				component: memoizeRouteComponent(() => import('../build/journal-oGJxHiWP.mjs'))
			},
			{
				name: "conference-admin-id-program",
				path: "program",
				meta: {
					...__nuxt_page_meta$46 || {},
					"middleware": "auth"
				},
				component: memoizeRouteComponent(() => import('../build/program-C1ZfcAzi.mjs'))
			},
			{
				name: "conference-admin-id-registrations",
				path: "registrations",
				meta: {
					...__nuxt_page_meta$45 || {},
					"middleware": "auth"
				},
				component: memoizeRouteComponent(() => import('../build/registrations-938w57Jh.mjs'))
			},
			{
				name: "conference-admin-id-settings",
				path: "settings",
				meta: {
					...__nuxt_page_meta$44 || {},
					"middleware": "auth"
				},
				component: memoizeRouteComponent(() => import('../build/settings-3-zYXyy-.mjs'))
			},
			{
				name: "conference-admin-id-speakers",
				path: "speakers",
				meta: {
					...__nuxt_page_meta$43 || {},
					"middleware": "auth"
				},
				component: memoizeRouteComponent(() => import('../build/speakers-M4N4Hncl.mjs'))
			},
			{
				name: "conference-admin-id-sponsors",
				path: "sponsors",
				meta: {
					...__nuxt_page_meta$42 || {},
					"middleware": "auth"
				},
				component: memoizeRouteComponent(() => import('../build/sponsors-Lsf9YDyj.mjs'))
			},
			{
				name: "conference-admin-id-video-gallery",
				path: "video-gallery",
				meta: {
					...__nuxt_page_meta$41 || {},
					"middleware": "auth"
				},
				component: memoizeRouteComponent(() => import('../build/video-gallery-B_JCrcUJ.mjs'))
			},
			{
				name: "conference-admin-id",
				path: "",
				meta: {
					...__nuxt_page_meta$40 || {},
					"middleware": "auth"
				},
				component: memoizeRouteComponent(() => import('../build/_id_-DjhStGtV.mjs'))
			}
		]
	},
	{
		name: "journal-id",
		path: "/journal/:id()",
		meta: __nuxt_page_meta$38 || {},
		component: memoizeRouteComponent(() => import('../build/_id_-C-70mag5.mjs'))
	},
	{
		name: "news-id",
		path: "/news/:id()",
		meta: __nuxt_page_meta$37 || {},
		component: memoizeRouteComponent(() => import('../build/_id_-DVR1qhtv.mjs'))
	},
	{
		name: "publications-id",
		path: "/publications/:id()",
		meta: __nuxt_page_meta$36 || {},
		component: memoizeRouteComponent(() => import('../build/_id_-C4KFhXBl.mjs'))
	},
	{
		name: "about",
		path: "/about",
		meta: __nuxt_page_meta$35 || {},
		component: memoizeRouteComponent(() => import('../build/about-D6z-U14-.mjs'))
	},
	{
		name: "academic-activities",
		path: "/academic-activities",
		meta: __nuxt_page_meta$34 || {},
		component: memoizeRouteComponent(() => import('../build/academic-activities-D4YZ6Slg.mjs'))
	},
	{
		name: "admin",
		path: "/admin",
		meta: {
			...__nuxt_page_meta$33 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/admin-DbFkIgif.mjs'))
	},
	{
		name: "applications",
		path: "/applications",
		meta: {
			...__nuxt_page_meta$32 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/applications-BJznr977.mjs'))
	},
	{
		name: "articles",
		path: "/articles",
		meta: {
			...__nuxt_page_meta$31 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/articles-BrwakRe6.mjs'))
	},
	{
		name: "conference-admin",
		path: "/conference-admin",
		meta: {
			...__nuxt_page_meta$30 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/conference-admin-DlSy8C9P.mjs'))
	},
	{
		name: "contact",
		path: "/contact",
		meta: __nuxt_page_meta$29 || {},
		component: memoizeRouteComponent(() => import('../build/contact-BUlsm385.mjs'))
	},
	{
		name: "dashboard",
		path: "/dashboard",
		meta: {
			...__nuxt_page_meta$28 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/dashboard-DJbfyG22.mjs'))
	},
	{
		name: "ec-committee",
		path: "/ec-committee",
		meta: __nuxt_page_meta$27 || {},
		component: memoizeRouteComponent(() => import('../build/ec-committee-DTVfsllA.mjs'))
	},
	{
		name: "event-list",
		path: "/event-list",
		meta: {
			...__nuxt_page_meta$26 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/event-list-C0PY5JsT.mjs'))
	},
	{
		name: "events",
		path: "/events",
		meta: __nuxt_page_meta$25 || {},
		component: memoizeRouteComponent(() => import('../build/events-Dgf0aQ4n.mjs'))
	},
	{
		name: "find-physiatrist",
		path: "/find-physiatrist",
		meta: __nuxt_page_meta$24 || {},
		component: memoizeRouteComponent(() => import('../build/find-physiatrist-IFYCXgkQ.mjs'))
	},
	{
		name: "general-members",
		path: "/general-members",
		meta: __nuxt_page_meta$23 || {},
		component: memoizeRouteComponent(() => import('../build/general-members-d-NPV-DC.mjs'))
	},
	{
		name: "join",
		path: "/join",
		meta: __nuxt_page_meta$22 || {},
		component: memoizeRouteComponent(() => import('../build/join-CmJqvKjk.mjs'))
	},
	{
		name: "journal",
		path: "/journal",
		meta: __nuxt_page_meta$21 || {},
		component: memoizeRouteComponent(() => import('../build/journal-CY7XtaMU.mjs'))
	},
	{
		name: "life-members",
		path: "/life-members",
		meta: __nuxt_page_meta$20 || {},
		component: memoizeRouteComponent(() => import('../build/life-members-BmArF_Av.mjs'))
	},
	{
		name: "members",
		path: "/members",
		meta: {
			...__nuxt_page_meta$19 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/members-TO9pksQJ.mjs'))
	},
	{
		name: "membership",
		path: "/membership",
		meta: __nuxt_page_meta$18 || {},
		component: memoizeRouteComponent(() => import('../build/membership-xMY1uxVv.mjs'))
	},
	{
		name: "my-activities",
		path: "/my-activities",
		meta: {
			...__nuxt_page_meta$17 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/my-activities-CPonZIpH.mjs'))
	},
	{
		name: "my-articles",
		path: "/my-articles",
		meta: {
			...__nuxt_page_meta$16 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/my-articles-M2qr3aFJ.mjs'))
	},
	{
		name: "my-membership",
		path: "/my-membership",
		meta: {
			...__nuxt_page_meta$15 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/my-membership-kCs9lKPR.mjs'))
	},
	{
		name: "my-payments",
		path: "/my-payments",
		meta: {
			...__nuxt_page_meta$14 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/my-payments-Cx02cGyX.mjs'))
	},
	{
		name: "my-profile",
		path: "/my-profile",
		meta: {
			...__nuxt_page_meta$13 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/my-profile-DLAh_CZT.mjs'))
	},
	{
		name: "my-publication",
		path: "/my-publication",
		meta: {
			...__nuxt_page_meta$12 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/my-publication-BlsVXXPe.mjs'))
	},
	{
		name: "my-registrations",
		path: "/my-registrations",
		meta: {
			...__nuxt_page_meta$11 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/my-registrations-BIzKZQfs.mjs'))
	},
	{
		name: "news",
		path: "/news",
		meta: __nuxt_page_meta$10 || {},
		component: memoizeRouteComponent(() => import('../build/news-CWtBiWLn.mjs'))
	},
	{
		name: "notices",
		path: "/notices",
		meta: __nuxt_page_meta$9 || {},
		component: memoizeRouteComponent(() => import('../build/notices-B5hcVQ0o.mjs'))
	},
	{
		name: "print",
		path: "/print",
		meta: {
			...__nuxt_page_meta$8 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/print-Dt92r7DK.mjs'))
	},
	{
		name: "privacy",
		path: "/privacy",
		meta: __nuxt_page_meta$7 || {},
		component: memoizeRouteComponent(() => import('../build/privacy-BfmgbHff.mjs'))
	},
	{
		name: "publications",
		path: "/publications",
		meta: __nuxt_page_meta$6 || {},
		component: memoizeRouteComponent(() => import('../build/publications-CvSEjGJq.mjs'))
	},
	{
		name: "researches",
		path: "/researches",
		meta: {
			...__nuxt_page_meta$5 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/researches-CT7T6ANI.mjs'))
	},
	{
		name: "return-refund-policy",
		path: "/return-refund-policy",
		meta: __nuxt_page_meta$4 || {},
		component: memoizeRouteComponent(() => import('../build/return-refund-policy-8Q4_ve4Y.mjs'))
	},
	{
		name: "settings",
		path: "/settings",
		meta: {
			...__nuxt_page_meta$3 || {},
			"middleware": "auth"
		},
		component: memoizeRouteComponent(() => import('../build/settings-B-CwuRgc.mjs'))
	},
	{
		name: "terms",
		path: "/terms",
		meta: __nuxt_page_meta$2 || {},
		component: memoizeRouteComponent(() => import('../build/terms-Bb3DDX4S.mjs'))
	},
	{
		name: "videos",
		path: "/videos",
		meta: __nuxt_page_meta$1 || {},
		component: memoizeRouteComponent(() => import('../build/videos-LXCwlf6d.mjs'))
	},
	{
		name: "index",
		path: "/",
		meta: __nuxt_page_meta || {},
		component: memoizeRouteComponent(() => import('../build/pages-BjwdM5P-.mjs'))
	}
];
// virtual:nuxt:%23build%2Fmiddleware.mjs
var globalMiddleware = [/* @__PURE__ */ defineNuxtRouteMiddleware(async (to) => {
	let __temp, __restore;
	if (!to.meta?.validate) return;
	const result = ([__temp, __restore] = executeAsync(() => Promise.resolve(to.meta.validate(to))), __temp = await __temp, __restore(), __temp);
	if (result === true) return;
	return createError({
		fatal: false,
		status: result && (result.status || result.statusCode) || 404,
		statusText: (result ? result.statusText ?? result.statusMessage : void 0) ?? `Page Not Found: ${to.fullPath}`,
		data: { path: to.fullPath }
	});
}), /* @__PURE__ */ defineNuxtRouteMiddleware((to) => {
	if (!useNuxtApp().ssrContext?.islandContext) return;
})];
var namedMiddleware = { auth: () => import('../build/auth-DqoX5ZV9.mjs') };
Object.assign(Object.create(null), {});
var pageIslandRoutes = Object.assign(Object.create(null), {});
// node_modules/nuxt/dist/pages/runtime/plugins/router.js
var plugin$2 = /* @__PURE__ */ defineNuxtPlugin({
	name: "nuxt:router",
	enforce: "pre",
	async setup(nuxtApp) {
		let __temp, __restore;
		let routerBase = (/* @__PURE__ */ useRuntimeConfig()).app.baseURL;
		const history = virtual_nuxt__23build_2Frouter_options_default.history?.(routerBase) ?? createMemoryHistory(routerBase);
		const routes = virtual_nuxt__23build_2Frouter_options_default.routes ? ([__temp, __restore] = executeAsync(() => virtual_nuxt__23build_2Frouter_options_default.routes(virtual_nuxt__23build_2Froutes_default)), __temp = await __temp, __restore(), __temp) ?? virtual_nuxt__23build_2Froutes_default : virtual_nuxt__23build_2Froutes_default;
		let startPosition;
		const router = createRouter({
			...virtual_nuxt__23build_2Frouter_options_default,
			scrollBehavior: (to, from, savedPosition) => {
				if (from === START_LOCATION) {
					startPosition = savedPosition;
					return;
				}
				if (virtual_nuxt__23build_2Frouter_options_default.scrollBehavior) {
					router.options.scrollBehavior = virtual_nuxt__23build_2Frouter_options_default.scrollBehavior;
					if ("scrollRestoration" in (void 0).history) {
						const unsub = router.beforeEach(() => {
							unsub();
							(void 0).history.scrollRestoration = "manual";
						});
					}
					return virtual_nuxt__23build_2Frouter_options_default.scrollBehavior(to, START_LOCATION, startPosition || savedPosition);
				}
			},
			history,
			routes,
			matcher: void 0
		});
		nuxtApp.vueApp.use(router);
		const previousRoute = shallowRef(router.currentRoute.value);
		router.afterEach((_to, from) => {
			previousRoute.value = from;
		});
		Object.defineProperty(nuxtApp.vueApp.config.globalProperties, "previousRoute", { get: () => previousRoute.value });
		const initialURL = nuxtApp.ssrContext.url;
		const _route = shallowRef(router.currentRoute.value);
		const syncCurrentRoute = () => {
			_route.value = router.currentRoute.value;
		};
		router.afterEach((to, from) => {
			const lastTo = to.matched.at(-1)?.components?.default;
			const lastFrom = from.matched.at(-1)?.components?.default;
			if (lastTo === lastFrom) {
				if (generateRouteKey({
					route: to,
					Component: { type: lastTo }
				}) === generateRouteKey({
					route: from,
					Component: { type: lastFrom }
				})) syncCurrentRoute();
				return;
			}
			if (to.matched.length < from.matched.length && to.matched.every((m, i) => m.components?.default === from.matched[i]?.components?.default)) syncCurrentRoute();
		});
		const route = { sync: syncCurrentRoute };
		for (const key in _route.value) Object.defineProperty(route, key, {
			get: () => _route.value[key],
			enumerable: true
		});
		nuxtApp._route = shallowReactive(route);
		nuxtApp._middleware ||= {
			global: [],
			named: Object.create(null)
		};
		const error = /* @__PURE__ */ useError();
		const isServerPage = nuxtApp.ssrContext?.islandContext?.name?.startsWith("page_");
		function endNavigation(to) {
			delete nuxtApp._processingMiddleware;
			delete nuxtApp._middlewareTo;
		}
		if (!nuxtApp.ssrContext?.islandContext || isServerPage) router.afterEach(async (to, _from, failure) => {
			endNavigation();
			if (failure) await nuxtApp.callHook("page:loading:end");
			if (failure?.type === 4) return;
			if (to.redirectedFrom && to.fullPath !== initialURL) await nuxtApp.runWithContext(() => navigateTo(to.fullPath || "/"));
		});
		router.onError(async (_error, to) => {
			endNavigation();
			await nuxtApp.callHook("page:loading:end");
		});
		try {
			[__temp, __restore] = executeAsync(() => router.push(initialURL)), __temp = await __temp, __restore();
			[__temp, __restore] = executeAsync(() => router.isReady()), await __temp, __restore();
		} catch (error) {
			[__temp, __restore] = executeAsync(() => _showErrorUnlessCrawler(nuxtApp, error)), await __temp, __restore();
		}
		const resolvedInitialRoute = router.currentRoute.value;
		syncCurrentRoute();
		if (nuxtApp.ssrContext?.islandContext && !isServerPage) return { provide: { router } };
		const initialLayout = nuxtApp.payload.state._layout;
		router.beforeEach(async (to, from) => {
			return runMiddleware(to, from);
		});
		async function runMiddleware(to, from) {
			await nuxtApp.callHook("page:loading:start");
			to.meta = reactive(to.meta);
			if (nuxtApp.isHydrating && initialLayout && !isReadonly(to.meta.layout)) to.meta.layout = initialLayout;
			nuxtApp._processingMiddleware = true;
			nuxtApp._middlewareTo = to;
			if (!nuxtApp.ssrContext?.islandContext || isServerPage) {
				const middlewareEntries = /* @__PURE__ */ new Set([...globalMiddleware, ...nuxtApp._middleware.global]);
				for (const component of to.matched) {
					const componentMiddleware = component.meta.middleware;
					if (!componentMiddleware) continue;
					for (const entry of toArray(componentMiddleware)) middlewareEntries.add(entry);
				}
				const routeRules = getRouteRules({ path: to.path });
				if (routeRules.appMiddleware) for (const key in routeRules.appMiddleware) if (routeRules.appMiddleware[key]) middlewareEntries.add(key);
				else middlewareEntries.delete(key);
				for (const entry of middlewareEntries) {
					const middleware = typeof entry === "string" ? nuxtApp._middleware.named[entry] || await namedMiddleware[entry]?.().then((r) => r.default || r) : entry;
					if (!middleware) throw navigationDiagnostics.NUXT_E2004({
						entry: String(entry),
						validMiddleware: void 0
					});
					try {
						const run = () => nuxtApp.runWithContext(() => middleware(to, from));
						const result = await run();
						if (result === false || result instanceof Error) {
							const error = result || createError({
								status: 404,
								statusText: `Page Not Found: ${initialURL}`
							});
							await nuxtApp.runWithContext(() => showError(error));
							return false;
						}
						if (result === true) continue;
						if (result === false) return result;
						if (result) {
							if (isNuxtError(result) && result.fatal) await nuxtApp.runWithContext(() => showError(result));
							return result;
						}
					} catch (err) {
						const error = createErrorFromThrown(err);
						if (error.fatal) await nuxtApp.runWithContext(() => showError(error));
						return error;
					}
				}
			}
		}
		if (isServerPage) router.beforeResolve((to) => {
			const expected = pageIslandRoutes[nuxtApp.ssrContext.islandContext.name];
			const actual = to.matched.find((m) => (m.components?.default)?.__nuxt_island)?.components?.default;
			if (!expected || expected !== actual?.__nuxt_island) {
				nuxtApp.ssrContext["~renderResponse"] = {
					statusCode: 400,
					statusMessage: "Invalid island request path"
				};
				return false;
			}
		});
		router.afterEach((to, _from, failure) => {
			if (to.matched.length === 0 && !error.value && !isNavigationFailure(failure, NavigationFailureType.aborted | NavigationFailureType.cancelled)) return nuxtApp.runWithContext(() => showError(createError({
				status: 404,
				fatal: false,
				statusText: `Page not found: ${to.fullPath}`,
				data: { path: to.fullPath }
			})));
		});
		nuxtApp.hooks.hookOnce("app:created", async () => {
			try {
				if ("name" in resolvedInitialRoute) resolvedInitialRoute.name = void 0;
				await router.replace({
					...resolvedInitialRoute,
					force: true
				});
				router.options.scrollBehavior = virtual_nuxt__23build_2Frouter_options_default.scrollBehavior;
			} catch (error) {
				await _showErrorUnlessCrawler(nuxtApp, error);
			}
		});
		return { provide: { router } };
	}
});
// node_modules/nuxt/dist/app/plugins/revive-payload.server.js
var isObject = (data) => typeof data === "object" && data !== null;
var reducers = [
	["NuxtError", (data) => isNuxtError(data) && data.toJSON()],
	["EmptyShallowRef", (data) => isObject(data) && isRef(data) && isShallow(data) && !data.value && (typeof data.value === "bigint" ? "0n" : JSON.stringify(data.value) || "_")],
	["EmptyRef", (data) => isObject(data) && isRef(data) && !data.value && (typeof data.value === "bigint" ? "0n" : JSON.stringify(data.value) || "_")],
	["ShallowRef", (data) => isObject(data) && isRef(data) && isShallow(data) && data.value],
	["ShallowReactive", (data) => isObject(data) && isReactive(data) && isShallow(data) && toRaw(data)],
	["Ref", (data) => isObject(data) && isRef(data) && data.value],
	["Reactive", (data) => isObject(data) && isReactive(data) && toRaw(data)]
];
var plugin$1 = /* @__PURE__ */ defineNuxtPlugin({
	name: "nuxt:revive-payload:server",
	setup() {
		for (const [reducer, fn] of reducers) definePayloadReducer(reducer, fn);
	}
});
// node_modules/nuxt/dist/app/diagnostics/head.js
/**
* E6xxx
* Head / unhead runtime diagnostics.
*/
var unheadDiagnostics = /* #__PURE__ */ defineProdDiagnostics({
	docsBase,
	reporters: prodReporters
});
// node_modules/nuxt/dist/head/runtime/composables.js
/**
* Injects the head client from the Nuxt context or Vue inject.
*/
function injectHead(nuxtApp) {
	const nuxt = nuxtApp || useNuxtApp();
	return nuxt.ssrContext?.head || nuxt.runWithContext(() => {
		if (hasInjectionContext()) {
			const head = inject("usehead");
			if (!head) throw unheadDiagnostics.NUXT_E6001();
			return head;
		}
	});
}
function useHead(input, options = {}) {
	return useHead$1(input, {
		head: options.head || injectHead(options.nuxt),
		...options
	});
}
function useSeoMeta(input, options = {}) {
	return useSeoMeta$1(input, {
		head: options.head || injectHead(options.nuxt),
		...options
	});
}
// node_modules/nuxt/dist/app/utils/debounce-tick.js
/**
* Debounce an async function so that repeated calls within the same tick are
* collapsed into a single call (plus a trailing call if arguments arrived
* while the debounced call was still pending).
*
* Adapted from https://github.com/unjs/perfect-debounce with the timeout
* replaced by Vue's post-flush callback queue.
*/
function debounceTick(fn, options = {}) {
	let leadingValue;
	let active = false;
	let resolveList = [];
	let currentPromise;
	let trailingArgs;
	const applyFn = (_this, args) => {
		const promise = _applyPromised(fn, _this, args);
		currentPromise = promise;
		promise.finally(() => {
			currentPromise = void 0;
			if (trailingArgs && !active) {
				const args = trailingArgs;
				trailingArgs = void 0;
				applyFn(_this, args);
			}
		});
		return promise;
	};
	return function(...args) {
		trailingArgs = args;
		if (currentPromise) return currentPromise;
		return new Promise((resolve) => {
			const shouldCallNow = options.leading && !active;
			if (!active) {
				active = true;
				queuePostFlushCb(() => {
					active = false;
					const flushArgs = trailingArgs ?? args;
					trailingArgs = void 0;
					const promise = options.leading ? leadingValue : applyFn(this, flushArgs);
					for (const _resolve of resolveList) _resolve(promise);
					resolveList = [];
				});
			}
			if (shouldCallNow) {
				leadingValue = applyFn(this, args);
				resolve(leadingValue);
			} else resolveList.push(resolve);
		});
	};
}
async function _applyPromised(fn, _this, args) {
	return await fn.apply(_this, args);
}
// node_modules/nuxt/dist/app/components/client-only.js
var clientOnlySymbol = Symbol.for("nuxt:client-only");
var SlotRenderer = (props) => props.slot({});
SlotRenderer.props = ["slot"];
var ClientOnly = defineComponent({
	name: "ClientOnly",
	inheritAttrs: false,
	props: [
		"fallback",
		"placeholder",
		"placeholderTag",
		"fallbackTag"
	],
	setup(props, { slots, attrs }) {
		const mounted = shallowRef(false);
		const vm = getCurrentInstance();
		if (vm) vm._nuxtClientOnly = true;
		provide(clientOnlySymbol, true);
		return () => {
			if (mounted.value) {
				const vnodes = slots.default?.();
				if (vnodes && vnodes.length === 1 && true) return [cloneVNode(vnodes[0], attrs)];
				return vnodes;
			}
			const slot = slots.fallback || slots.placeholder;
			if (slot) return h(SlotRenderer, { slot });
			const fallbackStr = props.fallback || props.placeholder || "";
			const fallbackTag = sanitizeTag(props.fallbackTag || props.placeholderTag, "span");
			return createElementBlock(fallbackTag, attrs, fallbackStr);
		};
	}
});
// node_modules/nuxt/dist/app/diagnostics/data.js
/**
* E3xxx
* Data fetching (useFetch / useAsyncData) runtime diagnostics.
*/
var dataDiagnostics = /* #__PURE__ */ defineProdDiagnostics({
	docsBase,
	reporters: prodReporters
});
// node_modules/nuxt/dist/app/composables/asyncData.js
/** @internal */
function _createUseAsyncData(options = {}) {
	{
		function useAsyncData(...args) {
			const autoKey = typeof args[args.length - 1] === "string" ? args.pop() : void 0;
			if (_isAutoKeyNeeded(args[0], args[1])) args.unshift(autoKey);
			let [_key, _handler, opts = {}] = args;
			const key = isRef(_key) || typeof _key === "function" ? computed(() => toValue(_key)) : { value: _key };
			if (!key.value || typeof key.value !== "string") throw dataDiagnostics.NUXT_E3008();
			if (typeof _handler !== "function") throw dataDiagnostics.NUXT_E3009();
			const shouldFactoryOptionsOverride = typeof options === "function";
			const nuxtApp = useNuxtApp();
			const factoryOptions = shouldFactoryOptionsOverride ? options(opts) : options;
			if (!shouldFactoryOptionsOverride) for (const key in factoryOptions) {
				if (factoryOptions[key] === void 0) continue;
				if (opts[key] !== void 0) continue;
				opts[key] = factoryOptions[key];
			}
			opts.server ??= true;
			opts.default ??= getDefault;
			opts.getCachedData ??= getDefaultCachedData;
			opts.lazy ??= false;
			opts.immediate ??= true;
			opts.deep ??= asyncDataDefaults.deep;
			opts.dedupe ??= "cancel";
			opts.enabled ??= true;
			if (shouldFactoryOptionsOverride) for (const key in factoryOptions) {
				if (factoryOptions[key] === void 0) continue;
				opts[key] = factoryOptions[key];
			}
			nuxtApp._asyncData[key.value];
			let lastEntry;
			const getEntry = () => nuxtApp._asyncData[key.value] ?? lastEntry;
			function createInitialFetch() {
				const initialFetchOptions = {
					cause: "initial",
					dedupe: opts.dedupe
				};
				const existing = nuxtApp._asyncData[key.value];
				if (!existing?._init) {
					initialFetchOptions.cachedData = opts.getCachedData(key.value, nuxtApp, { cause: "initial" });
					nuxtApp._asyncData[key.value] = buildAsyncData(nuxtApp, key.value, _handler, opts, initialFetchOptions.cachedData);
					nuxtApp._asyncData[key.value]._initialCachedData = initialFetchOptions.cachedData;
				} else if (nuxtApp._asyncDataPromises[key.value]) initialFetchOptions.cachedData = existing._initialCachedData;
				lastEntry = nuxtApp._asyncData[key.value];
				return () => nuxtApp._asyncData[key.value].execute(initialFetchOptions);
			}
			const initialFetch = createInitialFetch();
			registerAsyncData(nuxtApp._asyncData[key.value]);
			const fetchOnServer = opts.server !== false && nuxtApp.payload.serverRendered;
			const isWithinVaporComponent = () => {
				return false;
			};
			if (fetchOnServer && opts.immediate) {
				const promise = initialFetch();
				if (getCurrentInstance() || isWithinVaporComponent()) onServerPrefetch(() => promise);
				else nuxtApp.hook("app:created", async () => {
					await promise;
				});
			}
			const asyncReturn = {
				data: writableComputedRef(() => getEntry()?.data, !opts.deep),
				pending: writableComputedRef(() => getEntry()?.pending),
				status: writableComputedRef(() => getEntry()?.status),
				error: writableComputedRef(() => getEntry()?.error),
				refresh: (...args) => {
					if (!nuxtApp._asyncData[key.value]?._init) return createInitialFetch()();
					return nuxtApp._asyncData[key.value].execute(...args);
				},
				execute: (...args) => asyncReturn.refresh(...args),
				clear: () => {
					const entry = nuxtApp._asyncData[key.value];
					if (entry?._abortController) try {
						entry._abortController.abort(new DOMException("AsyncData aborted by user.", "AbortError"));
					} finally {
						entry._abortController = void 0;
					}
					clearNuxtDataByKey(nuxtApp, key.value);
				}
			};
			const asyncDataPromise = Promise.resolve(nuxtApp._asyncDataPromises[key.value]).then(() => asyncReturn);
			Object.assign(asyncDataPromise, asyncReturn);
			Object.defineProperties(asyncDataPromise, {
				then: {
					enumerable: true,
					value: asyncDataPromise.then.bind(asyncDataPromise)
				},
				catch: {
					enumerable: true,
					value: asyncDataPromise.catch.bind(asyncDataPromise)
				},
				finally: {
					enumerable: true,
					value: asyncDataPromise.finally.bind(asyncDataPromise)
				}
			});
			return asyncDataPromise;
		}
		return useAsyncData;
	}
}
var useAsyncData = _createUseAsyncData();
function writableComputedRef(getter, shallow = false) {
	const forwardedRef = computed({
		get() {
			return getter()?.value;
		},
		set(value) {
			const ref = getter();
			if (ref) ref.value = value;
		}
	});
	if (shallow) forwardedRef.__v_isShallow = true;
	return forwardedRef;
}
/** @internal */
function _isAutoKeyNeeded(keyOrFetcher, fetcher) {
	if (typeof keyOrFetcher === "string") return false;
	if (typeof keyOrFetcher === "object" && keyOrFetcher !== null) return false;
	if (typeof keyOrFetcher === "function" && typeof fetcher === "function") return false;
	return true;
}
function registerAsyncData(data) {
	if (data._deps++ === 0 && data._init) data._on();
}
function clearNuxtDataByKey(nuxtApp, key) {
	delete nuxtApp.payload.data[key];
	delete nuxtApp.payload._errors[key];
	if (nuxtApp._asyncData[key]) {
		nuxtApp._asyncData[key].data.value = unref(nuxtApp._asyncData[key]._default());
		nuxtApp._asyncData[key].error.value = void 0;
		nuxtApp._asyncData[key].status.value = "idle";
		nuxtApp._asyncData[key]._initialCachedData = void 0;
	}
	delete nuxtApp._asyncDataPromises[key];
}
function pick(obj, keys) {
	const newObj = {};
	for (const key of keys) newObj[key] = obj[key];
	return newObj;
}
function buildAsyncData(nuxtApp, key, _handler, options, initialCachedData) {
	if (!Object.hasOwn(nuxtApp.payload._errors, key)) nuxtApp.payload._errors[key] = void 0;
	const hasCustomGetCachedData = options.getCachedData !== getDefaultCachedData;
	const handler = _handler ;
	const _ref = options.deep ? ref : shallowRef;
	const hasCachedData = initialCachedData !== void 0;
	let unsubRefreshAsyncData;
	const asyncData = {
		data: _ref(hasCachedData ? initialCachedData : options.default()),
		pending: computed(() => asyncData.status.value === "pending"),
		error: toRef(nuxtApp.payload._errors, key),
		status: shallowRef("idle"),
		execute: (...args) => {
			const [_opts, newValue = void 0] = args;
			const opts = _opts && newValue === void 0 && typeof _opts === "object" ? _opts : {};
			if (nuxtApp._asyncDataPromises[key]) {
				if ((opts.dedupe ?? options.dedupe) === "defer") return nuxtApp._asyncDataPromises[key];
			}
			{
				const cachedData = "cachedData" in opts ? opts.cachedData : options.getCachedData(key, nuxtApp, { cause: opts.cause ?? "refresh:manual" });
				if (cachedData !== void 0) {
					if (opts.cause !== "initial" && nuxtApp._asyncDataPromises[key]) {
						asyncData._abortController?.abort(new DOMException("AsyncData request cancelled by cache hit", "AbortError"));
						asyncData._abortController = void 0;
						delete nuxtApp._asyncDataPromises[key];
					}
					if (options.serialize !== false) nuxtApp.payload.data[key] = cachedData;
					asyncData.data.value = cachedData;
					asyncData.error.value = void 0;
					asyncData.status.value = "success";
					return Promise.resolve(cachedData);
				}
			}
			if (toValue(options.enabled) === false) return Promise.resolve(asyncData.data.value);
			if (asyncData._abortController) asyncData._abortController.abort(new DOMException("AsyncData request cancelled by deduplication", "AbortError"));
			asyncData._abortController = new AbortController();
			asyncData.status.value = "pending";
			const cleanupController = new AbortController();
			const promise = new Promise((resolve, reject) => {
				try {
					const timeout = opts.timeout ?? options.timeout;
					const mergedSignal = mergeAbortSignals([asyncData._abortController?.signal, opts?.signal], cleanupController.signal, timeout);
					if (mergedSignal.aborted) {
						const reason = mergedSignal.reason;
						reject(reason instanceof Error ? reason : new DOMException(String(reason ?? "Aborted"), "AbortError"));
						return;
					}
					const onAbort = () => {
						const reason = mergedSignal.reason;
						reject(reason instanceof Error ? reason : new DOMException(String(reason ?? "Aborted"), "AbortError"));
					};
					mergedSignal.addEventListener("abort", onAbort, { once: true });
					cleanupController.signal.addEventListener("abort", () => mergedSignal.removeEventListener("abort", onAbort), { once: true });
					const ctx = { signal: mergedSignal };
					let run = () => Promise.resolve(handler(nuxtApp, ctx));
					if (options.middleware?.length) for (let i = options.middleware.length - 1; i >= 0; i--) {
						const middleware = options.middleware[i];
						const next = run;
						run = () => Promise.resolve(middleware(next, ctx));
					}
					return run().then(resolve, reject);
				} catch (err) {
					reject(err);
				}
			}).then(async (_result) => {
				if (nuxtApp._asyncDataPromises[key] !== promise) return;
				let result = _result;
				if (options.transform) {
					result = await options.transform(_result);
					if (nuxtApp._asyncDataPromises[key] !== promise) return;
				}
				if (options.pick) result = pick(result, options.pick);
				if (options.serialize !== false) nuxtApp.payload.data[key] = result;
				asyncData.data.value = result;
				asyncData.error.value = void 0;
				asyncData.status.value = "success";
			}).catch((error) => {
				if (nuxtApp._asyncDataPromises[key] !== promise) return nuxtApp._asyncDataPromises[key];
				if (asyncData._abortController?.signal.aborted) return;
				if (typeof DOMException !== "undefined" && error instanceof DOMException && error.name === "AbortError") {
					asyncData.status.value = "idle";
					return;
				}
				const masked = isUntrustedError(error);
				if (masked && !hasStatus(error)) nuxtApp.ssrContext?.["~captureError"]?.(error);
				asyncData.error.value = masked ? createError({
					status: 500,
					statusText: "Internal Server Error"
				}) : createError(error);
				asyncData.data.value = unref(options.default());
				asyncData.status.value = "error";
			}).finally(() => {
				cleanupController.abort();
				if (nuxtApp._asyncDataPromises[key] === promise) delete nuxtApp._asyncDataPromises[key];
			});
			nuxtApp._asyncDataPromises[key] = promise;
			return nuxtApp._asyncDataPromises[key];
		},
		_execute: debounceTick((...args) => asyncData.execute(...args)),
		_default: options.default,
		_deps: 0,
		_init: true,
		_hash: void 0,
		_on: () => {
			unsubRefreshAsyncData ??= nuxtApp.hook("app:data:refresh", async (keys) => {
				if (!keys || keys.includes(key)) await asyncData.execute({ cause: "refresh:hook" });
			});
		},
		_off: () => {
			unsubRefreshAsyncData?.();
			unsubRefreshAsyncData = void 0;
			if (nuxtApp._asyncData[key] !== asyncData) return;
			if (nuxtApp._asyncData[key]?._init) nuxtApp._asyncData[key]._init = false;
			if (nuxtApp._asyncDataPromises[key]) {
				asyncData._abortController?.abort(new DOMException("AsyncData request cancelled by unmount", "AbortError"));
				delete nuxtApp._asyncDataPromises[key];
				if (asyncData.status.value === "pending") asyncData.status.value = "idle";
			}
			if (!hasCustomGetCachedData) nextTick(() => {
				if (asyncData._deps > 0) return;
				asyncData.execute = () => Promise.resolve();
				if (nuxtApp._asyncData[key] === asyncData) {
					clearNuxtDataByKey(nuxtApp, key);
					delete nuxtApp._asyncData[key];
				}
			});
		}
	};
	return asyncData;
}
var getDefault = () => void 0;
function hasStatus(error) {
	const { status, statusCode } = error ?? {};
	return typeof status === "number" || typeof statusCode === "number";
}
var getDefaultCachedData = (key, nuxtApp, ctx) => {
	if (nuxtApp.isHydrating) return Object.hasOwn(nuxtApp.payload.data, key) ? nuxtApp.payload.data[key] : void 0;
	if (ctx.cause === "initial") return Object.hasOwn(nuxtApp.static.data, key) ? nuxtApp.static.data[key] : void 0;
};
function mergeAbortSignals(signals, cleanupSignal, timeout) {
	const list = signals.filter((s) => !!s);
	if (typeof timeout === "number" && timeout >= 0) {
		const timeoutSignal = AbortSignal.timeout?.(timeout);
		if (timeoutSignal) list.push(timeoutSignal);
	}
	if (AbortSignal.any) return AbortSignal.any(list);
	const controller = new AbortController();
	for (const sig of list) if (sig.aborted) {
		const reason = sig.reason ?? new DOMException("Aborted", "AbortError");
		try {
			controller.abort(reason);
		} catch {
			controller.abort();
		}
		return controller.signal;
	}
	const onAbort = () => {
		const reason = list.find((s) => s.aborted)?.reason ?? new DOMException("Aborted", "AbortError");
		try {
			controller.abort(reason);
		} catch {
			controller.abort();
		}
	};
	for (const sig of list) sig.addEventListener?.("abort", onAbort, {
		once: true,
		signal: cleanupSignal
	});
	return controller.signal;
}
// node_modules/nuxt/dist/app/composables/state.js
var useStateKeyPrefix = "$s";
function useState(...args) {
	const autoKey = typeof args[args.length - 1] === "string" ? args.pop() : void 0;
	if (typeof args[0] !== "string") args.unshift(autoKey);
	const [_key, init] = args;
	if (!_key || typeof _key !== "string") throw stateDiagnostics.NUXT_E7009({ key: _key });
	if (init !== void 0 && typeof init !== "function") throw stateDiagnostics.NUXT_E7007({ type: typeof init });
	const key = useStateKeyPrefix + _key;
	const nuxtApp = useNuxtApp();
	const state = toRef(nuxtApp.payload.state, key);
	if (init) {
		const inits = nuxtApp._state[key] ||= /* @__PURE__ */ new Map();
		const scope = getCurrentScope();
		if (!inits.has(scope)) {
			inits.set(scope, init);
			if (scope) onScopeDispose(() => {
				inits.delete(scope);
				if (!inits.size && nuxtApp._state[key] === inits) delete nuxtApp._state[key];
			});
		}
	}
	if (state.value === void 0 && init) {
		const initialValue = init();
		if (isRef(initialValue)) {
			nuxtApp.payload.state[key] = initialValue;
			return state;
		}
		state.value = initialValue;
	}
	return state;
}
/** @since 3.0.0 */
function useRequestEvent(nuxtApp) {
	nuxtApp ||= useNuxtApp();
	return nuxtApp.ssrContext?.event;
}
/**
* `event` as a web-standard request event (as `@nuxt/vite-server` provides), or `undefined` for an h3 event.
* @internal
*/
function asWebRequestEvent(event) {
	return "node" in event ? void 0 : event;
}
function setResponseStatus(arg1, arg2, arg3) {
	if (arg1 && typeof arg1 !== "number") return writeResponseStatus(arg1, arg2, arg3);
	const event = useRequestEvent();
	if (event) return writeResponseStatus(event, arg1, arg2);
}
function writeResponseStatus(event, code, message) {
	const webEvent = asWebRequestEvent(event);
	if (!webEvent) return setResponseStatus$1(event, code, message);
	webEvent.res.status = code;
	webEvent.res.statusText = message;
}
// node_modules/nuxt/dist/app/composables/cookie.js
function parseCookieValue(value) {
	if (value === "undefined") return;
	try {
		const parsed = JSON.parse(value);
		if (typeof parsed === "number" && String(parsed) !== value) return value;
		return parsed;
	} catch {
		return value;
	}
}
function resolveExpires(expires) {
	return typeof expires === "function" ? expires() : expires;
}
var CookieDefaults = {
	path: "/",
	watch: true,
	decode: (val) => val ? parseCookieValue(decodeURIComponent(val)) : val,
	encode: (val) => {
		if (typeof val !== "string" || val === "undefined") return encodeURIComponent(JSON.stringify(val));
		try {
			if (typeof JSON.parse(val) !== "string") return encodeURIComponent(JSON.stringify(val));
		} catch {}
		return encodeURIComponent(val);
	},
	refresh: false
};
function useCookie(name, _opts) {
	return createCookie(name, _opts).cookie;
}
function resolveCookieOptions(name, _opts) {
	const opts = {
		...CookieDefaults,
		..._opts
	};
	opts.filter ??= (key) => key === name;
	return opts;
}
function createCookie(name, _opts) {
	let opts = resolveCookieOptions(name, _opts);
	const nuxtApp = useNuxtApp();
	const getDelay = () => {
		if (opts.maxAge !== void 0) return opts.maxAge * 1e3;
		if (!opts.expires) return;
		const expires = resolveExpires(opts.expires);
		return expires ? expires.getTime() - Date.now() : void 0;
	};
	const readInitialValue = () => {
		const jar = readServerCookieJar(nuxtApp);
		const rawValue = opts.filter(name) ? jar[name] : void 0;
		const decoded = rawValue === void 0 ? void 0 : opts.decode(rawValue);
		const delay = getDelay();
		const hasExpired = delay !== void 0 && delay <= 0;
		return {
			rawValue,
			decoded,
			delay,
			hasExpired,
			value: klona(hasExpired ? void 0 : decoded ?? opts.default?.()),
			shouldWrite: false
		};
	};
	const { rawValue, decoded, value: cookieValue} = readInitialValue();
	const cookies = { [name]: decoded };
	let sync = () => {};
	const cookie = cookieServerRef(name, cookieValue, opts, nuxtApp);
	if (!opts.readonly && rawValue === void 0) {
		const initialValue = cookie.value;
		if (initialValue !== void 0 && initialValue !== null) updateServerCookieJar(nuxtApp, name, opts.encode(initialValue));
	}
	{
		const writeCookieValue = () => {
			const valueIsSame = isEqual(cookie.value, cookies[name]);
			if (opts.readonly || valueIsSame && !opts.refresh) return;
			nuxtApp._cookiesChanged ||= {};
			if (valueIsSame && opts.refresh && !nuxtApp._cookiesChanged[name]) return;
			nuxtApp._cookies ||= {};
			if (name in nuxtApp._cookies) {
				if (isEqual(cookie.value, nuxtApp._cookies[name])) return;
			}
			nuxtApp._cookies[name] = cookie.value;
			const encoded = cookie.value === null || cookie.value === void 0 ? void 0 : opts.encode(cookie.value);
			writeServerCookie(useRequestEvent(nuxtApp), name, encoded, opts);
		};
		const writeFinalCookieValue = () => {
			if (!nuxtApp.ssrContext?.["~headersSent"]) writeCookieValue();
		};
		(nuxtApp._cookieWriters ||= /* @__PURE__ */ new Set()).add(writeFinalCookieValue);
		const unhook = nuxtApp.hooks.hookOnce("app:rendered", writeFinalCookieValue);
		nuxtApp.hooks.hookOnce("app:error", () => {
			unhook();
			return writeFinalCookieValue();
		});
	}
	return {
		cookie,
		sync
	};
}
/**
* Cookie jar for the current request, seeded from the incoming `cookie` header.
*
* @see https://github.com/nuxt/nuxt/issues/22631
*/
function readServerCookieJar(nuxtApp) {
	const event = useRequestEvent(nuxtApp);
	const jar = nuxtApp._cookieJar ??= parse(readRequestCookieHeader(event) || "", { decode: identity });
	const setCookies = readResponseSetCookies(event);
	for (let i = nuxtApp._appliedSetCookies || 0; i < setCookies.length; i++) {
		const cookie = parseSetCookie(setCookies[i], { decode: false });
		if (!cookie) continue;
		if (cookie.maxAge !== void 0 && cookie.maxAge <= 0 || cookie.expires && cookie.expires.getTime() <= Date.now()) delete jar[cookie.name];
		else jar[cookie.name] = cookie.value;
	}
	nuxtApp._appliedSetCookies = setCookies.length;
	return jar;
}
function updateServerCookieJar(nuxtApp, name, value) {
	const jar = readServerCookieJar(nuxtApp);
	if (value === void 0) delete jar[name];
	else jar[name] = value;
}
function readRequestCookieHeader(event) {
	const webEvent = asWebRequestEvent(event);
	return webEvent ? webEvent.req.headers.get("cookie") : getRequestHeader(event, "cookie");
}
function readResponseSetCookies(event) {
	const webEvent = asWebRequestEvent(event);
	return webEvent ? webEvent.res.headers.getSetCookie() : splitCookiesString(getResponseHeader(event, "set-cookie") ?? []);
}
var identity = (val) => val;
function toSerializeOptions(opts) {
	const { encode: _encode, decode: _decode, expires, ...rest } = opts;
	return {
		...rest,
		expires: resolveExpires(expires),
		encode: identity
	};
}
function reportUnserializable(name, write) {
	try {
		return write();
	} catch (cause) {
		throw stateDiagnostics.NUXT_E7011({
			name,
			reason: cause instanceof Error ? cause.message : String(cause),
			cause
		});
	}
}
function serializeOrThrow(name, value, opts) {
	return reportUnserializable(name, () => serialize(name, value, opts));
}
function writeServerCookie(event, name, value, opts = {}) {
	if (event) {
		const serializeOpts = toSerializeOptions(opts);
		const webEvent = asWebRequestEvent(event);
		if (value !== void 0) return webEvent ? setResponseCookie(webEvent, name, value, serializeOpts) : reportUnserializable(name, () => setCookie(event, name, value, serializeOpts));
		if ((webEvent ? parse(webEvent.req.headers.get("cookie") || "")[name] : getCookie(event, name)) !== void 0 || responseSetsCookie(event, name)) return webEvent ? setResponseCookie(webEvent, name, "", {
			...serializeOpts,
			maxAge: 0
		}) : reportUnserializable(name, () => deleteCookie(event, name, serializeOpts));
	}
}
function responseSetsCookie(event, name) {
	for (const raw of readResponseSetCookies(event)) if (parseSetCookie(raw, { decode: false })?.name === name) return true;
	return false;
}
function cookieKey(name, opts) {
	return [
		name,
		(opts.domain || "").replace(/^\./, "").toLowerCase(),
		opts.path || "/"
	].join(";");
}
function setResponseCookie(event, name, value, opts) {
	const newCookie = serializeOrThrow(name, value, {
		path: "/",
		...opts
	});
	const currentCookies = event.res.headers.getSetCookie();
	if (currentCookies.length === 0) {
		event.res.headers.set("set-cookie", newCookie);
		return;
	}
	const namePrefix = `${name}=`;
	if (!currentCookies.some((cookie) => cookie.startsWith(namePrefix))) {
		event.res.headers.append("set-cookie", newCookie);
		return;
	}
	const newCookieKey = cookieKey(name, opts);
	event.res.headers.delete("set-cookie");
	for (const cookie of currentCookies) {
		const parsed = parseSetCookie(cookie);
		if (parsed ? cookieKey(parsed.name, parsed) === newCookieKey : cookie.startsWith(namePrefix)) continue;
		event.res.headers.append("set-cookie", cookie);
	}
	event.res.headers.append("set-cookie", newCookie);
}
/**
* Custom ref that tracks explicit cookie writes on the server.
*
* This is required for the `refresh` option to ensure the cookie is
* re-written on SSR even when the value remains unchanged.
*/
function cookieServerRef(name, value, opts, nuxtApp, onAssign) {
	const internalRef = ref(value);
	return customRef((track, trigger) => {
		return {
			get() {
				track();
				return internalRef.value;
			},
			set(newValue) {
				nuxtApp._cookiesChanged ||= {};
				nuxtApp._cookiesChanged[name] = true;
				if (!opts.readonly) updateServerCookieJar(nuxtApp, name, newValue === null || newValue === void 0 ? void 0 : opts.encode(newValue));
				internalRef.value = newValue;
				trigger();
			}
		};
	});
}
// node_modules/nuxt/dist/app/composables/layout.js
function resolveLayoutName(route, name) {
	return unref(name) ?? route?.meta.layout ?? getRouteRules({ path: route?.path ?? "/" }).appLayout ?? "default";
}
// node_modules/nuxt/dist/app/components/route-match.js
/** An absolute path with no query, hash or percent-encoding: its `href` is the history base plus the path. */
function isPlainAbsolutePath(to) {
	return to[0] === "/" && !to.includes("?") && !to.includes("#") && !to.includes("%");
}
var PARAM_SEGMENT_RE = /^:\w+\(\)$/;
var routePatternCache = /* @__PURE__ */ new WeakMap();
/**
* Whether `path` might resolve to a record in `currentRoute.matched`, the precondition for a
* link being active. Conservative: `true` unless every record's path is a plain mix of static
* and required param segments and none can match.
*/
function mayMatchCurrentRoute(currentRoute, path) {
	const matched = currentRoute.matched;
	let patterns = routePatternCache.get(matched);
	if (patterns === void 0) {
		patterns = [];
		for (const record of matched) {
			if (record.aliasOf || record.alias) {
				patterns = null;
				break;
			}
			const segments = splitSegments(record.path);
			for (const segment of segments) if (segment.includes(":") ? !PARAM_SEGMENT_RE.test(segment) : /[?*+()]/.test(segment)) {
				patterns = null;
				break;
			}
			if (!patterns) break;
			patterns.push(segments);
		}
		routePatternCache.set(matched, patterns);
	}
	if (!patterns) return true;
	const count = countSegments(path);
	let target;
	outer: for (const pattern of patterns) {
		if (pattern.length !== count) continue;
		target ??= splitSegments(path);
		for (let i = 0; i < pattern.length; i++) {
			const p = pattern[i];
			const t = target[i];
			if (p[0] === ":") {
				if (!t) continue outer;
			} else if (p.toLowerCase() !== t.toLowerCase()) continue outer;
		}
		return true;
	}
	return false;
}
/** The number of segments `splitSegments` returns for `path`. */
function countSegments(path) {
	let count = 1;
	for (let i = path.indexOf("/"); i !== -1; i = path.indexOf("/", i + 1)) count++;
	return count > 1 && path.endsWith("/") ? count - 1 : count;
}
function splitSegments(path) {
	const segments = path.split("/");
	if (segments.length > 1 && segments[segments.length - 1] === "") segments.pop();
	return segments;
}
// node_modules/nuxt/dist/app/components/nuxt-link.js
var firstNonUndefined = (...args) => args.find((arg) => arg !== void 0);
/* @__NO_SIDE_EFFECTS__ */
function defineNuxtLink(options) {
	const componentName = options.componentName || "NuxtLink";
	function isHashLinkWithoutHashMode(link) {
		return typeof link === "string" && link.startsWith("#");
	}
	function resolveTrailingSlashBehavior(to, resolve, trailingSlash) {
		const effectiveTrailingSlash = trailingSlash ?? options.trailingSlash;
		if (!to || effectiveTrailingSlash !== "append" && effectiveTrailingSlash !== "remove") return to;
		if (typeof to === "string") return applyTrailingSlashBehavior(to, effectiveTrailingSlash);
		const path = "path" in to && to.path !== void 0 ? to.path : resolve(to).path;
		return {
			...to,
			name: void 0,
			path: applyTrailingSlashBehavior(path, effectiveTrailingSlash)
		};
	}
	/**
	* The link state `<NuxtLink>` renders with. Kept separate from `useNuxtLink` so the component
	* does not resolve the `<RouterLink>` link state backing `route`/`isActive`/`isExactActive`,
	* which it never reads.
	*/
	function useLinkTarget(props, attrs) {
		const router = useRouter();
		const config = /* @__PURE__ */ useRuntimeConfig();
		const rootedHref = router.options?.history?.createHref ?? ((path) => joinURL(config.app.baseURL, path));
		const hasTarget = computed(() => !!unref(props.target) && unref(props.target) !== "_self");
		const isAbsoluteUrl = computed(() => {
			const path = unref(props.to) || unref(props.href) || "";
			return typeof path === "string" && isAbsoluteHref(path);
		});
		const download = computed(() => attrs?.download !== void 0);
		const isExternal = computed(() => {
			if (unref(props.external)) return true;
			const path = unref(props.to) || unref(props.href) || "";
			if (typeof path === "object") return false;
			return path === "" || isAbsoluteUrl.value;
		});
		const to = computed(() => {
			const path = unref(props.to) || unref(props.href) || "";
			if (isExternal.value) return path;
			return resolveTrailingSlashBehavior(path, router.resolve, unref(props.trailingSlash));
		});
		const href = computed(() => {
			const effectiveTrailingSlash = unref(props.trailingSlash) ?? options.trailingSlash;
			if (!to.value || isAbsoluteUrl.value || isHashLinkWithoutHashMode(to.value)) {
				const raw = to.value;
				return typeof raw === "string" ? sanitizeAnchorHref(raw) : raw;
			}
			if (isExternal.value) {
				const path = typeof to.value === "object" && "path" in to.value ? resolveRouteObject(to.value) : to.value;
				const href = typeof path === "object" ? router.resolve(path).href : path;
				const safe = typeof href === "string" ? sanitizeAnchorHref(href) : href;
				return safe === null ? null : applyTrailingSlashBehavior(safe, effectiveTrailingSlash);
			}
			if (typeof to.value === "object") return router.resolve(to.value)?.href ?? null;
			if (download.value && isRootedPath(to.value)) return joinURL(config.app.baseURL, to.value);
			return applyTrailingSlashBehavior(isRootedPath(to.value) ? rootedHref(to.value) : router.resolve(to.value).href, effectiveTrailingSlash);
		});
		return {
			to,
			hasTarget,
			isAbsoluteUrl,
			isExternal,
			download,
			href,
			async navigate(_e) {
				if (href.value === null) return;
				await navigateTo(href.value, {
					replace: unref(props.replace),
					external: isExternal.value || hasTarget.value
				});
			}
		};
	}
	function useNuxtLink(props) {
		const router = useRouter();
		const target = useLinkTarget(props);
		const builtinRouterLink = resolveComponent("RouterLink");
		const useBuiltinLink = builtinRouterLink && typeof builtinRouterLink !== "string" ? builtinRouterLink.useLink : void 0;
		const link = target.isExternal.value ? void 0 : useBuiltinLink?.({
			...props,
			to: target.to,
			viewTransition: unref(props.viewTransition)
		});
		return {
			...target,
			isActive: link?.isActive ?? computed(() => target.to.value === router.currentRoute.value.path),
			isExactActive: link?.isExactActive ?? computed(() => target.to.value === router.currentRoute.value.path),
			route: link?.route ?? computed(() => router.resolve(target.to.value))
		};
	}
	/**
	* Resolve the link state `<RouterLink>` exposes for an internal location.
	*/
	function resolveStaticLink(props, router, rawTo, currentRoute = router.currentRoute.value) {
		let route;
		let href;
		let isActive = false;
		let isExactActive = false;
		if (typeof rawTo === "string" && router.options.history && isPlainAbsolutePath(rawTo) && !props.trailingSlash && !options.trailingSlash && !mayMatchCurrentRoute(currentRoute, rawTo)) href = router.options.history.base + rawTo;
		else {
			route = router.resolve(resolveTrailingSlashBehavior(rawTo, router.resolve, props.trailingSlash));
			href = route.href;
			const index = activeRecordIndex(route, currentRoute);
			isActive = index > -1 && includesParams(currentRoute.params, route.params);
			isExactActive = index > -1 && index === currentRoute.matched.length - 1 && isSameRouteLocationParams(currentRoute.params, route.params);
		}
		return new StaticLink(router, rawTo, route, href, isActive, isExactActive, props.replace);
	}
	/**
	* Render an internal link as a plain anchor, matching the markup `<RouterLink>` produces
	* for the same location.
	*/
	function renderStaticInternalLink(props, slots, router, rawTo, nuxtApp) {
		const link = resolveStaticLink(props, router, rawTo);
		return h("a", staticInternalLinkAttrs(props, router, link), slots.default?.(link));
	}
	function staticInternalLinkClasses(props, router) {
		return [getLinkClass(props.activeClass || options.activeClass, router.options.linkActiveClass, "router-link-active"), getLinkClass(props.exactActiveClass || options.exactActiveClass, router.options.linkExactActiveClass, "router-link-exact-active")];
	}
	function staticInternalLinkAttrs(props, router, link, nuxtApp) {
		const linkClass = staticInternalLinkClass(props, router, link);
		return {
			"aria-current": link.isExactActive ? props.ariaCurrentValue ?? "page" : null,
			"href": link.href,
			...linkClass && { class: linkClass },
			"rel": props.rel || void 0,
			"data-internal": void 0
		};
	}
	function staticInternalLinkClass(props, router, link) {
		if (!link.isActive && !link.isExactActive) return "";
		const [activeClass, exactActiveClass] = staticInternalLinkClasses(props, router);
		return link.isExactActive ? activeClass === exactActiveClass ? activeClass : `${activeClass} ${exactActiveClass}` : activeClass !== exactActiveClass ? activeClass : "";
	}
	function staticInternalLinkOpenTag(props, router, link, nuxtApp) {
		let tag = "<a";
		if (link.isExactActive) tag += ` aria-current="${escapeHtml(props.ariaCurrentValue ?? "page")}"`;
		tag += ` href="${escapeHtml(link.href)}"`;
		const linkClass = staticInternalLinkClass(props, router, link);
		if (linkClass) tag += ` class="${escapeHtml(linkClass)}"`;
		if (props.rel) tag += ` rel="${escapeHtml(props.rel)}"`;
		return tag;
	}
	function isStaticInternalLink(props, rawTo, download = false) {
		return !(props.external || download || typeof rawTo === "string" && (rawTo === "" || isAbsoluteHref(rawTo))) && !isHashLinkWithoutHashMode(rawTo) && (!props.target || props.target === "_self");
	}
	/** Resolves the anchor of a template `<NuxtLink>` that can be rendered without a component instance. */
	function resolveSsrLink(rawProps, parent) {
		const props = directRenderProps(rawProps);
		const rawTo = props?.to;
		if (!props || !rawTo || !isStaticInternalLink(props, rawTo, props.attrs?.download !== void 0)) return;
		const nuxtApp = parent.appContext.app.$nuxt;
		const router = nuxtApp?.$router ?? useRouter();
		const link = resolveStaticLink(props, router, rawTo);
		return {
			link,
			openTag: props.class || props.style || props.attrs ? void 0 : staticInternalLinkOpenTag(props, router, link),
			attrs: () => {
				const attrs = staticInternalLinkAttrs(props, router, link);
				if (props.attrs) Object.assign(attrs, props.attrs);
				if (props.class) attrs.class = [attrs.class, props.class];
				if (props.style) attrs.style = props.style;
				return attrs;
			}
		};
	}
	/**
	* Render the slot of an internal `custom` link with the props `<RouterLink custom>` passes to it.
	*/
	function renderStaticCustomLink(props, slots, router, rawTo) {
		const link = resolveStaticLink(props, router, rawTo);
		const vnodes = slots.default?.({
			...link,
			route: link.route,
			rel: firstNonUndefined(props.noRel ? "" : props.rel, options.externalRelAttribute, "") || null,
			target: props.target || null,
			isExternal: false,
			prefetch: async () => {},
			prefetched: false,
			shouldPrefetch: () => false
		});
		return vnodes?.length === 1 ? vnodes[0] : vnodes;
	}
	const component = defineComponent({
		name: componentName,
		props: {
			to: {
				type: [String, Object],
				required: false
			},
			href: {
				type: [String, Object],
				required: false
			},
			target: {
				type: String,
				required: false
			},
			rel: {
				type: String,
				required: false
			},
			noRel: {
				type: Boolean,
				default: void 0,
				required: false
			},
			prefetch: {
				type: Boolean,
				default: void 0,
				required: false
			},
			prefetchOn: {
				type: [String, Object],
				required: false
			},
			noPrefetch: {
				type: Boolean,
				default: void 0,
				required: false
			},
			activeClass: {
				type: String,
				required: false
			},
			exactActiveClass: {
				type: String,
				required: false
			},
			prefetchedClass: {
				type: String,
				required: false
			},
			replace: {
				type: Boolean,
				default: void 0,
				required: false
			},
			ariaCurrentValue: {
				type: String,
				required: false
			},
			external: {
				type: Boolean,
				default: void 0,
				required: false
			},
			custom: {
				type: Boolean,
				default: void 0,
				required: false
			},
			trailingSlash: {
				type: String,
				required: false
			}
		},
		useLink: useNuxtLink,
		setup(props, { slots, attrs }) {
			const router = useRouter();
			{
				const rawTo = props.to || props.href || "";
				if (isStaticInternalLink(props, rawTo, attrs.download !== void 0)) {
					if (props.custom) return () => renderStaticCustomLink(props, slots, router, rawTo);
					return () => renderStaticInternalLink(props, slots, router, rawTo);
				}
			}
			const routerLinkComponent = resolveComponent("RouterLink");
			const { to, href, navigate, isExternal, hasTarget, isAbsoluteUrl, download } = useLinkTarget(props, attrs);
			const prefetched = shallowRef(false);
			const el = void 0;
			const elRef = void 0;
			function shouldPrefetch(mode) {
				return false;
			}
			async function prefetch(nuxtApp = useNuxtApp()) {}
			return () => {
				const target = props.target || null;
				const rel = firstNonUndefined(props.noRel ? "" : props.rel, options.externalRelAttribute, isAbsoluteUrl.value || hasTarget.value ? "noopener noreferrer" : "") || null;
				const getCustomSlotProps = (routerLinkSlotProps) => ({
					navigate,
					get route() {
						if (!href.value) return;
						const url = new URL(href.value, "http://localhost");
						return {
							path: url.pathname,
							fullPath: url.pathname,
							get query() {
								return url.search ? parseQuery(url.search) : {};
							},
							hash: url.hash,
							params: {},
							name: void 0,
							matched: [],
							redirectedFrom: void 0,
							meta: {},
							href: href.value
						};
					},
					rel,
					target,
					isExternal: isExternal.value || hasTarget.value,
					isActive: false,
					isExactActive: false,
					...routerLinkSlotProps,
					href: typeof routerLinkSlotProps?.href === "string" ? sanitizeAnchorHref(routerLinkSlotProps.href) : href.value,
					prefetch,
					prefetched: prefetched.value,
					shouldPrefetch
				});
				if (!isExternal.value && !download.value && !hasTarget.value && !isHashLinkWithoutHashMode(to.value)) {
					const routerLinkProps = {
						ref: elRef,
						to: to.value,
						activeClass: props.activeClass || options.activeClass,
						exactActiveClass: props.exactActiveClass || options.exactActiveClass,
						replace: props.replace,
						ariaCurrentValue: props.ariaCurrentValue,
						custom: props.custom
					};
					if (!props.custom) routerLinkProps.rel = props.rel || void 0;
					return h(routerLinkComponent, routerLinkProps, props.custom && slots.default ? { default: (slotProps) => slots.default(getCustomSlotProps(slotProps)) } : slots.default);
				}
				if (props.custom) {
					if (!slots.default) return null;
					return slots.default(getCustomSlotProps());
				}
				return h("a", {
					ref: el,
					href: href.value || null,
					rel,
					target,
					onClick: async (event) => {
						if (isExternal.value || hasTarget.value || download.value) return;
						event.preventDefault();
						try {
							const encodedHref = encodeRoutePath(href.value ?? "");
							return await (props.replace ? router.replace(encodedHref) : router.push(encodedHref));
						} finally {}
					}
				}, slots.default?.());
			};
		}
	});
	component.__ssrLink = resolveSsrLink;
	return component;
}
var NuxtLink = /* @__PURE__ */ defineNuxtLink(nuxtLinkDefaults);
function isSameRouteRecord(a, b) {
	return (a.aliasOf || a) === (b.aliasOf || b);
}
function getOriginalPath(record) {
	return record ? record.aliasOf ? record.aliasOf.path : record.path : "";
}
function isEquivalentArray(a, b) {
	return Array.isArray(b) ? a.length === b.length && a.every((value, i) => value === b[i]) : a.length === 1 && a[0] === b;
}
function isSameParamValue(a, b) {
	return Array.isArray(a) ? isEquivalentArray(a, b) : Array.isArray(b) ? isEquivalentArray(b, a) : (a && a.valueOf()) === (b && b.valueOf());
}
function isSameRouteLocationParams(a, b) {
	if (Object.keys(a).length !== Object.keys(b).length) return false;
	for (const key in a) if (!isSameParamValue(a[key], b[key])) return false;
	return true;
}
/** The link state `<RouterLink>` exposes for an internal location, resolving `route` when it is read. */
var StaticLink = class {
	href;
	isActive;
	isExactActive;
	navigate;
	#router;
	#to;
	#route;
	constructor(router, to, route, href, isActive, isExactActive, replace) {
		this.href = sanitizeAnchorHref(href);
		this.isActive = isActive;
		this.isExactActive = isExactActive;
		this.navigate = async () => {
			await navigateTo(href, { replace });
		};
		this.#router = router;
		this.#to = to;
		this.#route = route;
	}
	get route() {
		return this.#route ??= this.#router.resolve(this.#to);
	}
};
var DIRECT_RENDER_PROPS = /* @__PURE__ */ new Set([
	"key",
	"to",
	"class",
	"style",
	"rel",
	"activeClass",
	"exactActiveClass",
	"ariaCurrentValue",
	"prefetchOn",
	"prefetchedClass"
]);
var COMPONENT_RENDER_KEYS = /* @__PURE__ */ new Set([
	"href",
	"target",
	"noRel",
	"prefetch",
	"noPrefetch",
	"replace",
	"external",
	"custom",
	"trailingSlash",
	"viewTransition",
	"ref",
	"ref_for",
	"ref_key",
	"innerHTML",
	"textContent"
]);
function directRenderProps(raw) {
	let props = raw;
	let attrs;
	for (const key in raw) {
		const name = key.includes("-") ? camelize(key) : key;
		if (!DIRECT_RENDER_PROPS.has(name)) {
			if (COMPONENT_RENDER_KEYS.has(name) || key.startsWith("onVnode")) return;
			(attrs ??= {})[key] = raw[key];
		} else if (name !== key) {
			if (props === raw) props = { ...raw };
			props[name] = raw[key];
		}
	}
	if (attrs) {
		if (props === raw) props = { ...raw };
		props.attrs = attrs;
	}
	return props;
}
function includesParams(outer, inner) {
	for (const key in inner) {
		const innerValue = inner[key];
		const outerValue = outer[key];
		if (typeof innerValue === "string") {
			if (innerValue !== outerValue) return false;
		} else if (!Array.isArray(outerValue) || outerValue.length !== innerValue.length || innerValue.some((value, i) => value.valueOf() !== outerValue[i].valueOf())) return false;
	}
	return true;
}
function activeRecordIndex(route, currentRoute) {
	const { matched } = route;
	const { length } = matched;
	const routeMatched = matched[length - 1];
	const currentMatched = currentRoute.matched;
	if (!routeMatched || !currentMatched.length) return -1;
	const index = currentMatched.findIndex(isSameRouteRecord.bind(null, routeMatched));
	if (index > -1) return index;
	const parentRecordPath = getOriginalPath(matched[length - 2]);
	return length > 1 && getOriginalPath(routeMatched) === parentRecordPath && currentMatched[currentMatched.length - 1].path !== parentRecordPath ? currentMatched.findIndex(isSameRouteRecord.bind(null, matched[length - 2])) : index;
}
/** Resolve an active-link class, falling back from the per-link value to the router-wide one. */
function getLinkClass(propClass, globalClass, defaultClass) {
	return propClass ?? globalClass ?? defaultClass;
}
function applyTrailingSlashBehavior(to, trailingSlash) {
	if (trailingSlash !== "append" && trailingSlash !== "remove") return to;
	const normalizeFn = trailingSlash === "append" ? withTrailingSlash : withoutTrailingSlash;
	if (hasProtocol(to) && !to.startsWith("http")) return to;
	return normalizeFn(to, true);
}
// node_modules/@pinia/nuxt/dist/runtime/plugin.js
var plugin = /* @__PURE__ */ defineNuxtPlugin({
	name: "pinia",
	setup(nuxtApp) {
		const pinia = createPinia();
		nuxtApp.vueApp.use(pinia);
		setActivePinia(pinia);
		if (nuxtApp.payload && nuxtApp.payload.pinia) pinia.state.value = nuxtApp.payload.pinia;
		nuxtApp.hook("app:rendered", () => {
			nuxtApp.payload.pinia = toRaw(pinia).state.value;
			setActivePinia(void 0);
		});
		return { provide: { pinia } };
	}
});
// virtual:nuxt:%23build%2Fcomponents.plugin.mjs
var virtual_nuxt__23build_2Fcomponents_plugin_default = /* @__PURE__ */ defineNuxtPlugin({ name: "nuxt:global-components" });
// app/plugins/00.pinia-payload-sanitize.ts
function cloneToPlainJson(value) {
	if (Array.isArray(value)) return value.map(cloneToPlainJson);
	if (value && typeof value === "object") {
		const out = {};
		for (const [key, child] of Object.entries(value)) out[key] = cloneToPlainJson(child);
		return out;
	}
	return value;
}
var _00_pinia_payload_sanitize_default = /* @__PURE__ */ defineNuxtPlugin((nuxtApp) => {
	const payload = nuxtApp.payload;
	if (payload?.pinia && typeof payload.pinia === "object") payload.pinia = cloneToPlainJson(payload.pinia);
});
// app/stores/auth.ts
var useAuthStore = defineStore("auth", () => {
	const authCookie = useCookie("auth_token", {
		path: "/",
		sameSite: "lax"
	});
	const user = ref((() => {
		return null;
	})());
	const token = ref(authCookie.value || null);
	const router = useRouter();
	const { $apiClient, $apiClientPub } = useNuxtApp();
	const checkPhone = async (phone) => {
		try {
			return await $apiClientPub.post("/check-phone", { phone });
		} catch (err) {
			throw new Error("Phone check failed");
		}
	};
	const register = async (payload) => {
		try {
			const response = await $apiClientPub.post("/register", payload);
			await login({
				phone: payload.phone,
				password: payload.password
			});
			return response;
		} catch (err) {
			throw new Error(err?.response?.data?.message || err.message || "Register failed");
		}
	};
	const login = async (payload) => {
		try {
			const response = await $apiClientPub.post("/login", payload);
			token.value = response.data.access_token;
			authCookie.value = token.value;
			await fetchUser();
		} catch (err) {
			throw new Error(err?.response?.data?.message || err.message || "Login failed");
		}
	};
	const fetchUser = async (params = {}) => {
		try {
			if (!token.value) return;
			const response = await $apiClient.get("/user", { params });
			user.value = response.data;
			user.value;
		} catch (err) {
			await logout();
		}
	};
	const changePassword = async (payload) => {
		try {
			return (await $apiClient.post("/change-password", payload)).data;
		} catch (err) {
			throw new Error(err?.response?.data?.message || err.message || "Password change failed");
		}
	};
	const updateProfile = async (payload) => {
		try {
			const response = await $apiClient.post("/profile-update", payload);
			user.value = response.data.user;
			return response.data;
		} catch (err) {
			throw new Error(err?.response?.data?.message || err.message || "Profile update failed");
		}
	};
	const uploadPhoto = async (file) => {
		if (!user.value) throw new Error("User not authenticated");
		try {
			const formData = new FormData();
			formData.append("photo", file);
			const response = await $apiClient.post(`/users/${user.value.id}/photo`, formData, { headers: { "Content-Type": "multipart/form-data" } });
			user.value.photo = response.data.photo;
			user.value;
			return response.data;
		} catch (err) {
			throw new Error(err?.response?.data?.message || err.message || "Photo upload failed");
		}
	};
	const logout = async () => {
		try {
			await $apiClient.post("/logout", {});
		} catch (err) {}
		user.value = null;
		token.value = null;
		authCookie.value = null;
		await router.push("/join");
	};
	const sendOtp = async (phone) => {
		try {
			return await $apiClient.post("/send-otp", { phone });
		} catch (err) {
			throw new Error(err?.response?.data?.message || err.message || "Login failed");
		}
	};
	const resetPasswordWithOtp = async (payload) => {
		try {
			return await $apiClient.post("/reset-password", payload);
		} catch (err) {
			throw new Error(err?.response?.data?.message || err.message || "Login failed");
		}
	};
	return {
		user,
		token,
		register,
		login,
		fetchUser,
		checkPhone,
		changePassword,
		updateProfile,
		uploadPhoto,
		logout,
		sendOtp,
		resetPasswordWithOtp
	};
});
// virtual:nuxt:%23build%2Fplugins.server.mjs
var virtual_nuxt__23build_2Fplugins_server_default = [
	payloadPlugin,
	plugin$3,
	plugin$2,
	plugin$1,
	plugin,
	virtual_nuxt__23build_2Fcomponents_plugin_default,
	_00_pinia_payload_sanitize_default,
	/* @__PURE__ */ defineNuxtPlugin((nuxtApp) => {
		const API_BASE_URL = (/* @__PURE__ */ useRuntimeConfig()).public.NUXT_API_BASE_URL || "https://api.bspmr.org";
		const apiClientPub = axios.create({
			baseURL: API_BASE_URL + "/api",
			headers: { "Content-Type": "application/json" }
		});
		const apiClient = axios.create({
			baseURL: API_BASE_URL + "/api",
			headers: { "Content-Type": "application/json" }
		});
		apiClient.interceptors.request.use(async (config) => {
			const token = useAuthStore().token || null;
			if (token) config.headers.Authorization = `Bearer ${token}`;
			console.log("API call initiated...");
			return config;
		}, (error) => {
			return Promise.reject(error);
		});
		apiClient.interceptors.response.use((response) => {
			return response;
		}, (error) => {
			if (error.response && error.response.status === 403) console.log("403 Forbidden response received, redirecting to dashboard...");
			return Promise.reject(error);
		});
		nuxtApp.provide("apiClient", apiClient);
		nuxtApp.provide("apiClientPub", apiClientPub);
	})
];
// virtual:nuxt:%23build%2Flayouts.mjs
var virtual_nuxt__23build_2Flayouts_default = {
	admin: defineAsyncComponent(() => import('../build/admin-BY4ElcNX.mjs').then((m) => m.default || m)),
	app: defineAsyncComponent(() => import('../build/app-DcgxyRih.mjs').then((m) => m.default || m)),
	"conference-admin": defineAsyncComponent(() => import('../build/conference-admin-tMFGrIYn.mjs').then((m) => m.default || m)),
	home: defineAsyncComponent(() => import('../build/home-C-Zt0r9e.mjs').then((m) => m.default || m))
};
// node_modules/nuxt/dist/app/components/nuxt-layout.js
var LayoutLoader = defineComponent({
	name: "LayoutLoader",
	inheritAttrs: false,
	props: {
		name: String,
		layoutProps: Object
	},
	setup(props, context) {
		return () => h(virtual_nuxt__23build_2Flayouts_default[props.name], props.layoutProps, context.slots);
	}
});
var nuxt_layout_default = defineComponent({
	name: "NuxtLayout",
	inheritAttrs: false,
	props: {
		name: {
			type: [
				String,
				Boolean,
				Object
			],
			default: null
		},
		fallback: {
			type: [String, Object],
			default: null
		}
	},
	setup(props, context) {
		const nuxtApp = useNuxtApp();
		const injectedRoute = inject(PageRouteSymbol);
		const route = !injectedRoute || injectedRoute === useRoute() ? useRoute$1() : injectedRoute;
		const layout = computed(() => {
			let layout = resolveLayoutName(route, props.name);
			if (layout && !(layout in virtual_nuxt__23build_2Flayouts_default)) {
				if (props.fallback) layout = unref(props.fallback);
			}
			return layout;
		});
		provide(LayoutSymbol, layout);
		const resolveRouteLayout = (routeToCheck) => resolveLayoutName(routeToCheck, props.name);
		const layoutRef = shallowRef();
		context.expose({ layoutRef });
		const done = nuxtApp.deferHydration();
		let lastLayout;
		return () => {
			const hasTransition = !!layout.value && layout.value in virtual_nuxt__23build_2Flayouts_default && !!(route?.meta.layoutTransition ?? false);
			const transitionProps = hasTransition && _mergeTransitionProps([
				route?.meta.layoutTransition,
				false,
				{
					onBeforeLeave() {
						_startTransition(nuxtApp);
					},
					onAfterLeave() {
						_finishTransition(nuxtApp);
					}
				}
			]);
			const previouslyRenderedLayout = lastLayout;
			lastLayout = layout.value;
			return _wrapInTransition(transitionProps, { default: () => h(Suspense, {
				suspensible: true,
				onResolve: async () => {
					await nextTick(done);
				}
			}, { default: () => h(LayoutProvider, {
				layoutProps: mergeProps(context.attrs, route.meta.layoutProps ?? {}, { ref: layoutRef }),
				key: layout.value || void 0,
				name: layout.value,
				shouldProvide: !props.name,
				resolveRouteLayout,
				isRenderingNewLayout: (name) => {
					return name !== previouslyRenderedLayout && name === layout.value;
				},
				hasTransition
			}, context.slots) }) }).default();
		};
	}
});
var LayoutProvider = defineComponent({
	name: "NuxtLayoutProvider",
	inheritAttrs: false,
	props: {
		name: { type: [String, Boolean] },
		layoutProps: { type: Object },
		hasTransition: { type: Boolean },
		shouldProvide: { type: Boolean },
		isRenderingNewLayout: {
			type: Function,
			required: true
		},
		resolveRouteLayout: {
			type: Function,
			required: true
		}
	},
	setup(props, context) {
		const name = props.name;
		if (props.shouldProvide) provide(LayoutMetaSymbol, { isCurrent: (route) => name === false || name === props.resolveRouteLayout(route) });
		const injectedRoute = inject(PageRouteSymbol);
		const isNotWithinNuxtPage = injectedRoute && injectedRoute === useRoute();
		const enclosingLayout = inject(LayoutMetaSymbol, null);
		if (isNotWithinNuxtPage) {
			const vueRouterRoute = useRoute$1();
			const reactiveChildRoute = {};
			for (const _key in vueRouterRoute) {
				const key = _key;
				Object.defineProperty(reactiveChildRoute, key, {
					enumerable: true,
					get: () => {
						return props.isRenderingNewLayout(props.name) && (!enclosingLayout || enclosingLayout.isCurrent(vueRouterRoute)) ? vueRouterRoute[key] : injectedRoute[key];
					}
				});
			}
			provide(PageRouteSymbol, shallowReactive(reactiveChildRoute));
		}
		return () => {
			if (!name || typeof name === "string" && !(name in virtual_nuxt__23build_2Flayouts_default)) return context.slots.default?.();
			return h(LayoutLoader, {
				key: name,
				layoutProps: props.layoutProps,
				name
			}, context.slots);
		};
	}
});
// app/components/ui/UiToaster.vue?vue&type=script&setup=true&lang.ts
var UiToaster_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "UiToaster",
	__ssrInlineRender: true,
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(ClientOnly, _attrs, null, _parent));
		};
	}
});
// \0plugin-vue:export-helper
var _plugin_vue_export_helper_default = (sfc, props) => {
	const target = sfc.__vccOpts || sfc;
	for (const [key, val] of props) target[key] = val;
	return target;
};
// app/components/ui/UiToaster.vue
var _sfc_setup$4 = UiToaster_vue_vue_type_script_setup_true_lang_default.setup;
UiToaster_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/UiToaster.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var UiToaster_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(UiToaster_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-cf8c98de"]]), { __name: "UiToaster" });
// app/utils/swal.ts
var swalState = reactive({
	current: null,
	queue: []
});
// app/components/ui/UiSwal.vue?vue&type=script&setup=true&lang.ts
var UiSwal_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "UiSwal",
	__ssrInlineRender: true,
	setup(__props) {
		const inputValue = ref("");
		const busy = ref(false);
		let timerId = null;
		watch(() => swalState.current, (cur) => {
			if (timerId) clearTimeout(timerId);
			busy.value = false;
			if (!cur) return;
			inputValue.value = cur.opts.inputValue ?? "";
			if (cur.opts.timer) timerId = setTimeout(() => close({
				isConfirmed: false,
				isDenied: false,
				isDismissed: true
			}), cur.opts.timer);
		});
		function close(r) {
			swalState.current?.resolve(r);
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(ClientOnly, _attrs, null, _parent));
		};
	}
});
// app/components/ui/UiSwal.vue
var _sfc_setup$3 = UiSwal_vue_vue_type_script_setup_true_lang_default.setup;
UiSwal_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/UiSwal.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var UiSwal_default = Object.assign(UiSwal_vue_vue_type_script_setup_true_lang_default, { __name: "UiSwal" });
// node_modules/nuxt/dist/app/components/route-provider.js
var defineRouteProvider = (name = "RouteProvider") => defineComponent({
	name,
	props: {
		route: {
			type: Object,
			required: true
		},
		vnode: Object,
		vnodeRef: Object,
		renderKey: String,
		trackRootNodes: Boolean,
		routeRecord: Object
	},
	setup(props) {
		props.renderKey;
		const previousRoute = props.route;
		const route = {};
		for (const key in props.route) route[key] = previousRoute[key];
		provide(PageRouteSymbol, shallowReactive(route));
		return () => {
			if (!props.vnode) return props.vnode;
			return h(props.vnode, { ref: props.vnodeRef });
		};
	}
});
var RouteProvider = defineRouteProvider();
// node_modules/nuxt/dist/pages/runtime/page.js
var page_default = defineComponent({
	name: "NuxtPage",
	inheritAttrs: false,
	props: {
		name: { type: String },
		transition: {
			type: [Boolean, Object],
			default: void 0
		},
		keepalive: {
			type: [Boolean, Object],
			default: void 0
		},
		route: { type: Object },
		pageKey: {
			type: [Function, String],
			default: null
		}
	},
	setup(props, { attrs, slots, expose }) {
		const nuxtApp = useNuxtApp();
		const pageRef = ref();
		inject(PageRouteSymbol, null);
		expose({ pageRef });
		inject(LayoutMetaSymbol, null);
		nuxtApp.deferHydration();
		return () => {
			return h(RouterView, {
				name: props.name,
				route: props.route,
				...attrs
			}, { default: markStableSlot((routeProps) => {
				return h(Suspense, { suspensible: true }, { default() {
					return h(RouteProvider, {
						vnode: slots.default ? normalizeSlot(slots.default, routeProps) : routeProps.Component,
						route: routeProps.route,
						vnodeRef: pageRef
					});
				} });
			}) });
		};
	}
});
function markStableSlot(fn) {
	const wrapped = ((routeProps) => {
		const result = fn(routeProps);
		if (Array.isArray(result)) return result;
		if (result == null || !isVNode(result)) return [createCommentVNode()];
		return [result];
	});
	wrapped._n = true;
	return wrapped;
}
function normalizeSlot(slot, data) {
	const slotContent = slot(data);
	return slotContent.length === 1 ? h(slotContent[0]) : h(Fragment, void 0, slotContent);
}
// app/app.vue?vue&type=script&setup=true&lang.ts
var image = "/logo.jpg";
var app_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "app",
	__ssrInlineRender: true,
	setup(__props) {
		const title = ref("BSPMR - Bangladesh Society of Physical Medicine & Rehabilitation");
		const description = ref("The official website of BSPMR, the leading platform for physical medicine and rehabilitation professionals in Bangladesh.");
		useSeoMeta({
			title,
			ogTitle: title,
			description,
			ogDescription: description,
			ogImage: image,
			ogImageAlt: "BSPMR Logo",
			twitterCard: "summary_large_image",
			twitterTitle: title,
			twitterDescription: description,
			twitterImage: image,
			keywords: ref("BSPMR, Physical Medicine, Rehabilitation, Bangladesh, Doctors, Medical Society, Conferences, Medical Events")
		});
		useHead({
			htmlAttrs: { lang: "en" },
			link: [{
				rel: "icon",
				type: "image/png",
				href: "/favicon.ico"
			}, {
				key: "canonical",
				rel: "canonical",
				href: "https://bspmr.org"
			}],
			bodyAttrs: { class: "scrollbar" }
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "font-noto" }, _attrs))}>`);
			_push(ssrRenderComponent(nuxt_layout_default, { class: "bg-gray-50 print:bg-white" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(UiToaster_default, null, null, _parent, _scopeId));
						_push(ssrRenderComponent(UiSwal_default, null, null, _parent, _scopeId));
						_push(ssrRenderComponent(page_default, null, null, _parent, _scopeId));
					} else return [
						createVNode(UiToaster_default),
						createVNode(UiSwal_default),
						createVNode(page_default)
					];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
		};
	}
});
// app/app.vue
var _sfc_setup$2 = app_vue_vue_type_script_setup_true_lang_default.setup;
app_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("app.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var app_default = app_vue_vue_type_script_setup_true_lang_default;
// node_modules/nuxt/dist/app/components/nuxt-error-page.vue
var _sfc_main$1 = {
	__name: "nuxt-error-page",
	__ssrInlineRender: true,
	props: { error: Object },
	async setup(__props) {
		let __temp, __restore;
		const _error = __props.error;
		const status = Number(_error.statusCode || 500);
		const is404 = status === 404;
		const statusText = _error.statusMessage ?? (is404 ? "Page Not Found" : "Internal Server Error");
		const description = _error.message || statusText;
		const stack = void 0;
		const ErrorTemplate = (is404 ? ([__temp, __restore] = withAsyncContext(() => import('../build/error-404-JLLrihHH.mjs')), __temp = await __temp, __restore(), __temp) : ([__temp, __restore] = withAsyncContext(() => import('../build/error-500-Cm2QAFhY.mjs')), __temp = await __temp, __restore(), __temp)).default;
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(unref(ErrorTemplate), mergeProps({
				status: unref(status),
				statusText: unref(statusText),
				statusCode: unref(status),
				statusMessage: unref(statusText),
				description: unref(description),
				stack: unref(stack)
			}, _attrs), null, _parent));
		};
	}
};
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../node_modules/nuxt/dist/app/components/nuxt-error-page.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
// virtual:nuxt:%23build%2Fisland-renderer.mjs
var IslandRenderer = () => null;
// node_modules/nuxt/dist/app/components/nuxt-root.vue
var _sfc_main = {
	__name: "nuxt-root",
	__ssrInlineRender: true,
	setup(__props) {
		const nuxtApp = useNuxtApp();
		nuxtApp.deferHydration();
		nuxtApp.ssrContext.url;
		const SingleRenderer = false;
		provide(PageRouteSymbol, useRoute());
		nuxtApp.hooks.callHookWith((hooks) => hooks.map((hook) => hook()), "vue:setup", []);
		const error = /* @__PURE__ */ useError();
		const abortRender = error.value && !nuxtApp.ssrContext.error;
		onErrorCaptured((err, target, info) => {
			nuxtApp.hooks.callHook("vue:error", err, target, info)?.catch((hookError) => console.error("[nuxt] Error in `vue:error` hook", hookError));
			{
				const p = nuxtApp.runWithContext(() => showError(createErrorFromThrown(err, {
					route: nuxtApp._route
				})));
				onServerPrefetch(() => p);
				_invokeAppErrorHandler(nuxtApp, err, target, info);
				return false;
			}
		});
		const islandContext = nuxtApp.ssrContext.islandContext;
		return (_ctx, _push, _parent, _attrs) => {
			ssrRenderSuspense(_push, {
				default: () => {
					if (unref(abortRender)) _push(`<div></div>`);
					else if (unref(error)) _push(ssrRenderComponent(unref(_sfc_main$1), { error: unref(error) }, null, _parent));
					else if (unref(islandContext)) _push(ssrRenderComponent(unref(IslandRenderer), { context: unref(islandContext) }, null, _parent));
					else if (unref(SingleRenderer)) renderVNode(_push, createVNode(resolveDynamicComponent(unref(SingleRenderer)), null, null), _parent);
					else _push(ssrRenderComponent(unref(app_default), null, null, _parent));
				}});
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../node_modules/nuxt/dist/app/components/nuxt-root.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
// node_modules/nuxt/dist/app/entry.js
var entry$1 = async function createNuxtAppServer(ssrContext) {
	const vueApp = createApp(_sfc_main);
	const nuxt = createNuxtApp({
		vueApp,
		ssrContext
	});
	try {
		await applyPlugins(nuxt, virtual_nuxt__23build_2Fplugins_server_default);
		await nuxt.hooks.callHook("app:created", vueApp);
	} catch (error) {
		await nuxt.hooks.callHook("app:error", error);
		nuxt.payload.error ||= createErrorFromThrown(error, { route: nuxt._route });
	}
	if (ssrContext && (ssrContext["~renderResponse"] || ssrContext._renderResponse)) throw new Error("skipping render");
	return vueApp;
};
var entry_default = ((ssrContext) => entry$1(ssrContext));

const entry = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: entry_default
}, Symbol.toStringTag, { value: 'Module' }));

export { ClientOnly as C, NuxtLink as N, _plugin_vue_export_helper_default as _, useRouter as a, useRoute as b, useAuthStore as c, useAsyncData as d, useCookie as e, useState as f, useHead as g, useRuntimeConfig as h, setResponseStatus as i, useRequestEvent as j, useSeoMeta as k, defineNuxtRouteMiddleware as l, executeAsync as m, navigateTo as n, entry as o, page_default as p, showError as s, tryUseNuxtApp as t, useNuxtApp as u, vforBound as v };
//# sourceMappingURL=entry.mjs.map
