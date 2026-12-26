import { f as useState, b as useRoute } from '../virtual/entry.mjs';
import { S as Step1_default, a as Step2_default, _ as _sfc_main$1, b as _sfc_main$2 } from './Step4-CpN-P89z.mjs';
import { x as ssrRenderAttrs, q as mergeProps, u as unref, g as ssrRenderComponent, O as isRef, D as ref, E as computed, X as useSSRContext } from '../_/vue.mjs';
import '../nitro/nitro.mjs';
import 'unhead/server';
import 'unhead/legacy';
import 'unhead/plugins';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'nostics';
import 'devalue';
import 'nostics/formatters/ansi';
import 'vue-router';
import 'pinia';
import 'unhead/utils';
import 'axios';

// app/pages/join.vue
var _sfc_main = {
	__name: "join",
	__ssrInlineRender: true,
	setup(__props) {
		const data = ref({
			step: 1,
			phone: ""
		});
		useState("isAuthenticated", () => false);
		const route = useRoute();
		const sanitizeNextPath = (value) => {
			const routePath = decodeURIComponent(value || "").toLowerCase();
			if (typeof routePath !== "string") return "/dashboard";
			if (!routePath.startsWith("/") || routePath.startsWith("//")) return "/dashboard";
			return routePath;
		};
		const redirectTarget = computed(() => sanitizeNextPath(route.query.next));
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "flex min-h-[70vh] items-center justify-center bg-ink-50 px-4 py-16" }, _attrs))}><div class="w-full max-w-md rounded-3xl border border-ink-100 bg-white p-6 shadow-xl shadow-ink-900/5 sm:p-10">`);
			if (unref(data).step === 1) _push(ssrRenderComponent(Step1_default, {
				modelValue: unref(data),
				"onUpdate:modelValue": ($event) => isRef(data) ? data.value = $event : null,
				target: unref(redirectTarget)
			}, null, _parent));
			else _push(`<!---->`);
			if (unref(data).step === 2) _push(ssrRenderComponent(Step2_default, {
				modelValue: unref(data),
				"onUpdate:modelValue": ($event) => isRef(data) ? data.value = $event : null,
				target: unref(redirectTarget)
			}, null, _parent));
			else _push(`<!---->`);
			if (unref(data).step === 3) _push(ssrRenderComponent(_sfc_main$1, {
				modelValue: unref(data),
				"onUpdate:modelValue": ($event) => isRef(data) ? data.value = $event : null,
				target: unref(redirectTarget)
			}, null, _parent));
			else _push(`<!---->`);
			if (unref(data).step === 4) _push(ssrRenderComponent(_sfc_main$2, {
				modelValue: unref(data),
				"onUpdate:modelValue": ($event) => isRef(data) ? data.value = $event : null,
				target: unref(redirectTarget)
			}, null, _parent));
			else _push(`<!---->`);
			_push(`</div></section>`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/join.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=join-CmJqvKjk.mjs.map
