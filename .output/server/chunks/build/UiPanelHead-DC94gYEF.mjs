import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { N as NuxtLink } from '../virtual/entry.mjs';
import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, y as withCtx, _ as ssrInterpolate, a2 as createTextVNode, a3 as toDisplayString, a4 as ssrRenderSlot, X as useSSRContext } from '../_/vue.mjs';

// app/components/ui/UiPanelHead.vue?vue&type=script&setup=true&lang.ts
var UiPanelHead_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "UiPanelHead",
	__ssrInlineRender: true,
	props: {
		title: {},
		subtitle: {},
		crumbs: {}
	},
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between print:hidden" }, _attrs))}><div class="min-w-0">`);
			if (__props.crumbs?.length) {
				_push(`<nav aria-label="Breadcrumb" class="mb-2"><ol class="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-ink-600"><!--[-->`);
				ssrRenderList(__props.crumbs, (c, i) => {
					_push(`<li class="flex items-center gap-2">`);
					if (i) _push(`<i class="far fa-chevron-right text-[9px] text-ink-300"></i>`);
					else _push(`<!---->`);
					if (c.to) _push(ssrRenderNuxtLink(NuxtLink, {
						to: c.to,
						class: "transition-colors hover:text-brand-600"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`${ssrInterpolate(c.label)}`);
							else return [createTextVNode(toDisplayString(c.label), 1)];
						}),
						_: 2
					}, _parent));
					else _push(`<span class="text-ink-900" aria-current="page">${ssrInterpolate(c.label)}</span>`);
					_push(`</li>`);
				});
				_push(`<!--]--></ol></nav>`);
			} else _push(`<!---->`);
			_push(`<h1 class="text-2xl font-extrabold leading-tight text-ink-900 sm:text-3xl">${ssrInterpolate(__props.title)}</h1>`);
			if (__props.subtitle) _push(`<p class="mt-1 max-w-2xl text-sm text-ink-600">${ssrInterpolate(__props.subtitle)}</p>`);
			else _push(`<!---->`);
			_push(`</div>`);
			if (_ctx.$slots.default) {
				_push(`<div class="flex shrink-0 flex-wrap items-center gap-3">`);
				ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
				_push(`</div>`);
			} else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
// app/components/ui/UiPanelHead.vue
var _sfc_setup = UiPanelHead_vue_vue_type_script_setup_true_lang_default.setup;
UiPanelHead_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/UiPanelHead.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var UiPanelHead_default = Object.assign(UiPanelHead_vue_vue_type_script_setup_true_lang_default, { __name: "UiPanelHead" });

export { UiPanelHead_default as U };
//# sourceMappingURL=UiPanelHead-DC94gYEF.mjs.map
