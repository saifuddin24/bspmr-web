import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { u as useEcCommitteeStore } from './ec-committee-B0XTxBqr.mjs';
import { u as useNuxtApp, d as useAsyncData, N as NuxtLink } from '../virtual/entry.mjs';
import { c as composables_exports } from './composables-DlwI-nmj.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { v as defineComponent, w as withAsyncContext, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, j as createVNode, a2 as createTextVNode, u as unref, a7 as ssrRenderClass, _ as ssrInterpolate, $ as includeBooleanAttr, D as ref, X as useSSRContext } from '../_/vue.mjs';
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

// app/pages/settings/ec-committees/index.vue?vue&type=script&setup=true&lang.ts
var iconBtn = "flex size-9 items-center justify-center rounded-full border border-ink-200 text-ink-700 transition-colors hover:border-brand-500 hover:text-brand-700 disabled:opacity-30 disabled:hover:border-ink-200 disabled:hover:text-ink-700";
var delBtn = "flex size-9 items-center justify-center rounded-full border border-ink-200 text-red-600 transition-colors hover:border-red-500 hover:bg-red-50";
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const ecCommitteeStore = useEcCommitteeStore();
		const { $swal } = useNuxtApp();
		[__temp, __restore] = withAsyncContext(async () => useAsyncData("ecCommitteesList", async () => {
			await ecCommitteeStore.fetchAllCommittees();
			return ecCommitteeStore.committeeList;
		})), await __temp, __restore();
		const { committeeList, loading } = (0, composables_exports.storeToRefs)(ecCommitteeStore);
		const dragIndex = ref(null);
		const overIndex = ref(null);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "EC Committee List",
				subtitle: "Drag the handle (or use the arrows) to change the order; it is saved automatically.",
				crumbs: [
					{
						label: "Admin",
						to: "/admin"
					},
					{
						label: "Settings",
						to: "/settings"
					},
					{ label: "EC Committee" }
				]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(BackButton_default, null, null, _parent, _scopeId));
						_push(ssrRenderNuxtLink(NuxtLink, {
							to: "/settings/ec-committees/add",
							class: "ui-btn-primary"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`<i class="far fa-plus"${_scopeId}></i> Add EC Committee `);
								else return [createVNode("i", { class: "far fa-plus" }), createTextVNode(" Add EC Committee ")];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(BackButton_default), createVNode(NuxtLink, {
						to: "/settings/ec-committees/add",
						class: "ui-btn-primary"
					}, {
						default: withCtx(() => [createVNode("i", { class: "far fa-plus" }), createTextVNode(" Add EC Committee ")]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			if (unref(loading) && !unref(committeeList).length) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (!unref(committeeList).length) _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-users-class",
				message: "No EC Committee found"
			}, null, _parent));
			else {
				_push(`<!--[--><div class="ui-card hidden overflow-x-auto md:block"><table class="min-w-full text-left text-sm"><thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600"><tr><th class="w-12 px-4 py-3"></th><th class="px-4 py-3">#</th><th class="px-4 py-3">Post</th><th class="px-4 py-3">Members</th><th class="px-4 py-3 text-center">Actions</th></tr></thead><tbody><!--[-->`);
				ssrRenderList(unref(committeeList), (element, index) => {
					_push(`<tr class="${ssrRenderClass([
						"border-t border-ink-100 align-top transition-colors",
						unref(overIndex) === index && unref(dragIndex) !== index ? "bg-brand-50" : "hover:bg-ink-50",
						unref(dragIndex) === index ? "opacity-50" : ""
					])}"><td class="px-4 py-3"><span draggable="true" role="img" aria-label="Drag to reorder" class="flex size-9 cursor-grab items-center justify-center rounded-lg text-ink-400 hover:bg-ink-50 hover:text-ink-700 active:cursor-grabbing"><i class="far fa-grip-vertical"></i></span></td><td class="px-4 py-3 text-ink-600">${ssrInterpolate(index + 1)}</td><td class="px-4 py-3 font-semibold text-ink-900">${ssrInterpolate(element.post)}</td><td class="px-4 py-3"><ul class="list-inside list-disc space-y-0.5 text-ink-700"><!--[-->`);
					ssrRenderList(element.member_list, (m, i) => {
						_push(`<li>${ssrInterpolate(m.name)}</li>`);
					});
					_push(`<!--]--></ul></td><td class="px-4 py-3"><div class="flex items-center justify-center gap-2"><button type="button"${includeBooleanAttr(index === 0) ? " disabled" : ""} aria-label="Move up" class="${ssrRenderClass(iconBtn)}"><i class="far fa-arrow-up"></i></button><button type="button"${includeBooleanAttr(index === unref(committeeList).length - 1) ? " disabled" : ""} aria-label="Move down" class="${ssrRenderClass(iconBtn)}"><i class="far fa-arrow-down"></i></button>`);
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/settings/ec-committees/${element.id}/edit`,
						"aria-label": "Edit",
						class: iconBtn
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-edit"${_scopeId}></i>`);
							else return [createVNode("i", { class: "far fa-edit" })];
						}),
						_: 2
					}, _parent));
					_push(`<button type="button" aria-label="Delete" class="${ssrRenderClass(delBtn)}"><i class="far fa-trash"></i></button></div></td></tr>`);
				});
				_push(`<!--]--></tbody></table></div><div class="space-y-3 md:hidden"><!--[-->`);
				ssrRenderList(unref(committeeList), (element, index) => {
					_push(`<div class="ui-card space-y-3 p-4"><div class="flex items-start gap-3"><span class="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-50 text-sm font-bold text-brand-700">${ssrInterpolate(index + 1)}</span><h2 class="min-w-0 text-base font-bold text-ink-900">${ssrInterpolate(element.post)}</h2></div>`);
					if (element.member_list?.length) {
						_push(`<ul class="list-inside list-disc space-y-0.5 text-sm text-ink-700"><!--[-->`);
						ssrRenderList(element.member_list, (m, i) => {
							_push(`<li>${ssrInterpolate(m.name)}</li>`);
						});
						_push(`<!--]--></ul>`);
					} else _push(`<!---->`);
					_push(`<div class="flex items-center gap-2 border-t border-ink-100 pt-3"><button type="button"${includeBooleanAttr(index === 0) ? " disabled" : ""} aria-label="Move up" class="${ssrRenderClass(iconBtn)}"><i class="far fa-arrow-up"></i></button><button type="button"${includeBooleanAttr(index === unref(committeeList).length - 1) ? " disabled" : ""} aria-label="Move down" class="${ssrRenderClass(iconBtn)}"><i class="far fa-arrow-down"></i></button>`);
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/settings/ec-committees/${element.id}/edit`,
						class: "ui-btn-outline ml-auto"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-edit"${_scopeId}></i> Edit `);
							else return [createVNode("i", { class: "far fa-edit" }), createTextVNode(" Edit ")];
						}),
						_: 2
					}, _parent));
					_push(`<button type="button" aria-label="Delete" class="${ssrRenderClass(delBtn)}"><i class="far fa-trash"></i></button></div></div>`);
				});
				_push(`<!--]--></div><!--]-->`);
			}
			_push(`</div>`);
		};
	}
});
// app/pages/settings/ec-committees/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/settings/ec-committees/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var ec_committees_default = index_vue_vue_type_script_setup_true_lang_default;

export { ec_committees_default as default };
//# sourceMappingURL=ec-committees-D-7AQSZc.mjs.map
