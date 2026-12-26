import { L as LaravelErrors_default } from './LaravelErrors-DQXplzNm.mjs';
import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, _ as ssrInterpolate, a4 as ssrRenderSlot, g as ssrRenderComponent, X as useSSRContext } from '../_/vue.mjs';

// app/components/conf-admin/Field.vue?vue&type=script&setup=true&lang.ts
var Field_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Field",
	__ssrInlineRender: true,
	props: {
		label: {},
		errors: {},
		hint: {},
		required: { type: Boolean }
	},
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "min-w-0" }, _attrs))}><label class="ui-label">${ssrInterpolate(__props.label)} `);
			if (__props.required) _push(`<span class="text-red-600">*</span>`);
			else _push(`<!---->`);
			_push(`</label>`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			if (__props.hint) _push(`<p class="mt-1 text-xs text-ink-500">${ssrInterpolate(__props.hint)}</p>`);
			else _push(`<!---->`);
			_push(ssrRenderComponent(LaravelErrors_default, { errors: __props.errors }, null, _parent));
			_push(`</div>`);
		};
	}
});
// app/components/conf-admin/Field.vue
var _sfc_setup = Field_vue_vue_type_script_setup_true_lang_default.setup;
Field_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/conf-admin/Field.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var Field_default = Object.assign(Field_vue_vue_type_script_setup_true_lang_default, { __name: "ConfAdminField" });

export { Field_default as F };
//# sourceMappingURL=Field-B5UEEx2S.mjs.map
