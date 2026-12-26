import { _ as _virtual_public__2Flogo_default } from './_virtual_public-C90oZgW0.mjs';
import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, Z as ssrRenderAttr, a4 as ssrRenderSlot, X as useSSRContext } from '../_/vue.mjs';

// app/components/admin-print/Sheet.vue?vue&type=script&setup=true&lang.ts
var Sheet_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Sheet",
	__ssrInlineRender: true,
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "ui-card flex flex-col gap-4 p-4 md:p-8 print:rounded-none print:border-0 print:shadow-none" }, _attrs))}>`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`</div>`);
		};
	}
});
// app/components/admin-print/Sheet.vue
var _sfc_setup$1 = Sheet_vue_vue_type_script_setup_true_lang_default.setup;
Sheet_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin-print/Sheet.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var Sheet_default = Object.assign(Sheet_vue_vue_type_script_setup_true_lang_default, { __name: "AdminPrintSheet" });
// app/components/admin-print/LetterHead.vue?vue&type=script&setup=true&lang.ts
var LetterHead_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "LetterHead",
	__ssrInlineRender: true,
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ style: { "font-family": "'Times New Roman', Times, serif" } }, _attrs))}><header class="flex items-start justify-center border-b-2 border-ink-200 pb-4 print:border-neutral-300"><div class="flex items-start gap-4"><img${ssrRenderAttr("src", _virtual_public__2Flogo_default)} alt="Organization Logo" class="h-16 w-auto"><div><h2 class="text-xl font-bold text-ink-900"> BSPMR (Bangladesh Society of Physical Medicine &amp; Rehabilitation) </h2><div class="flex flex-wrap gap-x-6 gap-y-1"><div><i class="fad fa-phone pr-2"></i><span class="text-sm text-ink-600">01715101418</span></div><div><i class="fad fa-at pr-2"></i><span class="text-sm text-ink-600">bspmrcon@gmail.com</span></div><div><i class="fad fa-map-marker-alt pr-2"></i><span class="text-sm text-ink-600">Dhaka, Bangladesh</span></div></div></div></div></header></div>`);
		};
	}
});
// app/components/admin-print/LetterHead.vue
var _sfc_setup = LetterHead_vue_vue_type_script_setup_true_lang_default.setup;
LetterHead_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin-print/LetterHead.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var LetterHead_default = Object.assign(LetterHead_vue_vue_type_script_setup_true_lang_default, { __name: "AdminPrintLetterHead" });

export { LetterHead_default as L, Sheet_default as S };
//# sourceMappingURL=LetterHead-Bo4YFPOF.mjs.map
