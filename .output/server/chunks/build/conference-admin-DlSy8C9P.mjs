import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { u as useConferenceAdmin } from './useConferenceAdmin-CX2IG5gg.mjs';
import { u as useNuxtApp, N as NuxtLink } from '../virtual/entry.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, j as createVNode, a2 as createTextVNode, u as unref, _ as ssrInterpolate, a7 as ssrRenderClass, D as ref, X as useSSRContext } from '../_/vue.mjs';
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

// app/pages/conference-admin/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	setup(__props) {
		const { formatDateTime } = useConferenceAdmin();
		const { $swal } = useNuxtApp();
		const conferences = ref([]);
		const loading = ref(true);
		const status = (c) => {
			if (!c.is_published) return {
				label: "Draft",
				cls: "bg-ink-100 text-ink-700"
			};
			if (new Date(c.ends_at.replace(" ", "T")) < /* @__PURE__ */ new Date()) return {
				label: "Completed",
				cls: "bg-amber-50 text-amber-700"
			};
			return {
				label: "Live",
				cls: "bg-green-50 text-green-700"
			};
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Conferences",
				subtitle: "Manage conference.bspmr.org",
				crumbs: [{
					label: "Admin",
					to: "/admin"
				}, { label: "Conferences" }]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderNuxtLink(NuxtLink, {
						to: "/conference-admin/new",
						class: "ui-btn-primary"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-plus"${_scopeId}></i> New conference`);
							else return [createVNode("i", { class: "far fa-plus" }), createTextVNode(" New conference")];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(NuxtLink, {
						to: "/conference-admin/new",
						class: "ui-btn-primary"
					}, {
						default: withCtx(() => [createVNode("i", { class: "far fa-plus" }), createTextVNode(" New conference")]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			if (unref(loading)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (!unref(conferences).length) _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-users-class",
				message: "No conference yet. Create the first one."
			}, null, _parent));
			else {
				_push(`<!--[--><div class="ui-card hidden overflow-x-auto md:block"><table class="min-w-full text-sm"><thead class="bg-ink-50 text-left text-xs font-bold uppercase tracking-wide text-ink-600"><tr><th class="px-4 py-3">Conference</th><th class="px-4 py-3">Dates</th><th class="px-4 py-3 text-center">Paid / Total</th><th class="px-4 py-3">Status</th><th class="px-4 py-3"></th></tr></thead><tbody><!--[-->`);
				ssrRenderList(unref(conferences), (c) => {
					_push(`<tr class="border-t border-ink-100 hover:bg-ink-50"><td class="px-4 py-3"><p class="font-bold text-ink-900">${ssrInterpolate(c.short_name)}</p><p class="text-xs text-ink-600">${ssrInterpolate(c.title)}</p></td><td class="whitespace-nowrap px-4 py-3 text-ink-700">${ssrInterpolate(unref(formatDateTime)(c.starts_at))}</td><td class="px-4 py-3 text-center font-semibold text-ink-900">${ssrInterpolate(c.paid_registrations_count)} / ${ssrInterpolate(c.registrations_count)}</td><td class="px-4 py-3"><span class="${ssrRenderClass([status(c).cls, "rounded-full px-2.5 py-1 text-xs font-bold"])}">${ssrInterpolate(status(c).label)}</span></td><td class="px-4 py-3 text-right">`);
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/conference-admin/${c.id}`,
						class: "ui-btn-outline !px-4 !py-1.5"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`Manage`);
							else return [createTextVNode("Manage")];
						}),
						_: 2
					}, _parent));
					_push(`</td></tr>`);
				});
				_push(`<!--]--></tbody></table></div><div class="space-y-3 md:hidden"><!--[-->`);
				ssrRenderList(unref(conferences), (c) => {
					_push(`<div class="ui-card space-y-3 p-4"><div class="flex items-start justify-between gap-3"><div class="min-w-0"><p class="font-bold text-ink-900">${ssrInterpolate(c.short_name)}</p><p class="text-xs text-ink-600">${ssrInterpolate(c.title)}</p></div><span class="${ssrRenderClass([status(c).cls, "shrink-0 rounded-full px-2.5 py-1 text-xs font-bold"])}">${ssrInterpolate(status(c).label)}</span></div><div class="flex flex-wrap items-center justify-between gap-2 text-sm text-ink-700"><span>${ssrInterpolate(unref(formatDateTime)(c.starts_at))}</span><span class="font-semibold text-ink-900">Paid ${ssrInterpolate(c.paid_registrations_count)} / ${ssrInterpolate(c.registrations_count)}</span></div>`);
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/conference-admin/${c.id}`,
						class: "ui-btn-outline w-full !py-2"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`Manage`);
							else return [createTextVNode("Manage")];
						}),
						_: 2
					}, _parent));
					_push(`</div>`);
				});
				_push(`<!--]--></div><!--]-->`);
			}
			_push(`</div>`);
		};
	}
});
// app/pages/conference-admin/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/conference-admin/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var conference_admin_default = index_vue_vue_type_script_setup_true_lang_default;

export { conference_admin_default as default };
//# sourceMappingURL=conference-admin-DlSy8C9P.mjs.map
