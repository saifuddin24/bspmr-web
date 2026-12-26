import { u as useResearchStore } from './research-F2Zb8r2q.mjs';
import { b as useRoute, a as useRouter, d as useAsyncData, N as NuxtLink } from '../virtual/entry.mjs';
import { c as composables_exports } from './composables-DlwI-nmj.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { U as UiPageHero_default } from './UiPageHero-B6vsO87w.mjs';
import { U as UiSearch_default } from './UiSearch-cdkTcJCZ.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { v as defineComponent, D as ref, w as withAsyncContext, I as watch, g as ssrRenderComponent, O as isRef, u as unref, y as withCtx, Z as ssrRenderAttr, _ as ssrInterpolate, j as createVNode, aa as openBlock, ab as createBlock, a3 as toDisplayString, a2 as createTextVNode, q as mergeProps, E as computed, X as useSSRContext } from '../_/vue.mjs';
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

// app/components/research/Item.vue?vue&type=script&setup=true&lang.ts
var Item_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Item",
	__ssrInlineRender: true,
	props: { research: {} },
	setup(__props) {
		const props = __props;
		const initial = computed(() => (props.research.member?.user?.name || "?").trim().charAt(0).toUpperCase());
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderNuxtLink(NuxtLink, mergeProps({
				to: `/researches/${__props.research.id}/public-show`,
				class: "group flex h-full flex-col rounded-2xl border border-ink-100 bg-white p-6 transition-all hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-ink-900/5"
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="flex items-center gap-3"${_scopeId}>`);
						if (__props.research.member?.user?.photo) _push(`<img${ssrRenderAttr("src", __props.research.member.user.photo)} alt="" class="size-11 shrink-0 rounded-full border border-ink-100 object-cover"${_scopeId}>`);
						else _push(`<span class="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-50 font-bold text-brand-700"${_scopeId}>${ssrInterpolate(unref(initial))}</span>`);
						_push(`<div class="min-w-0"${_scopeId}><h4 class="truncate text-sm font-bold text-ink-950"${_scopeId}>${ssrInterpolate(__props.research.member?.user?.name || "Unknown Author")}</h4><p class="truncate text-xs text-ink-500"${_scopeId}>${ssrInterpolate(__props.research.member?.user?.designation || "Unknown Designation")}</p></div></div><h3 class="mt-5 line-clamp-2 text-lg font-bold leading-snug text-ink-950 transition-colors group-hover:text-brand-700"${_scopeId}>${ssrInterpolate(__props.research.title)}</h3><p class="mt-2 line-clamp-3 grow text-sm leading-relaxed text-ink-600"${_scopeId}>${ssrInterpolate(__props.research.description)}</p><span class="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700"${_scopeId}> View details <i class="far fa-arrow-right text-xs transition-transform group-hover:translate-x-1"${_scopeId}></i></span>`);
					} else return [
						createVNode("div", { class: "flex items-center gap-3" }, [__props.research.member?.user?.photo ? (openBlock(), createBlock("img", {
							key: 0,
							src: __props.research.member.user.photo,
							alt: "",
							class: "size-11 shrink-0 rounded-full border border-ink-100 object-cover"
						}, null, 8, ["src"])) : (openBlock(), createBlock("span", {
							key: 1,
							class: "flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-50 font-bold text-brand-700"
						}, toDisplayString(unref(initial)), 1)), createVNode("div", { class: "min-w-0" }, [createVNode("h4", { class: "truncate text-sm font-bold text-ink-950" }, toDisplayString(__props.research.member?.user?.name || "Unknown Author"), 1), createVNode("p", { class: "truncate text-xs text-ink-500" }, toDisplayString(__props.research.member?.user?.designation || "Unknown Designation"), 1)])]),
						createVNode("h3", { class: "mt-5 line-clamp-2 text-lg font-bold leading-snug text-ink-950 transition-colors group-hover:text-brand-700" }, toDisplayString(__props.research.title), 1),
						createVNode("p", { class: "mt-2 line-clamp-3 grow text-sm leading-relaxed text-ink-600" }, toDisplayString(__props.research.description), 1),
						createVNode("span", { class: "mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700" }, [createTextVNode(" View details "), createVNode("i", { class: "far fa-arrow-right text-xs transition-transform group-hover:translate-x-1" })])
					];
				}),
				_: 1
			}, _parent));
		};
	}
});
// app/components/research/Item.vue
var _sfc_setup$1 = Item_vue_vue_type_script_setup_true_lang_default.setup;
Item_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/research/Item.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var Item_default = Object.assign(Item_vue_vue_type_script_setup_true_lang_default, { __name: "ResearchItem" });
// app/pages/researches/published.vue?vue&type=script&setup=true&lang.ts
var published_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "published",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const researchStore = useResearchStore();
		const route = useRoute();
		const router = useRouter();
		const search = ref(route.query.search?.toString() || "");
		const tag = ref(route.query.tag?.toString() || "");
		const { data } = ([__temp, __restore] = withAsyncContext(async () => useAsyncData("published-researches", async () => {
			return await researchStore.fetchPublishedResearches(null, {
				search: search.value,
				tag: tag.value
			}) ?? [];
		})), __temp = await __temp, __restore(), __temp);
		const { researches, loading, error } = (0, composables_exports.storeToRefs)(researchStore);
		if (Array.isArray(data)) researchStore.researches = data;
		const onSearchInput = async (val) => {
			const query = {
				...route.query,
				search: val || void 0
			};
			router.replace({
				path: route.path,
				query
			});
			await researchStore.fetchPublishedResearches(null, { search: search.value });
		};
		watch(search, (newVal) => {
			if (!newVal.length) onSearchInput(newVal);
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[-->`);
			_push(ssrRenderComponent(UiPageHero_default, {
				eyebrow: "Knowledge",
				title: "Published Researches",
				subtitle: "Explore our collection of verified and published researches.",
				crumbs: [{ label: "Researches" }]
			}, null, _parent));
			_push(`<section class="py-16"><div class="wrap"><div class="mb-8 flex items-center justify-end">`);
			_push(ssrRenderComponent(UiSearch_default, {
				modelValue: unref(search),
				"onUpdate:modelValue": ($event) => isRef(search) ? search.value = $event : null,
				"min-length": 3,
				placeholder: "Search by title, tags",
				class: "w-full md:w-96",
				onSearch: onSearchInput
			}, null, _parent));
			_push(`</div>`);
			if (unref(loading)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (unref(researches).length > 0) {
				_push(`<div class="grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3"><!--[-->`);
				ssrRenderList(unref(researches), (research) => {
					_push(ssrRenderComponent(Item_default, {
						key: research.id,
						research
					}, null, _parent));
				});
				_push(`<!--]--></div>`);
			} else _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-flask",
				message: "No research found. There are currently no published researches available."
			}, null, _parent));
			_push(`</div></section><!--]-->`);
		};
	}
});
// app/pages/researches/published.vue
var _sfc_setup = published_vue_vue_type_script_setup_true_lang_default.setup;
published_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/researches/published.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var published_default = published_vue_vue_type_script_setup_true_lang_default;

export { published_default as default };
//# sourceMappingURL=published-CNsn23jg.mjs.map
