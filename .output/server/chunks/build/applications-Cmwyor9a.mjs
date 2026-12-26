import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { u as useNuxtApp, d as useAsyncData, N as NuxtLink } from '../virtual/entry.mjs';
import { u as useApplicationsStore } from './application-COvMLM6f.mjs';
import { c as composables_exports } from './composables-DlwI-nmj.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { S as StatusBadge_default } from './StatusBadge-pVdSwi2X.mjs';
import { v as defineComponent, w as withAsyncContext, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, j as createVNode, a2 as createTextVNode, u as unref, _ as ssrInterpolate, X as useSSRContext } from '../_/vue.mjs';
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
import 'pinia';
import 'unhead/utils';
import 'axios';

// app/pages/my-activities/applications/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const { $swal } = useNuxtApp();
		const applicationsStore = useApplicationsStore();
		const { applications, loading } = (0, composables_exports.storeToRefs)(applicationsStore);
		[__temp, __restore] = withAsyncContext(async () => useAsyncData("my-applications", async () => {
			await applicationsStore.fetchMyApplications();
			return applications?.value;
		})), await __temp, __restore();
		const fmtDate = (d) => new Date(d).toLocaleDateString("en-GB");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "My Applications",
				crumbs: [
					{
						label: "Dashboard",
						to: "/dashboard"
					},
					{
						label: "My Activities",
						to: "/my-activities"
					},
					{ label: "Applications" }
				]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(BackButton_default, null, null, _parent, _scopeId));
						_push(ssrRenderNuxtLink(NuxtLink, {
							to: "/my-activities/applications/add",
							class: "ui-btn-primary"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`<i class="far fa-plus"${_scopeId}></i> Add New `);
								else return [createVNode("i", { class: "far fa-plus" }), createTextVNode(" Add New ")];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(BackButton_default), createVNode(NuxtLink, {
						to: "/my-activities/applications/add",
						class: "ui-btn-primary"
					}, {
						default: withCtx(() => [createVNode("i", { class: "far fa-plus" }), createTextVNode(" Add New ")]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			if (unref(loading)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (!unref(applications)?.length) _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-file",
				message: "No applications found"
			}, null, _parent));
			else {
				_push(`<!--[--><div class="ui-card hidden overflow-x-auto md:block"><table class="min-w-full text-left text-sm"><thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600"><tr><th class="px-4 py-3">#</th><th class="px-4 py-3">To</th><th class="px-4 py-3">Subject</th><th class="px-4 py-3">Description</th><th class="px-4 py-3">Status</th><th class="px-4 py-3">Created At</th><th class="px-4 py-3">Actions</th></tr></thead><tbody><!--[-->`);
				ssrRenderList(unref(applications), (app, index) => {
					_push(`<tr class="border-t border-ink-100 align-top hover:bg-ink-50"><td class="px-4 py-3 text-ink-600">${ssrInterpolate(index + 1)}</td><td class="px-4 py-3 text-ink-700">${ssrInterpolate(app?.ec_committee?.post)}</td><td class="px-4 py-3 font-semibold text-ink-900">${ssrInterpolate(app.subject)}</td><td class="max-w-xs px-4 py-3"><div class="line-clamp-2 break-words text-ink-600">${app.description.substr(0, 100) ?? ""}</div></td><td class="px-4 py-3">`);
					_push(ssrRenderComponent(StatusBadge_default, { status: app.status }, null, _parent));
					_push(`</td><td class="whitespace-nowrap px-4 py-3 text-ink-600">${ssrInterpolate(fmtDate(app.created_at))}</td><td class="px-4 py-3"><div class="flex gap-2">`);
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/my-activities/applications/${app.id}/show`,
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
						to: `/my-activities/applications/${app.id}/edit`,
						"aria-label": "Edit",
						class: "flex size-9 items-center justify-center rounded-full border border-ink-200 text-ink-700 transition-colors hover:border-brand-500 hover:text-brand-700"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-edit"${_scopeId}></i>`);
							else return [createVNode("i", { class: "far fa-edit" })];
						}),
						_: 2
					}, _parent));
					_push(`<button type="button" aria-label="Delete" class="flex size-9 items-center justify-center rounded-full border border-ink-200 text-brand-600 transition-colors hover:border-brand-500 hover:bg-brand-50"><i class="far fa-trash"></i></button></div></td></tr>`);
				});
				_push(`<!--]--></tbody></table></div><div class="space-y-3 md:hidden"><!--[-->`);
				ssrRenderList(unref(applications), (app) => {
					_push(`<div class="ui-card space-y-3 p-4"><div class="flex items-start justify-between gap-3"><div class="min-w-0"><h2 class="text-base font-bold text-ink-900">${ssrInterpolate(app.subject)}</h2><p class="mt-0.5 text-xs font-semibold text-ink-600">`);
					if (app?.ec_committee?.post) _push(`<!--[-->To: ${ssrInterpolate(app.ec_committee.post)} · <!--]-->`);
					else _push(`<!---->`);
					_push(`${ssrInterpolate(fmtDate(app.created_at))}</p></div>`);
					_push(ssrRenderComponent(StatusBadge_default, {
						status: app.status,
						class: "shrink-0"
					}, null, _parent));
					_push(`</div><div class="line-clamp-2 break-words text-sm text-ink-600">${app.description.substr(0, 100) ?? ""}</div><div class="flex gap-2 border-t border-ink-100 pt-3">`);
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/my-activities/applications/${app.id}/show`,
						class: "ui-btn-outline flex-1"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-eye"${_scopeId}></i> View`);
							else return [createVNode("i", { class: "far fa-eye" }), createTextVNode(" View")];
						}),
						_: 2
					}, _parent));
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/my-activities/applications/${app.id}/edit`,
						class: "ui-btn-outline flex-1"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-edit"${_scopeId}></i> Edit`);
							else return [createVNode("i", { class: "far fa-edit" }), createTextVNode(" Edit")];
						}),
						_: 2
					}, _parent));
					_push(`<button type="button" aria-label="Delete" class="ui-btn-outline text-brand-600"><i class="far fa-trash"></i></button></div></div>`);
				});
				_push(`<!--]--></div><!--]-->`);
			}
			_push(`</div>`);
		};
	}
});
// app/pages/my-activities/applications/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/my-activities/applications/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var applications_default = index_vue_vue_type_script_setup_true_lang_default;

export { applications_default as default };
//# sourceMappingURL=applications-Cmwyor9a.mjs.map
