import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, a7 as ssrRenderClass, _ as ssrInterpolate, a4 as ssrRenderSlot, X as useSSRContext } from '../_/vue.mjs';

// app/components/ui/UiEmpty.vue?vue&type=script&setup=true&lang.ts
var UiEmpty_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "UiEmpty",
	__ssrInlineRender: true,
	props: {
		message: { default: "Nothing to show yet." },
		icon: { default: "fa-inbox" },
		tone: { default: "muted" }
	},
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: ["flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed px-6 py-14 text-center", __props.tone === "error" ? "border-red-200 bg-red-50 text-red-700" : "border-ink-200 bg-white text-ink-500"] }, _attrs))}><i class="${ssrRenderClass([
				"far text-3xl",
				__props.icon,
				__props.tone === "error" ? "text-red-400" : "text-ink-300"
			])}"></i><p class="text-sm font-medium">${ssrInterpolate(__props.message)}</p>`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`</div>`);
		};
	}
});
// app/components/ui/UiEmpty.vue
var _sfc_setup = UiEmpty_vue_vue_type_script_setup_true_lang_default.setup;
UiEmpty_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/UiEmpty.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var UiEmpty_default = Object.assign(UiEmpty_vue_vue_type_script_setup_true_lang_default, { __name: "UiEmpty" });

export { UiEmpty_default as U };
//# sourceMappingURL=UiEmpty-CuVakKzJ.mjs.map
