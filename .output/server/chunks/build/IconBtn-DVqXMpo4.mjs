import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { N as NuxtLink } from '../virtual/entry.mjs';
import { v as defineComponent, y as withCtx, a7 as ssrRenderClass, j as createVNode, q as mergeProps, x as ssrRenderAttrs, X as useSSRContext } from '../_/vue.mjs';

// app/components/admin-content/IconBtn.vue?vue&type=script&setup=true&lang.ts
var base = "flex size-9 shrink-0 items-center justify-center rounded-full border transition-colors";
var IconBtn_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "IconBtn",
	__ssrInlineRender: true,
	props: {
		to: {},
		icon: {},
		label: {},
		danger: { type: Boolean }
	},
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			if (__props.to) _push(ssrRenderNuxtLink(NuxtLink, mergeProps({
				to: __props.to,
				"aria-label": __props.label,
				title: __props.label,
				class: [base, "border-ink-200 text-ink-700 hover:border-brand-500 hover:text-brand-700"]
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<i class="${ssrRenderClass(["far", __props.icon])}"${_scopeId}></i>`);
					else return [createVNode("i", { class: ["far", __props.icon] }, null, 2)];
				}),
				_: 1
			}, _parent));
			else _push(`<button${ssrRenderAttrs(mergeProps({
				type: "button",
				"aria-label": __props.label,
				title: __props.label,
				class: [base, __props.danger ? "border-red-200 text-red-600 hover:border-red-500 hover:bg-red-50" : "border-ink-200 text-ink-700 hover:border-brand-500 hover:text-brand-700"]
			}, _attrs))}><i class="${ssrRenderClass(["far", __props.icon])}"></i></button>`);
		};
	}
});
// app/components/admin-content/IconBtn.vue
var _sfc_setup = IconBtn_vue_vue_type_script_setup_true_lang_default.setup;
IconBtn_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin-content/IconBtn.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var IconBtn_default = Object.assign(IconBtn_vue_vue_type_script_setup_true_lang_default, { __name: "AdminContentIconBtn" });

export { IconBtn_default as I };
//# sourceMappingURL=IconBtn-DVqXMpo4.mjs.map
