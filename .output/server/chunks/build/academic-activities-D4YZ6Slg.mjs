import { U as UiPageHero_default } from './UiPageHero-B6vsO87w.mjs';
import { u as useAcademicActivitiesStore } from './academic-activities-DlwDL4iK.mjs';
import { b as useRoute, a as useRouter, N as NuxtLink } from '../virtual/entry.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { U as UiSearch_default } from './UiSearch-cdkTcJCZ.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { v as defineComponent, g as ssrRenderComponent, D as ref, I as watch, x as ssrRenderAttrs, u as unref, O as isRef, $ as includeBooleanAttr, a0 as ssrLooseContain, a1 as ssrLooseEqual, Z as ssrRenderAttr, _ as ssrInterpolate, y as withCtx, j as createVNode, aa as openBlock, ab as createBlock, a3 as toDisplayString, a2 as createTextVNode, q as mergeProps, X as useSSRContext } from '../_/vue.mjs';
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

// app/components/academic/ActivityCard.vue?vue&type=script&setup=true&lang.ts
var ActivityCard_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "ActivityCard",
	__ssrInlineRender: true,
	props: { academicActivity: {} },
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderNuxtLink(NuxtLink, mergeProps({
				to: `/academic-activities/${__props.academicActivity.id}`,
				class: "group ui-card-hover flex h-full flex-col overflow-hidden"
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="aspect-[16/10] overflow-hidden bg-ink-50"${_scopeId}>`);
						if (__props.academicActivity.images?.length) _push(`<img${ssrRenderAttr("src", __props.academicActivity.images[0])} alt="Academic activity image" class="size-full object-cover transition-transform duration-500 group-hover:scale-105"${_scopeId}>`);
						else _push(`<div class="flex size-full items-center justify-center text-3xl text-ink-300"${_scopeId}><i class="far fa-graduation-cap"${_scopeId}></i></div>`);
						_push(`</div><div class="flex flex-1 flex-col justify-between gap-3 p-5"${_scopeId}><h2 class="line-clamp-2 text-base font-bold leading-snug text-ink-950 transition-colors group-hover:text-brand-700"${_scopeId}>${ssrInterpolate(__props.academicActivity.title)}</h2><span class="inline-flex items-center gap-2 text-sm font-bold text-brand-700"${_scopeId}> Read more <i class="far fa-arrow-right text-xs transition-transform group-hover:translate-x-1"${_scopeId}></i></span></div>`);
					} else return [createVNode("div", { class: "aspect-[16/10] overflow-hidden bg-ink-50" }, [__props.academicActivity.images?.length ? (openBlock(), createBlock("img", {
						key: 0,
						src: __props.academicActivity.images[0],
						alt: "Academic activity image",
						class: "size-full object-cover transition-transform duration-500 group-hover:scale-105"
					}, null, 8, ["src"])) : (openBlock(), createBlock("div", {
						key: 1,
						class: "flex size-full items-center justify-center text-3xl text-ink-300"
					}, [createVNode("i", { class: "far fa-graduation-cap" })]))]), createVNode("div", { class: "flex flex-1 flex-col justify-between gap-3 p-5" }, [createVNode("h2", { class: "line-clamp-2 text-base font-bold leading-snug text-ink-950 transition-colors group-hover:text-brand-700" }, toDisplayString(__props.academicActivity.title), 1), createVNode("span", { class: "inline-flex items-center gap-2 text-sm font-bold text-brand-700" }, [createTextVNode(" Read more "), createVNode("i", { class: "far fa-arrow-right text-xs transition-transform group-hover:translate-x-1" })])])];
				}),
				_: 1
			}, _parent));
		};
	}
});
// app/components/academic/ActivityCard.vue
var _sfc_setup$2 = ActivityCard_vue_vue_type_script_setup_true_lang_default.setup;
ActivityCard_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/academic/ActivityCard.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var ActivityCard_default = Object.assign(ActivityCard_vue_vue_type_script_setup_true_lang_default, { __name: "AcademicActivityCard" });
// app/components/academic/ActivityList.vue?vue&type=script&setup=true&lang.ts
var ActivityList_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "ActivityList",
	__ssrInlineRender: true,
	setup(__props) {
		const academicActivitiesStore = useAcademicActivitiesStore();
		const route = useRoute();
		const router = useRouter();
		const search = ref(route.query.search || "");
		const selectedCategory = ref(route.query.category || "");
		const buildQuery = () => {
			const q = { ...route.query };
			if (search.value && search.value.trim()) q.search = search.value.trim();
			else delete q.search;
			if (selectedCategory.value) q.category = selectedCategory.value;
			else delete q.category;
			return q;
		};
		const onSearchInput = async (val) => {
			search.value = val || "";
			const query = buildQuery();
			await router.replace({
				path: route.path,
				query
			});
			await academicActivitiesStore.fetchPublishedAcademicActivities({ params: query });
		};
		watch(search, (newVal) => {
			if (!newVal.length) onSearchInput(newVal);
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(_attrs)}>`);
			if (unref(academicActivitiesStore).activityCategories?.length > 0) {
				_push(`<div class="ui-card mb-8 grid gap-3 p-4 md:grid-cols-[1fr_16rem]">`);
				_push(ssrRenderComponent(UiSearch_default, {
					modelValue: unref(search),
					"onUpdate:modelValue": ($event) => isRef(search) ? search.value = $event : null,
					"min-length": 3,
					placeholder: "Search by title",
					onSearch: onSearchInput
				}, null, _parent));
				_push(`<select aria-label="Category" class="ui-input !rounded-full"><option value=""${includeBooleanAttr(Array.isArray(unref(selectedCategory)) ? ssrLooseContain(unref(selectedCategory), "") : ssrLooseEqual(unref(selectedCategory), "")) ? " selected" : ""}>All Category</option><!--[-->`);
				ssrRenderList(unref(academicActivitiesStore).activityCategories, (category) => {
					_push(`<option${ssrRenderAttr("value", category)}${includeBooleanAttr(Array.isArray(unref(selectedCategory)) ? ssrLooseContain(unref(selectedCategory), category) : ssrLooseEqual(unref(selectedCategory), category)) ? " selected" : ""}>${ssrInterpolate(category)}</option>`);
				});
				_push(`<!--]--></select></div>`);
			} else _push(`<!---->`);
			if (unref(academicActivitiesStore).loading) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (unref(academicActivitiesStore).academicActivitiesList?.length === 0) _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-graduation-cap",
				message: "No academic activities found."
			}, null, _parent));
			else {
				_push(`<div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"><!--[-->`);
				ssrRenderList(unref(academicActivitiesStore).academicActivitiesList, (item) => {
					_push(ssrRenderComponent(ActivityCard_default, {
						key: item.id,
						"academic-activity": item
					}, null, _parent));
				});
				_push(`<!--]--></div>`);
			}
			_push(`</div>`);
		};
	}
});
// app/components/academic/ActivityList.vue
var _sfc_setup$1 = ActivityList_vue_vue_type_script_setup_true_lang_default.setup;
ActivityList_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/academic/ActivityList.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var ActivityList_default = Object.assign(ActivityList_vue_vue_type_script_setup_true_lang_default, { __name: "AcademicActivityList" });
// app/pages/academic-activities/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[-->`);
			_push(ssrRenderComponent(UiPageHero_default, {
				eyebrow: "Learn",
				title: "Latest Academic Activities",
				crumbs: [{ label: "Academic Activities" }]
			}, null, _parent));
			_push(`<section class="py-16"><div class="wrap">`);
			_push(ssrRenderComponent(ActivityList_default, null, null, _parent));
			_push(`</div></section><!--]-->`);
		};
	}
});
// app/pages/academic-activities/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/academic-activities/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var academic_activities_default = index_vue_vue_type_script_setup_true_lang_default;

export { academic_activities_default as default };
//# sourceMappingURL=academic-activities-D4YZ6Slg.mjs.map
