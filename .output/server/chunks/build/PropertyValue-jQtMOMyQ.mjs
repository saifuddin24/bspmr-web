import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { F as FieldValue_default } from './FieldValue-CczuOXiH.mjs';
import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, _ as ssrInterpolate, u as unref, a7 as ssrRenderClass, g as ssrRenderComponent, E as computed, X as useSSRContext } from '../_/vue.mjs';

// app/components/my-registration/PropertyValue.vue?vue&type=script&setup=true&lang.ts
var PropertyValue_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "PropertyValue",
	__ssrInlineRender: true,
	props: { regData: {} },
	setup(__props) {
		const props = __props;
		const inputOptions = computed(() => {
			if (![
				"select",
				"checkbox",
				"radio"
			].includes(props.regData.input_type) || !Array.isArray(props.regData.options)) return [];
			return props.regData.options;
		});
		const isRadioOrCheckbox = computed(() => {
			return props.regData.input_type === "checkbox" || props.regData.input_type === "radio";
		});
		const getInputChecked = (opt) => {
			if (props.regData.input_type === "checkbox" && Array.isArray(props.regData.value)) return props.regData.value.indexOf(opt) !== -1;
			if (props.regData.input_type === "radio" && typeof props.regData.value === "string") return props.regData.value === opt;
			return false;
		};
		const valueIsNotApplicable = computed(() => {
			return props.regData.value === null || props.regData.value === void 0 || props.regData.value === "" || props.regData.value?.length === 0;
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "flex flex-wrap gap-2" }, _attrs))}><p class="mr-1 font-medium text-ink-600">${ssrInterpolate(__props.regData.label)}</p>`);
			if (unref(valueIsNotApplicable)) _push(`<p class="mt-1 text-sm font-medium italic text-ink-400">N/A</p>`);
			else {
				_push(`<!--[-->`);
				if (unref(isRadioOrCheckbox)) {
					_push(`<!--[-->`);
					ssrRenderList(unref(inputOptions), (opt) => {
						_push(`<div class="flex items-start gap-1 font-semibold"><div class="flex select-none items-center"><div class="${ssrRenderClass([{
							"border-brand-600 bg-brand-600": getInputChecked(opt),
							"rounded-sm": __props.regData.input_type === "checkbox",
							"rounded-full": __props.regData.input_type === "radio"
						}, "flex size-5 items-center justify-center border-2 border-ink-300"])}">`);
						if (getInputChecked(opt)) _push(`<i class="fas fa-check text-xs text-white"></i>`);
						else _push(`<!---->`);
						_push(`</div><span class="${ssrRenderClass([getInputChecked(opt) ? "text-brand-700" : "text-ink-600", "ml-2 whitespace-nowrap font-semibold"])}">${ssrInterpolate(opt)}</span></div></div>`);
					});
					_push(`<!--]-->`);
				} else _push(ssrRenderComponent(FieldValue_default, {
					class: "font-semibold text-ink-900",
					regData: __props.regData
				}, null, _parent));
				_push(`<!--]-->`);
			}
			_push(`</div>`);
		};
	}
});
// app/components/my-registration/PropertyValue.vue
var _sfc_setup = PropertyValue_vue_vue_type_script_setup_true_lang_default.setup;
PropertyValue_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/my-registration/PropertyValue.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var PropertyValue_default = Object.assign(PropertyValue_vue_vue_type_script_setup_true_lang_default, { __name: "MyRegistrationPropertyValue" });

export { PropertyValue_default as P };
//# sourceMappingURL=PropertyValue-jQtMOMyQ.mjs.map
