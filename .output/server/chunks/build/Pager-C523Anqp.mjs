import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, _ as ssrInterpolate, $ as includeBooleanAttr, X as useSSRContext } from '../_/vue.mjs';

// app/components/conf-admin/Pager.vue?vue&type=script&setup=true&lang.ts
var Pager_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Pager",
	__ssrInlineRender: true,
	props: { result: {} },
	emits: ["go"],
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			if (__props.result && __props.result.last_page > 1) _push(`<div${ssrRenderAttrs(mergeProps({ class: "flex flex-wrap items-center justify-between gap-3 text-sm" }, _attrs))}><p class="font-semibold text-ink-600">Showing ${ssrInterpolate(__props.result.from)}–${ssrInterpolate(__props.result.to)} of ${ssrInterpolate(__props.result.total)}</p><div class="flex gap-2"><button type="button" class="ui-btn-outline !px-4 !py-2"${includeBooleanAttr(__props.result.current_page === 1) ? " disabled" : ""}><i class="far fa-chevron-left text-xs"></i> Prev </button><button type="button" class="ui-btn-outline !px-4 !py-2"${includeBooleanAttr(__props.result.current_page === __props.result.last_page) ? " disabled" : ""}> Next <i class="far fa-chevron-right text-xs"></i></button></div></div>`);
			else _push(`<!---->`);
		};
	}
});
// app/components/conf-admin/Pager.vue
var _sfc_setup = Pager_vue_vue_type_script_setup_true_lang_default.setup;
Pager_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/conf-admin/Pager.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var Pager_default = Object.assign(Pager_vue_vue_type_script_setup_true_lang_default, { __name: "ConfAdminPager" });

export { Pager_default as P };
//# sourceMappingURL=Pager-C523Anqp.mjs.map
