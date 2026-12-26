import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { v as defineComponent, _ as ssrInterpolate, X as useSSRContext } from '../_/vue.mjs';

// app/components/LaravelErrors.vue?vue&type=script&setup=true&lang.ts
var LaravelErrors_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "LaravelErrors",
	__ssrInlineRender: true,
	props: { errors: Array },
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[-->`);
			ssrRenderList(__props.errors, (err) => {
				_push(`<p class="mt-1 text-sm text-red-600">${ssrInterpolate(err)}</p>`);
			});
			_push(`<!--]-->`);
		};
	}
});
// app/components/LaravelErrors.vue
var _sfc_setup = LaravelErrors_vue_vue_type_script_setup_true_lang_default.setup;
LaravelErrors_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/LaravelErrors.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var LaravelErrors_default = Object.assign(LaravelErrors_vue_vue_type_script_setup_true_lang_default, { __name: "LaravelErrors" });

export { LaravelErrors_default as L };
//# sourceMappingURL=LaravelErrors-DQXplzNm.mjs.map
