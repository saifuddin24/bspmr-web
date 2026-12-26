import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { u as useNuxtApp, c as useAuthStore, d as useAsyncData, b as useRoute, N as NuxtLink } from '../virtual/entry.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { S as StatusBadge_default } from './StatusBadge-Bhh80MFP.mjs';
import { v as defineComponent, w as withAsyncContext, D as ref, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, j as createVNode, a2 as createTextVNode, u as unref, _ as ssrInterpolate, $ as includeBooleanAttr, a7 as ssrRenderClass, X as useSSRContext } from '../_/vue.mjs';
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

// app/pages/settings/journals/index.vue?vue&type=script&setup=true&lang.ts
var linkBtn = "inline-flex items-center gap-1.5 rounded-full border border-ink-200 px-3 py-1.5 text-xs font-bold text-ink-700 transition-colors hover:border-brand-500 hover:text-brand-700";
var delBtn = "inline-flex items-center gap-1.5 rounded-full border border-red-200 px-3 py-1.5 text-xs font-bold text-red-600 transition-colors hover:bg-red-50 disabled:opacity-50";
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const { $apiClient } = useNuxtApp();
		const auth = useAuthStore();
		const { data: issues, status, error, refresh } = ([__temp, __restore] = withAsyncContext(async () => useAsyncData("admin-journals", async () => (await $apiClient.get("/admin/journals")).data)), __temp = await __temp, __restore(), __temp);
		const deleting = ref(null);
		const actionError = ref("");
		const success = ref(useRoute().query.saved === "1" ? "Journal issue saved successfully." : "");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Journal Issues",
				subtitle: "Pin a published issue to display it as Current Issue. When no issue is pinned, the Current Issue section is hidden.",
				crumbs: [
					{
						label: "Admin",
						to: "/admin"
					},
					{
						label: "Settings",
						to: "/settings"
					},
					{ label: "Journal Issues" }
				]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(BackButton_default, null, null, _parent, _scopeId));
						_push(ssrRenderNuxtLink(NuxtLink, {
							to: "/settings/journals/add",
							class: "ui-btn-primary"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`<i class="far fa-plus"${_scopeId}></i> Add Issue`);
								else return [createVNode("i", { class: "far fa-plus" }), createTextVNode(" Add Issue")];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(BackButton_default), createVNode(NuxtLink, {
						to: "/settings/journals/add",
						class: "ui-btn-primary"
					}, {
						default: withCtx(() => [createVNode("i", { class: "far fa-plus" }), createTextVNode(" Add Issue")]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			if (unref(success)) _push(`<p role="status" class="rounded-xl bg-green-50 px-4 py-3 text-sm font-semibold text-green-700">${ssrInterpolate(unref(success))}</p>`);
			else _push(`<!---->`);
			if (unref(actionError)) _push(`<p role="alert" class="rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">${ssrInterpolate(unref(actionError))}</p>`);
			else _push(`<!---->`);
			if (unref(status) === "pending") _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (unref(error)) _push(ssrRenderComponent(UiEmpty_default, {
				tone: "error",
				icon: "fa-exclamation-triangle",
				message: "Unable to load issues."
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<button type="button" class="ui-btn-outline"${_scopeId}>Retry</button>`);
					else return [createVNode("button", {
						type: "button",
						class: "ui-btn-outline",
						onClick: ($event) => unref(refresh)()
					}, "Retry", 8, ["onClick"])];
				}),
				_: 1
			}, _parent));
			else if (!unref(issues)?.length) _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-book-open",
				message: "No journal issues yet."
			}, null, _parent));
			else {
				_push(`<!--[--><div class="ui-card hidden overflow-x-auto md:block"><table class="min-w-full text-left text-sm"><thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600"><tr><th class="px-4 py-3">Issue</th><th class="px-4 py-3">Period</th><th class="px-4 py-3">Status</th><th class="px-4 py-3">Articles</th><th class="px-4 py-3">Actions</th></tr></thead><tbody><!--[-->`);
				ssrRenderList(unref(issues), (issue) => {
					_push(`<tr class="border-t border-ink-100 hover:bg-ink-50"><td class="px-4 py-3 font-semibold text-ink-900">${ssrInterpolate(issue.title)} `);
					if (issue.is_current) _push(`<span class="ml-1 rounded-full bg-brand-50 px-2 py-0.5 text-xs font-bold text-brand-700"><i class="far fa-thumbtack"></i> Pinned </span>`);
					else _push(`<!---->`);
					_push(`</td><td class="px-4 py-3 text-ink-700">${ssrInterpolate(issue.period)} ${ssrInterpolate(issue.year)}</td><td class="px-4 py-3">`);
					_push(ssrRenderComponent(StatusBadge_default, { status: issue.status }, null, _parent));
					_push(`</td><td class="px-4 py-3 text-ink-700">${ssrInterpolate(issue.articles_count)}</td><td class="px-4 py-3"><div class="flex flex-wrap gap-2">`);
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/settings/journals/${issue.id}`,
						class: linkBtn
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-edit"${_scopeId}></i> Edit`);
							else return [createVNode("i", { class: "far fa-edit" }), createTextVNode(" Edit")];
						}),
						_: 2
					}, _parent));
					if (issue.status === "Published") _push(ssrRenderNuxtLink(NuxtLink, {
						to: `/journal/${issue.slug}`,
						class: linkBtn
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-eye"${_scopeId}></i> View `);
							else return [createVNode("i", { class: "far fa-eye" }), createTextVNode(" View ")];
						}),
						_: 2
					}, _parent));
					else _push(`<!---->`);
					if (unref(auth).user?.role === "Super Admin") _push(`<button type="button"${includeBooleanAttr(unref(deleting) !== null) ? " disabled" : ""} class="${ssrRenderClass(delBtn)}"><i class="far fa-trash"></i> ${ssrInterpolate(unref(deleting) === issue.id ? "Deleting…" : "Delete")}</button>`);
					else _push(`<!---->`);
					_push(`</div></td></tr>`);
				});
				_push(`<!--]--></tbody></table></div><div class="space-y-3 md:hidden"><!--[-->`);
				ssrRenderList(unref(issues), (issue) => {
					_push(`<div class="ui-card space-y-3 p-4"><div class="flex items-start justify-between gap-3"><div class="min-w-0"><h2 class="text-base font-bold text-ink-900">${ssrInterpolate(issue.title)}</h2><p class="mt-0.5 text-xs font-semibold text-ink-600">${ssrInterpolate(issue.period)} ${ssrInterpolate(issue.year)} · ${ssrInterpolate(issue.articles_count)} articles </p>`);
					if (issue.is_current) _push(`<p class="mt-1 text-xs font-bold text-brand-700"><i class="far fa-thumbtack"></i> Pinned</p>`);
					else _push(`<!---->`);
					_push(`</div>`);
					_push(ssrRenderComponent(StatusBadge_default, {
						status: issue.status,
						class: "shrink-0"
					}, null, _parent));
					_push(`</div><div class="flex flex-wrap gap-2 border-t border-ink-100 pt-3">`);
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/settings/journals/${issue.id}`,
						class: linkBtn
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-edit"${_scopeId}></i> Edit`);
							else return [createVNode("i", { class: "far fa-edit" }), createTextVNode(" Edit")];
						}),
						_: 2
					}, _parent));
					if (issue.status === "Published") _push(ssrRenderNuxtLink(NuxtLink, {
						to: `/journal/${issue.slug}`,
						class: linkBtn
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-eye"${_scopeId}></i> View `);
							else return [createVNode("i", { class: "far fa-eye" }), createTextVNode(" View ")];
						}),
						_: 2
					}, _parent));
					else _push(`<!---->`);
					if (unref(auth).user?.role === "Super Admin") _push(`<button type="button"${includeBooleanAttr(unref(deleting) !== null) ? " disabled" : ""} class="${ssrRenderClass(delBtn)}"><i class="far fa-trash"></i> ${ssrInterpolate(unref(deleting) === issue.id ? "Deleting…" : "Delete")}</button>`);
					else _push(`<!---->`);
					_push(`</div></div>`);
				});
				_push(`<!--]--></div><!--]-->`);
			}
			_push(`</div>`);
		};
	}
});
// app/pages/settings/journals/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/settings/journals/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var journals_default = index_vue_vue_type_script_setup_true_lang_default;

export { journals_default as default };
//# sourceMappingURL=journals-BHRwCJu2.mjs.map
