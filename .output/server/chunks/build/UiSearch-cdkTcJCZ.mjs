import { b as useRoute, a as useRouter } from '../virtual/entry.mjs';
import { v as defineComponent, D as ref, I as watch, x as ssrRenderAttrs, q as mergeProps, Z as ssrRenderAttr, u as unref, X as useSSRContext } from '../_/vue.mjs';

// app/components/ui/UiSearch.vue?vue&type=script&setup=true&lang.ts
var UiSearch_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "UiSearch",
	__ssrInlineRender: true,
	props: {
		modelValue: {},
		minLength: {},
		placeholder: {}
	},
	emits: ["update:modelValue", "search"],
	setup(__props, { emit: __emit }) {
		useRoute();
		useRouter();
		const props = __props;
		const emit = __emit;
		const input = ref(props.modelValue);
		props.minLength;
		watch(() => props.modelValue, (v) => {
			input.value = v;
		});
		watch(input, (v) => emit("update:modelValue", v));
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "relative" }, _attrs))}><i class="far fa-search pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-ink-400"></i><input${ssrRenderAttr("value", unref(input))} type="search"${ssrRenderAttr("placeholder", __props.placeholder || "Search…")} aria-label="Search" class="w-full rounded-full border border-ink-200 bg-white py-3 pl-11 pr-24 text-sm text-ink-900 placeholder:text-ink-400 transition focus:border-brand-500 focus:outline-hidden focus:ring-4 focus:ring-brand-100">`);
			if (unref(input).length) _push(`<button type="button" class="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-full bg-brand-600 px-4 py-1.5 text-xs font-bold text-white transition-colors hover:bg-brand-700"> Search </button>`);
			else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
// app/components/ui/UiSearch.vue
var _sfc_setup = UiSearch_vue_vue_type_script_setup_true_lang_default.setup;
UiSearch_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/UiSearch.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var UiSearch_default = Object.assign(UiSearch_vue_vue_type_script_setup_true_lang_default, { __name: "UiSearch" });

export { UiSearch_default as U };
//# sourceMappingURL=UiSearch-cdkTcJCZ.mjs.map
