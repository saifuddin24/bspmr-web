import { u as usePublicationStore } from './publication-Bw5iqHYh.mjs';
import { d as useAsyncData, N as NuxtLink } from '../virtual/entry.mjs';
import { c as composables_exports } from './composables-DlwI-nmj.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { U as UiPageHero_default } from './UiPageHero-B6vsO87w.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { v as defineComponent, w as withAsyncContext, g as ssrRenderComponent, u as unref, x as ssrRenderAttrs, q as mergeProps, Z as ssrRenderAttr, _ as ssrInterpolate, a7 as ssrRenderClass, y as withCtx, a2 as createTextVNode, X as useSSRContext } from '../_/vue.mjs';
import 'pinia';
import '../nitro/nitro.mjs';
import 'unhead/server';
import 'unhead/legacy';
import 'unhead/plugins';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'nostics';
import 'devalue';
import 'nostics/formatters/ansi';
import 'vue-router';
import 'unhead/utils';
import 'axios';

// app/components/publication/Card.vue?vue&type=script&setup=true&lang.ts
var Card_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Card",
	__ssrInlineRender: true,
	props: { publication: {} },
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "group flex flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white transition-all hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-ink-900/5" }, _attrs))}><div class="aspect-[4/3] overflow-hidden bg-ink-50">`);
			if (__props.publication.thumbnail) _push(`<img${ssrRenderAttr("src", __props.publication.thumbnail)}${ssrRenderAttr("alt", __props.publication.title)} class="size-full object-cover transition-transform duration-500 group-hover:scale-105">`);
			else _push(`<div class="flex size-full flex-col items-center justify-center gap-2 text-ink-300"><i class="far fa-book text-4xl"></i><span class="text-xs font-semibold text-ink-400">No Image</span></div>`);
			_push(`</div><div class="flex grow flex-col p-5"><h3 class="line-clamp-1 text-lg font-bold text-ink-900">${ssrInterpolate(__props.publication.title)}</h3><div class="mt-1.5 line-clamp-2 text-sm leading-relaxed text-ink-600">${`${__props.publication.description}`}</div><div class="mt-auto flex items-center justify-between gap-3 pt-5"><span class="${ssrRenderClass([__props.publication.price > 0 ? "bg-brand-50 text-brand-700" : "bg-green-100 text-green-700", "rounded-full px-3 py-1 text-xs font-bold"])}">${ssrInterpolate(__props.publication.price > 0 ? `৳ ${__props.publication.price}` : "Free")}</span>`);
			_push(ssrRenderNuxtLink(NuxtLink, {
				to: `/publications/${__props.publication.id}`,
				class: "ui-btn-primary px-4 py-2 text-xs"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(` View `);
					else return [createTextVNode(" View ")];
				}),
				_: 1
			}, _parent));
			_push(`</div></div></div>`);
		};
	}
});
// app/components/publication/Card.vue
var _sfc_setup$1 = Card_vue_vue_type_script_setup_true_lang_default.setup;
Card_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/publication/Card.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var Card_default = Object.assign(Card_vue_vue_type_script_setup_true_lang_default, { __name: "PublicationCard" });
// app/pages/publications/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const publicationStore = usePublicationStore();
		[__temp, __restore] = withAsyncContext(async () => useAsyncData("publicationList", async () => {
			return await publicationStore.fetchActivePublications() ?? [];
		})), await __temp, __restore();
		const { publicationList, loading } = (0, composables_exports.storeToRefs)(publicationStore);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[-->`);
			_push(ssrRenderComponent(UiPageHero_default, {
				eyebrow: "Library",
				title: "Publications",
				crumbs: [{ label: "Publications" }]
			}, null, _parent));
			_push(`<section class="py-16"><div class="wrap">`);
			if (unref(loading)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (unref(publicationList).length === 0) _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-book",
				message: "No publications found"
			}, null, _parent));
			else {
				_push(`<div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"><!--[-->`);
				ssrRenderList(unref(publicationList), (item) => {
					_push(ssrRenderComponent(Card_default, {
						key: item.id,
						publication: item
					}, null, _parent));
				});
				_push(`<!--]--></div>`);
			}
			_push(`</div></section><!--]-->`);
		};
	}
});
// app/pages/publications/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/publications/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var publications_default = index_vue_vue_type_script_setup_true_lang_default;

export { publications_default as default };
//# sourceMappingURL=publications-CvSEjGJq.mjs.map
