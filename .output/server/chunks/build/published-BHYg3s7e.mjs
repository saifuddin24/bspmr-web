import { u as useArticleStore } from './article-MyIinfhn.mjs';
import { d as useAsyncData, N as NuxtLink } from '../virtual/entry.mjs';
import { c as composables_exports } from './composables-DlwI-nmj.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { U as UiPageHero_default } from './UiPageHero-B6vsO87w.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { S as StatusBadge_default } from './StatusBadge-B0lt09xa.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { v as defineComponent, w as withAsyncContext, g as ssrRenderComponent, u as unref, x as ssrRenderAttrs, q as mergeProps, _ as ssrInterpolate, Z as ssrRenderAttr, y as withCtx, a2 as createTextVNode, j as createVNode, E as computed, X as useSSRContext } from '../_/vue.mjs';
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

// app/components/article/Item.vue?vue&type=script&setup=true&lang.ts
var Item_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Item",
	__ssrInlineRender: true,
	props: { article: {} },
	setup(__props) {
		const props = __props;
		const formattedDate = computed(() => new Date(props.article.created_at).toLocaleDateString("en-GB"));
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<article${ssrRenderAttrs(mergeProps({ class: "group flex h-full flex-col rounded-2xl border border-ink-100 bg-white p-6 transition-all hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-ink-900/5" }, _attrs))}><div class="flex items-center justify-between gap-3">`);
			_push(ssrRenderComponent(StatusBadge_default, { status: __props.article.status }, null, _parent));
			_push(`<span class="text-xs font-semibold text-ink-500">${ssrInterpolate(unref(formattedDate))}</span></div><h3 class="mt-5 line-clamp-2 text-lg font-bold leading-snug text-ink-950">${ssrInterpolate(__props.article.title)}</h3>`);
			if (__props.article.tags?.length) {
				_push(`<div class="mt-3 flex flex-wrap gap-2"><!--[-->`);
				ssrRenderList(__props.article.tags, (tag, idx) => {
					_push(`<span class="rounded-2xl bg-ink-50 px-3 py-1 text-xs font-semibold text-ink-600">${ssrInterpolate(tag)}</span>`);
				});
				_push(`<!--]--></div>`);
			} else _push(`<!---->`);
			if (__props.article.file) _push(`<div class="mt-4"><a${ssrRenderAttr("href", __props.article.file)} target="_blank" class="inline-flex items-center gap-2 text-sm font-semibold text-ink-700 transition-colors hover:text-brand-700"><i class="far fa-file-alt"></i> View Attachment </a></div>`);
			else _push(`<!---->`);
			_push(`<div class="mt-auto pt-6">`);
			_push(ssrRenderNuxtLink(NuxtLink, {
				to: `/articles/${__props.article.id}/public-show`,
				class: "inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(` View Details <i class="far fa-arrow-right text-xs transition-transform group-hover:translate-x-1"${_scopeId}></i>`);
					else return [createTextVNode(" View Details "), createVNode("i", { class: "far fa-arrow-right text-xs transition-transform group-hover:translate-x-1" })];
				}),
				_: 1
			}, _parent));
			_push(`</div></article>`);
		};
	}
});
// app/components/article/Item.vue
var _sfc_setup$1 = Item_vue_vue_type_script_setup_true_lang_default.setup;
Item_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/article/Item.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var Item_default = Object.assign(Item_vue_vue_type_script_setup_true_lang_default, { __name: "ArticleItem" });
// app/pages/articles/published.vue?vue&type=script&setup=true&lang.ts
var published_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "published",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const articleStore = useArticleStore();
		const { data } = ([__temp, __restore] = withAsyncContext(async () => useAsyncData("published-articles", async () => {
			return await articleStore.fetchPublishedArticles() ?? [];
		})), __temp = await __temp, __restore(), __temp);
		const { articles, loading } = (0, composables_exports.storeToRefs)(articleStore);
		if (Array.isArray(data)) articleStore.articles = data;
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[-->`);
			_push(ssrRenderComponent(UiPageHero_default, {
				eyebrow: "Knowledge",
				title: "Published Articles",
				subtitle: "Explore our curated collection of insightful and well-researched articles.",
				crumbs: [{ label: "Articles" }]
			}, null, _parent));
			_push(`<section class="py-16"><div class="wrap">`);
			if (unref(loading)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (unref(articles).length > 0) {
				_push(`<div class="grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3"><!--[-->`);
				ssrRenderList(unref(articles), (article) => {
					_push(ssrRenderComponent(Item_default, {
						key: article.id,
						article
					}, null, _parent));
				});
				_push(`<!--]--></div>`);
			} else _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-newspaper",
				message: "No articles found. There are currently no published articles available."
			}, null, _parent));
			_push(`</div></section><!--]-->`);
		};
	}
});
// app/pages/articles/published.vue
var _sfc_setup = published_vue_vue_type_script_setup_true_lang_default.setup;
published_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/articles/published.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var published_default = published_vue_vue_type_script_setup_true_lang_default;

export { published_default as default };
//# sourceMappingURL=published-BHYg3s7e.mjs.map
