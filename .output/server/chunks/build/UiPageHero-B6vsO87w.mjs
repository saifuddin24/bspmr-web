import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { N as NuxtLink } from '../virtual/entry.mjs';
import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, y as withCtx, a2 as createTextVNode, _ as ssrInterpolate, a3 as toDisplayString, a4 as ssrRenderSlot, X as useSSRContext } from '../_/vue.mjs';

// app/components/ui/UiPageHero.vue?vue&type=script&setup=true&lang.ts
var UiPageHero_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "UiPageHero",
	__ssrInlineRender: true,
	props: {
		title: {},
		eyebrow: {},
		subtitle: {},
		crumbs: {}
	},
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "relative overflow-hidden bg-ink-900 text-white print:hidden" }, _attrs))}><div class="absolute -right-24 -top-32 size-[26rem] rounded-full bg-brand-600/30 blur-3xl"></div><div class="absolute -bottom-40 -left-24 size-[22rem] rounded-full bg-brand-600/15 blur-3xl"></div><div class="absolute inset-0 opacity-[0.08]" style="background-image:radial-gradient(#fff 1px, transparent 1px);background-size:22px 22px;"></div><div class="wrap relative py-12 md:py-16">`);
			if (__props.crumbs?.length) {
				_push(`<nav aria-label="Breadcrumb" class="mb-5"><ol class="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-ink-300"><li>`);
				_push(ssrRenderNuxtLink(NuxtLink, {
					to: "/",
					class: "transition-colors hover:text-white"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Home`);
						else return [createTextVNode("Home")];
					}),
					_: 1
				}, _parent));
				_push(`</li><!--[-->`);
				ssrRenderList(__props.crumbs, (c, i) => {
					_push(`<li class="flex items-center gap-2"><i class="far fa-chevron-right text-[9px] text-ink-400"></i>`);
					if (c.to) _push(ssrRenderNuxtLink(NuxtLink, {
						to: c.to,
						class: "transition-colors hover:text-white"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`${ssrInterpolate(c.label)}`);
							else return [createTextVNode(toDisplayString(c.label), 1)];
						}),
						_: 2
					}, _parent));
					else _push(`<span class="text-white" aria-current="page">${ssrInterpolate(c.label)}</span>`);
					_push(`</li>`);
				});
				_push(`<!--]--></ol></nav>`);
			} else _push(`<!---->`);
			_push(`<div class="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"><div class="min-w-0 max-w-3xl">`);
			if (__props.eyebrow) _push(`<p class="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-300"><span class="h-px w-6 bg-brand-300"></span> ${ssrInterpolate(__props.eyebrow)}</p>`);
			else _push(`<!---->`);
			_push(`<h1 class="text-3xl font-extrabold leading-tight text-white sm:text-4xl xl:text-5xl">${ssrInterpolate(__props.title)}</h1>`);
			if (__props.subtitle) _push(`<p class="mt-4 max-w-2xl text-base leading-relaxed text-ink-200 md:text-lg">${ssrInterpolate(__props.subtitle)}</p>`);
			else _push(`<!---->`);
			_push(`</div>`);
			if (_ctx.$slots.default) {
				_push(`<div class="flex shrink-0 flex-wrap items-center gap-3">`);
				ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
				_push(`</div>`);
			} else _push(`<!---->`);
			_push(`</div></div></section>`);
		};
	}
});
// app/components/ui/UiPageHero.vue
var _sfc_setup = UiPageHero_vue_vue_type_script_setup_true_lang_default.setup;
UiPageHero_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/UiPageHero.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var UiPageHero_default = Object.assign(UiPageHero_vue_vue_type_script_setup_true_lang_default, { __name: "UiPageHero" });

export { UiPageHero_default as U };
//# sourceMappingURL=UiPageHero-B6vsO87w.mjs.map
