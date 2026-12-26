import { _ as _plugin_vue_export_helper_default } from '../virtual/entry.mjs';
import { x as ssrRenderAttrs, q as mergeProps, X as useSSRContext } from '../_/vue.mjs';

// app/components/loader/common.vue
var _sfc_main = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
	_push(`<div${ssrRenderAttrs(mergeProps({
		class: "flex w-full flex-col items-center gap-3 rounded-2xl border border-ink-100 bg-white p-10",
		role: "status",
		"aria-live": "polite"
	}, _attrs))}><div class="relative size-11"><div class="absolute inset-0 rounded-full border-4 border-ink-100"></div><div class="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-brand-600"></div></div><span class="text-sm font-medium text-ink-500">Loading…</span></div>`);
}
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/loader/common.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var common_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(_sfc_main, [["ssrRender", _sfc_ssrRender]]), { __name: "LoaderCommon" });

export { common_default as c };
//# sourceMappingURL=common-Dax6_jlC.mjs.map
