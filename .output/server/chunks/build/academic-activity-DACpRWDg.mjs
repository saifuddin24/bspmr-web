import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { u as useAcademicActivitiesStore } from './academic-activities-DlwDL4iK.mjs';
import { d as useAsyncData, N as NuxtLink } from '../virtual/entry.mjs';
import { c as composables_exports } from './composables-DlwI-nmj.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { M as MediaCells_default } from './MediaCells-BkJt8AvX.mjs';
import { S as StatusBadge_default } from './StatusBadge-pVdSwi2X.mjs';
import { v as defineComponent, w as withAsyncContext, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, j as createVNode, a2 as createTextVNode, u as unref, _ as ssrInterpolate, X as useSSRContext } from '../_/vue.mjs';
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

// app/pages/my-activities/academic-activity/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const academicActivitiesStore = useAcademicActivitiesStore();
		const { data } = ([__temp, __restore] = withAsyncContext(async () => useAsyncData("academicActivitiesList", async () => {
			return await academicActivitiesStore.fetchMyAcademicActivities() ?? [];
		})), __temp = await __temp, __restore(), __temp);
		const { academicActivitiesList, loading } = (0, composables_exports.storeToRefs)(academicActivitiesStore);
		if (Array.isArray(data)) academicActivitiesStore.academicActivitiesList = data;
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Academic Activities",
				crumbs: [
					{
						label: "Dashboard",
						to: "/dashboard"
					},
					{
						label: "My Activities",
						to: "/my-activities"
					},
					{ label: "Academic Activity" }
				]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(BackButton_default, null, null, _parent, _scopeId));
						_push(ssrRenderNuxtLink(NuxtLink, {
							to: "/my-activities/academic-activity/add",
							class: "ui-btn-primary"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`<i class="far fa-plus"${_scopeId}></i> Add New `);
								else return [createVNode("i", { class: "far fa-plus" }), createTextVNode(" Add New ")];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(BackButton_default), createVNode(NuxtLink, {
						to: "/my-activities/academic-activity/add",
						class: "ui-btn-primary"
					}, {
						default: withCtx(() => [createVNode("i", { class: "far fa-plus" }), createTextVNode(" Add New ")]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			if (unref(loading)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (!unref(academicActivitiesList).length) _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-university",
				message: "No academic activity found"
			}, null, _parent));
			else {
				_push(`<!--[--><div class="ui-card hidden overflow-x-auto md:block"><table class="min-w-full text-left text-sm"><thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600"><tr><th class="px-4 py-3">#</th><th class="px-4 py-3">Title</th><th class="px-4 py-3">Category</th><th class="px-4 py-3">Images</th><th class="px-4 py-3">Videos</th><th class="px-4 py-3">Status</th><th class="px-4 py-3 text-center">Actions</th></tr></thead><tbody><!--[-->`);
				ssrRenderList(unref(academicActivitiesList), (item, index) => {
					_push(`<tr class="border-t border-ink-100 align-middle hover:bg-ink-50"><td class="px-4 py-3 text-ink-600">${ssrInterpolate(index + 1)}</td><td class="max-w-xs px-4 py-3"><span class="line-clamp-1 font-semibold text-ink-900">${ssrInterpolate(item.title)}</span></td><td class="px-4 py-3 text-ink-700">${ssrInterpolate(item.category)}</td><td class="px-4 py-3">`);
					_push(ssrRenderComponent(MediaCells_default, {
						item,
						part: "images"
					}, null, _parent));
					_push(`</td><td class="px-4 py-3">`);
					_push(ssrRenderComponent(MediaCells_default, {
						item,
						part: "videos"
					}, null, _parent));
					_push(`</td><td class="px-4 py-3">`);
					_push(ssrRenderComponent(StatusBadge_default, { status: item.status }, null, _parent));
					_push(`</td><td class="px-4 py-3"><div class="flex justify-center gap-2">`);
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/academic-activities/${item.id}`,
						"aria-label": "View",
						class: "flex size-9 items-center justify-center rounded-full border border-ink-200 text-ink-700 transition-colors hover:border-brand-500 hover:text-brand-700"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-eye"${_scopeId}></i>`);
							else return [createVNode("i", { class: "far fa-eye" })];
						}),
						_: 2
					}, _parent));
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/my-activities/academic-activity/${item.id}/edit`,
						"aria-label": "Edit",
						class: "flex size-9 items-center justify-center rounded-full border border-ink-200 text-ink-700 transition-colors hover:border-brand-500 hover:text-brand-700"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-edit"${_scopeId}></i>`);
							else return [createVNode("i", { class: "far fa-edit" })];
						}),
						_: 2
					}, _parent));
					_push(`</div></td></tr>`);
				});
				_push(`<!--]--></tbody></table></div><div class="space-y-3 md:hidden"><!--[-->`);
				ssrRenderList(unref(academicActivitiesList), (item) => {
					_push(`<div class="ui-card space-y-3 p-4"><div class="flex items-start justify-between gap-3"><div class="min-w-0"><h2 class="text-base font-bold text-ink-900">${ssrInterpolate(item.title)}</h2>`);
					if (item.category) _push(`<p class="mt-0.5 text-xs font-semibold text-ink-600">${ssrInterpolate(item.category)}</p>`);
					else _push(`<!---->`);
					_push(`</div>`);
					_push(ssrRenderComponent(StatusBadge_default, {
						status: item.status,
						class: "shrink-0"
					}, null, _parent));
					_push(`</div>`);
					if (item.images?.length) {
						_push(`<div class="text-sm">`);
						_push(ssrRenderComponent(MediaCells_default, {
							item,
							part: "images"
						}, null, _parent));
						_push(`</div>`);
					} else _push(`<!---->`);
					if (item.videos?.length) {
						_push(`<div class="text-sm">`);
						_push(ssrRenderComponent(MediaCells_default, {
							item,
							part: "videos"
						}, null, _parent));
						_push(`</div>`);
					} else _push(`<!---->`);
					_push(`<div class="flex gap-2 border-t border-ink-100 pt-3">`);
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/academic-activities/${item.id}`,
						class: "ui-btn-outline flex-1"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-eye"${_scopeId}></i> View`);
							else return [createVNode("i", { class: "far fa-eye" }), createTextVNode(" View")];
						}),
						_: 2
					}, _parent));
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/my-activities/academic-activity/${item.id}/edit`,
						class: "ui-btn-outline flex-1"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-edit"${_scopeId}></i> Edit`);
							else return [createVNode("i", { class: "far fa-edit" }), createTextVNode(" Edit")];
						}),
						_: 2
					}, _parent));
					_push(`</div></div>`);
				});
				_push(`<!--]--></div><!--]-->`);
			}
			_push(`</div>`);
		};
	}
});
// app/pages/my-activities/academic-activity/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/my-activities/academic-activity/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var academic_activity_default = index_vue_vue_type_script_setup_true_lang_default;

export { academic_activity_default as default };
//# sourceMappingURL=academic-activity-DACpRWDg.mjs.map
