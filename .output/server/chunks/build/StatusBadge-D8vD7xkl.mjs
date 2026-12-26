import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, a7 as ssrRenderClass, _ as ssrInterpolate, X as useSSRContext } from '../_/vue.mjs';

// app/components/my-research/StatusBadge.vue?vue&type=script&setup=true&lang.ts
var StatusBadge_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StatusBadge",
	__ssrInlineRender: true,
	props: { status: {} },
	setup(__props) {
		const styles = {
			Pending: "bg-amber-50 text-amber-700 ring-amber-200",
			Published: "bg-green-50 text-green-700 ring-green-200",
			Rejected: "bg-red-50 text-red-700 ring-red-200",
			Archived: "bg-ink-100 text-ink-600 ring-ink-200"
		};
		const icons = {
			Pending: "fa-clock",
			Published: "fa-check-circle",
			Rejected: "fa-times-circle",
			Archived: "fa-archive"
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<span${ssrRenderAttrs(mergeProps({ class: ["inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ring-1 ring-inset", styles[__props.status] || "bg-ink-100 text-ink-600 ring-ink-200"] }, _attrs))}><i class="${ssrRenderClass(["far text-[11px]", icons[__props.status]])}"></i> ${ssrInterpolate(__props.status)}</span>`);
		};
	}
});
// app/components/my-research/StatusBadge.vue
var _sfc_setup = StatusBadge_vue_vue_type_script_setup_true_lang_default.setup;
StatusBadge_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/my-research/StatusBadge.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var StatusBadge_default = Object.assign(StatusBadge_vue_vue_type_script_setup_true_lang_default, { __name: "MyResearchStatusBadge" });

export { StatusBadge_default as S };
//# sourceMappingURL=StatusBadge-D8vD7xkl.mjs.map
