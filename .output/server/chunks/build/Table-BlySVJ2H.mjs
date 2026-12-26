import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, a7 as ssrRenderClass, a4 as ssrRenderSlot, X as useSSRContext } from '../_/vue.mjs';

// app/components/admin-print/Table.vue?vue&type=script&setup=true&lang.ts
var Table_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Table",
	__ssrInlineRender: true,
	props: { compact: { type: Boolean } },
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "overflow-x-auto print:overflow-visible" }, _attrs))}><table class="${ssrRenderClass([__props.compact ? "print:text-xs print:leading-tight" : "", "admin-print-table min-w-full border-collapse border border-ink-200 bg-white text-sm print:w-full print:border-black print:shadow-none"])}">`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`</table></div>`);
		};
	}
});
// app/components/admin-print/Table.vue
var _sfc_setup = Table_vue_vue_type_script_setup_true_lang_default.setup;
Table_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin-print/Table.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var Table_default = Object.assign(Table_vue_vue_type_script_setup_true_lang_default, { __name: "AdminPrintTable" });

export { Table_default as T };
//# sourceMappingURL=Table-BlySVJ2H.mjs.map
