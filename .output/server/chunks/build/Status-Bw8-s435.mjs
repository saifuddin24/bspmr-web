import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, u as unref, _ as ssrInterpolate, E as computed, X as useSSRContext } from '../_/vue.mjs';

// app/components/admin-print/Status.vue?vue&type=script&setup=true&lang.ts
var Status_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Status",
	__ssrInlineRender: true,
	props: { value: {} },
	setup(__props) {
		const props = __props;
		const tone = computed(() => {
			const v = String(props.value || "").toLowerCase();
			if ([
				"approved",
				"active",
				"completed",
				"paid"
			].includes(v)) return "bg-green-100 text-green-800";
			if (v === "pending") return "bg-amber-100 text-amber-800";
			if (["rejected", "inactive"].includes(v)) return "bg-red-100 text-red-800";
			return "bg-ink-100 text-ink-700";
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<span${ssrRenderAttrs(mergeProps({ class: ["inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold capitalize print:rounded-none print:bg-transparent print:p-0 print:font-normal print:text-black", unref(tone)] }, _attrs))}>${ssrInterpolate(__props.value || "N/A")}</span>`);
		};
	}
});
// app/components/admin-print/Status.vue
var _sfc_setup = Status_vue_vue_type_script_setup_true_lang_default.setup;
Status_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin-print/Status.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var Status_default = Object.assign(Status_vue_vue_type_script_setup_true_lang_default, { __name: "AdminPrintStatus" });

export { Status_default as S };
//# sourceMappingURL=Status-Bw8-s435.mjs.map
