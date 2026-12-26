import { u as useNewsStore } from './news-CxskNVE9.mjs';
import { b as useRoute, a as useRouter, N as NuxtLink } from '../virtual/entry.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { U as UiPageHero_default } from './UiPageHero-B6vsO87w.mjs';
import { U as UiSearch_default } from './UiSearch-cdkTcJCZ.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { v as defineComponent, D as ref, I as watch, g as ssrRenderComponent, O as isRef, u as unref, y as withCtx, Z as ssrRenderAttr, _ as ssrInterpolate, j as createVNode, aa as openBlock, ab as createBlock, a3 as toDisplayString, a2 as createTextVNode, q as mergeProps, X as useSSRContext } from '../_/vue.mjs';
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

// app/components/news/Item.vue?vue&type=script&setup=true&lang.ts
var Item_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Item",
	__ssrInlineRender: true,
	props: { news: {} },
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderNuxtLink(NuxtLink, mergeProps({
				to: `/news/${__props.news.id}`,
				class: "group flex flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white transition-all hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-ink-900/5"
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="aspect-[4/3] overflow-hidden bg-ink-50"${_scopeId}>`);
						if (__props.news.images?.length) _push(`<img${ssrRenderAttr("src", __props.news.images[0])} alt="News Image" class="size-full object-cover transition-transform duration-500 group-hover:scale-105"${_scopeId}>`);
						else _push(`<div class="flex size-full items-center justify-center text-ink-300"${_scopeId}><i class="far fa-newspaper text-4xl"${_scopeId}></i></div>`);
						_push(`</div><div class="flex grow flex-col p-5"${_scopeId}><h2 class="line-clamp-2 grow text-base font-bold leading-snug text-ink-900 transition-colors group-hover:text-brand-700"${_scopeId}>${ssrInterpolate(__props.news.title)}</h2><span class="mt-4 inline-flex items-center gap-2 text-sm font-bold text-brand-700"${_scopeId}> Read more <i class="far fa-arrow-right transition-transform group-hover:translate-x-1"${_scopeId}></i></span></div>`);
					} else return [createVNode("div", { class: "aspect-[4/3] overflow-hidden bg-ink-50" }, [__props.news.images?.length ? (openBlock(), createBlock("img", {
						key: 0,
						src: __props.news.images[0],
						alt: "News Image",
						class: "size-full object-cover transition-transform duration-500 group-hover:scale-105"
					}, null, 8, ["src"])) : (openBlock(), createBlock("div", {
						key: 1,
						class: "flex size-full items-center justify-center text-ink-300"
					}, [createVNode("i", { class: "far fa-newspaper text-4xl" })]))]), createVNode("div", { class: "flex grow flex-col p-5" }, [createVNode("h2", { class: "line-clamp-2 grow text-base font-bold leading-snug text-ink-900 transition-colors group-hover:text-brand-700" }, toDisplayString(__props.news.title), 1), createVNode("span", { class: "mt-4 inline-flex items-center gap-2 text-sm font-bold text-brand-700" }, [createTextVNode(" Read more "), createVNode("i", { class: "far fa-arrow-right transition-transform group-hover:translate-x-1" })])])];
				}),
				_: 1
			}, _parent));
		};
	}
});
// app/components/news/Item.vue
var _sfc_setup$1 = Item_vue_vue_type_script_setup_true_lang_default.setup;
Item_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/news/Item.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var Item_default = Object.assign(Item_vue_vue_type_script_setup_true_lang_default, { __name: "NewsItem" });
// app/pages/news/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	setup(__props) {
		const newsStore = useNewsStore();
		const route = useRoute();
		const router = useRouter();
		const search = ref(route.query.search?.toString() || "");
		const loaded = ref(false);
		const onSearchInput = async (val) => {
			const query = {
				...route.query,
				search: val || void 0
			};
			router.replace({
				path: route.path,
				query
			});
			await newsStore.fetchPublishedNews({ search: search.value });
		};
		watch(search, (newVal) => {
			if (!newVal.length) onSearchInput(newVal);
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[-->`);
			_push(ssrRenderComponent(UiPageHero_default, {
				eyebrow: "Stay informed",
				title: "Latest News",
				crumbs: [{ label: "News" }]
			}, null, _parent));
			_push(`<section class="py-16"><div class="wrap"><div class="mb-8 flex justify-end">`);
			_push(ssrRenderComponent(UiSearch_default, {
				modelValue: unref(search),
				"onUpdate:modelValue": ($event) => isRef(search) ? search.value = $event : null,
				"min-length": 3,
				placeholder: "Search by title",
				class: "w-full md:w-96",
				onSearch: onSearchInput
			}, null, _parent));
			_push(`</div>`);
			if (unref(newsStore).loading || !unref(loaded)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (unref(newsStore).newsList.length === 0) _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-newspaper",
				message: "No news found."
			}, null, _parent));
			else {
				_push(`<div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"><!--[-->`);
				ssrRenderList(unref(newsStore).newsList, (item) => {
					_push(ssrRenderComponent(Item_default, {
						key: item.id,
						news: item
					}, null, _parent));
				});
				_push(`<!--]--></div>`);
			}
			_push(`</div></section><!--]-->`);
		};
	}
});
// app/pages/news/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/news/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var news_default = index_vue_vue_type_script_setup_true_lang_default;

export { news_default as default };
//# sourceMappingURL=news-CWtBiWLn.mjs.map
