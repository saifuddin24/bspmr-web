import { useRouter } from 'vue-router';
import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, X as useSSRContext } from '../_/vue.mjs';

// app/components/BackButton.vue?vue&type=script&setup=true&lang.ts
var BackButton_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "BackButton",
	__ssrInlineRender: true,
	setup(__props) {
		useRouter();
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<button${ssrRenderAttrs(mergeProps({
				class: "ui-btn-outline",
				type: "button"
			}, _attrs))}><i class="far fa-arrow-left"></i> <span class="hidden md:inline">Back</span></button>`);
		};
	}
});
// app/components/BackButton.vue
var _sfc_setup = BackButton_vue_vue_type_script_setup_true_lang_default.setup;
BackButton_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/BackButton.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var BackButton_default = Object.assign(BackButton_vue_vue_type_script_setup_true_lang_default, { __name: "BackButton" });

export { BackButton_default as B };
//# sourceMappingURL=BackButton-DsiA_2jw.mjs.map
