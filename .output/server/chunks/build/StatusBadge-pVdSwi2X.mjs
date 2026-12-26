import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, u as unref, _ as ssrInterpolate, E as computed, X as useSSRContext } from '../_/vue.mjs';

// app/components/my-activity/StatusBadge.vue?vue&type=script&setup=true&lang.ts
var StatusBadge_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StatusBadge",
	__ssrInlineRender: true,
	props: { status: {} },
	setup(__props) {
		const props = __props;
		const tone = computed(() => {
			switch (props.status) {
				case "Pending": return "bg-amber-50 text-amber-700";
				case "Published":
				case "Approved": return "bg-green-50 text-green-700";
				case "Rejected": return "bg-red-50 text-red-700";
				case "Archived": return "bg-ink-100 text-ink-600";
				default: return "bg-ink-50 text-ink-600";
			}
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<span${ssrRenderAttrs(mergeProps({ class: ["inline-block rounded-full px-2.5 py-1 text-xs font-bold", unref(tone)] }, _attrs))}>${ssrInterpolate(__props.status || "N/A")}</span>`);
		};
	}
});
// app/components/my-activity/StatusBadge.vue
var _sfc_setup = StatusBadge_vue_vue_type_script_setup_true_lang_default.setup;
StatusBadge_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/my-activity/StatusBadge.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var StatusBadge_default = Object.assign(StatusBadge_vue_vue_type_script_setup_true_lang_default, { __name: "MyActivityStatusBadge" });

export { StatusBadge_default as S };
//# sourceMappingURL=StatusBadge-pVdSwi2X.mjs.map
