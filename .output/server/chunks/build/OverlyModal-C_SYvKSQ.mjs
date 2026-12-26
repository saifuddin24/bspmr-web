import { _ as _plugin_vue_export_helper_default } from '../virtual/entry.mjs';
import { x as ssrRenderAttrs, q as mergeProps, a4 as ssrRenderSlot, X as useSSRContext } from '../_/vue.mjs';

// app/components/OverlyModal.vue
var _sfc_main = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
	_push(`<div${ssrRenderAttrs(mergeProps({ class: "fixed inset-0 z-50 flex items-center justify-center bg-ink-950/60 backdrop-blur-xs" }, _attrs))}><div class="mx-4 max-h-[calc(100dvh-2rem)] min-h-40 w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl shadow-ink-950/30">`);
	ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
	_push(`</div></div>`);
}
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/OverlyModal.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var OverlyModal_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(_sfc_main, [["ssrRender", _sfc_ssrRender]]), { __name: "OverlyModal" });

export { OverlyModal_default as O };
//# sourceMappingURL=OverlyModal-C_SYvKSQ.mjs.map
