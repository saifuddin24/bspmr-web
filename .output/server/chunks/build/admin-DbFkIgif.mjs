import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { u as usePanelUser } from './usePanelUser-Cqz0jRq-.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { N as NuxtLink } from '../virtual/entry.mjs';
import { v as defineComponent, w as withAsyncContext, x as ssrRenderAttrs, q as mergeProps, u as unref, _ as ssrInterpolate, y as withCtx, a7 as ssrRenderClass, j as createVNode, a3 as toDisplayString, X as useSSRContext } from '../_/vue.mjs';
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

// app/pages/admin/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const { data: user } = ([__temp, __restore] = withAsyncContext(() => usePanelUser()), __temp = await __temp, __restore(), __temp);
		const cards = [
			{
				label: "Manage Members",
				to: "/members",
				icon: "fa-users",
				hint: "Members, payments, attachments"
			},
			{
				label: "Manage Applications",
				to: "/applications",
				icon: "fa-file",
				hint: "Membership applications"
			},
			{
				label: "Manage Events",
				to: "/event-list",
				icon: "fa-copy",
				hint: "Events, registrations, abstracts"
			},
			{
				label: "Conferences",
				to: "/conference-admin",
				icon: "fa-users-class",
				hint: "Conference website content"
			},
			{
				label: "Manage Researches",
				to: "/researches",
				icon: "fa-newspaper",
				hint: "Submitted researches"
			},
			{
				label: "Report & Printing",
				to: "/print",
				icon: "fa-print",
				hint: "Lists and reports"
			},
			{
				label: "Settings",
				to: "/settings",
				icon: "fa-cog",
				hint: "Site content and configuration"
			}
		];
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-8" }, _attrs))}><section class="relative overflow-hidden rounded-3xl bg-ink-900 p-6 text-white md:p-10"><div class="absolute -right-20 -top-28 size-80 rounded-full bg-brand-500/30 blur-3xl"></div><div class="absolute inset-0 opacity-[0.08]" style="background-image:radial-gradient(#fff 1px, transparent 1px);background-size:22px 22px;"></div>`);
			if (unref(user)) _push(`<div class="relative"><p class="text-sm font-semibold text-ink-200"> Hello <span class="font-bold text-white">${ssrInterpolate(unref(user)?.name)}!</span></p><h1 class="mt-2 text-3xl font-extrabold leading-tight sm:text-4xl">Admin panel</h1></div>`);
			else _push(`<div class="relative h-16"></div>`);
			_push(`</section><section><div class="grid grid-cols-2 gap-4 md:grid-cols-3"><!--[-->`);
			ssrRenderList(cards, (c) => {
				_push(ssrRenderNuxtLink(NuxtLink, {
					key: c.to,
					to: c.to,
					class: "ui-card-hover group flex flex-col gap-4 p-5 md:p-6"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<span class="flex size-12 items-center justify-center rounded-xl bg-brand-50 text-xl text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white"${_scopeId}><i class="${ssrRenderClass(["far", c.icon])}"${_scopeId}></i></span><span class="min-w-0"${_scopeId}><span class="block text-base font-extrabold text-ink-900"${_scopeId}>${ssrInterpolate(c.label)}</span><span class="mt-0.5 hidden text-xs font-semibold text-ink-600 sm:block"${_scopeId}>${ssrInterpolate(c.hint)}</span></span>`);
						else return [createVNode("span", { class: "flex size-12 items-center justify-center rounded-xl bg-brand-50 text-xl text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white" }, [createVNode("i", { class: ["far", c.icon] }, null, 2)]), createVNode("span", { class: "min-w-0" }, [createVNode("span", { class: "block text-base font-extrabold text-ink-900" }, toDisplayString(c.label), 1), createVNode("span", { class: "mt-0.5 hidden text-xs font-semibold text-ink-600 sm:block" }, toDisplayString(c.hint), 1)])];
					}),
					_: 2
				}, _parent));
			});
			_push(`<!--]--></div></section></div>`);
		};
	}
});
// app/pages/admin/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var admin_default = index_vue_vue_type_script_setup_true_lang_default;

export { admin_default as default };
//# sourceMappingURL=admin-DbFkIgif.mjs.map
