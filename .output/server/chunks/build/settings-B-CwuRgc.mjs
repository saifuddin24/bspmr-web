import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { N as NuxtLink } from '../virtual/entry.mjs';
import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, a7 as ssrRenderClass, _ as ssrInterpolate, j as createVNode, a3 as toDisplayString, X as useSSRContext } from '../_/vue.mjs';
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

// app/pages/settings/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	setup(__props) {
		const cards = [
			{
				label: "User List",
				to: "/settings/user-list",
				icon: "fa-users",
				hint: "Registered users"
			},
			{
				label: "Photo Gallery",
				to: "/settings/gallery",
				icon: "fa-image",
				hint: "Homepage photos"
			},
			{
				label: "Institutes",
				to: "/settings/institutes",
				icon: "fa-hospital",
				hint: "Hospitals and institutes"
			},
			{
				label: "Notices",
				to: "/settings/notices",
				icon: "fa-file",
				hint: "Public notices"
			},
			{
				label: "News",
				to: "/settings/news",
				icon: "fa-newspaper",
				hint: "News posts"
			},
			{
				label: "Academic Activity",
				to: "/settings/academic-activity",
				icon: "fa-university",
				hint: "Academic activities"
			},
			{
				label: "Videos",
				to: "/settings/videos",
				icon: "fa-video",
				hint: "Video links"
			},
			{
				label: "EC Comittee",
				to: "/settings/ec-committees",
				icon: "fa-users-class",
				hint: "Posts and members, ordering"
			},
			{
				label: "Publications",
				to: "/settings/publications",
				icon: "fa-books",
				hint: "Publications and orders"
			},
			{
				label: "Membership Fees",
				to: "/settings/membership-fees",
				icon: "fa-money-bill-wave",
				hint: "Fees and fee history"
			},
			{
				label: "Journal Issues",
				to: "/settings/journals",
				icon: "fa-book-open",
				hint: "Issues and articles"
			},
			{
				label: "Site Content",
				to: "/settings/site-content",
				icon: "fa-file-alt",
				hint: "Pages and site texts"
			}
		];
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Settings",
				subtitle: "Site content and configuration",
				crumbs: [{
					label: "Admin",
					to: "/admin"
				}, { label: "Settings" }]
			}, null, _parent));
			_push(`<div class="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4"><!--[-->`);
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
			_push(`<!--]--></div></div>`);
		};
	}
});
// app/pages/settings/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/settings/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var settings_default = index_vue_vue_type_script_setup_true_lang_default;

export { settings_default as default };
//# sourceMappingURL=settings-B-CwuRgc.mjs.map
