import { u as useNuxtApp } from '../virtual/entry.mjs';
import * as import__home_runner_work_bspmr_web_bspmr_web_node_modules_pinia_dist_pinia_js from 'pinia';

// \0rolldown/runtime.js
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __exportAll = (all, flags) => {
	let target = Object.setPrototypeOf({}, null);
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	__defProp(target, Symbol.toStringTag, { value: "Module" });
	return flags & 2 ? target : Object.preventExtensions(target);
};
var __copyProps = (to, from, except, desc) => {
	if (from && typeof from === "object" || typeof from === "function") {
		for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) {
			desc = __getOwnPropDesc(from, key);
			__defProp(to, key, {
				get: desc && desc.get && !desc.configurable ? desc.get : () => from[key],
				enumerable: !desc || desc.enumerable
			});
		}
	}
	return to;
};
var __reExport = (target, mod, secondTarget) => (__copyProps(target, mod, "default"), secondTarget);
// node_modules/@pinia/nuxt/dist/runtime/composables.js
var composables_exports = /* @__PURE__ */ __exportAll({ usePinia: () => usePinia }, 2);
__reExport(composables_exports, import__home_runner_work_bspmr_web_bspmr_web_node_modules_pinia_dist_pinia_js);
var usePinia = () => useNuxtApp().$pinia;

export { composables_exports as c };
//# sourceMappingURL=composables-DlwI-nmj.mjs.map
