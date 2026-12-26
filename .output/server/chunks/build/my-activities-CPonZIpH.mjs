import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { u as useMemberStore } from './member-C2pGtxNk.mjs';
import { d as useAsyncData, N as NuxtLink } from '../virtual/entry.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { v as defineComponent, w as withAsyncContext, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, u as unref, y as withCtx, a7 as ssrRenderClass, _ as ssrInterpolate, j as createVNode, a3 as toDisplayString, X as useSSRContext } from '../_/vue.mjs';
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

// app/pages/my-activities/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const memberStore = useMemberStore();
		const { data: existingMember, pending: checkingMember } = ([__temp, __restore] = withAsyncContext(() => useAsyncData("check-membership", () => memberStore.fetchMyMembership())), __temp = await __temp, __restore(), __temp);
		const cards = [
			{
				label: "News",
				to: "/my-activities/news",
				icon: "fa-newspaper"
			},
			{
				label: "Academic Activity",
				to: "/my-activities/academic-activity",
				icon: "fa-university"
			},
			{
				label: "My Researches",
				to: "/my-activities/researches",
				icon: "fa-file-search"
			},
			{
				label: "My Applications",
				to: "/my-activities/applications",
				icon: "fa-file"
			},
			{
				label: "My Videos",
				to: "/my-activities/videos",
				icon: "fa-video"
			}
		];
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "My Activities",
				crumbs: [{
					label: "Dashboard",
					to: "/dashboard"
				}, { label: "My Activities" }]
			}, null, _parent));
			if (unref(checkingMember)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (unref(existingMember)) {
				_push(`<div class="grid grid-cols-2 gap-4 md:grid-cols-3"><!--[-->`);
				ssrRenderList(cards, (c) => {
					_push(ssrRenderNuxtLink(NuxtLink, {
						key: c.to,
						to: c.to,
						class: "ui-card-hover group flex flex-col gap-4 p-5 md:p-6"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<span class="flex size-12 items-center justify-center rounded-xl bg-brand-50 text-xl text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white"${_scopeId}><i class="${ssrRenderClass(["far", c.icon])}"${_scopeId}></i></span><span class="block text-base font-extrabold text-ink-900"${_scopeId}>${ssrInterpolate(c.label)}</span>`);
							else return [createVNode("span", { class: "flex size-12 items-center justify-center rounded-xl bg-brand-50 text-xl text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white" }, [createVNode("i", { class: ["far", c.icon] }, null, 2)]), createVNode("span", { class: "block text-base font-extrabold text-ink-900" }, toDisplayString(c.label), 1)];
						}),
						_: 2
					}, _parent));
				});
				_push(`<!--]--></div>`);
			} else _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-lock",
				message: "You are not a member of BSPMR. You can not use this feature."
			}, null, _parent));
			_push(`</div>`);
		};
	}
});
// app/pages/my-activities/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/my-activities/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var my_activities_default = index_vue_vue_type_script_setup_true_lang_default;

export { my_activities_default as default };
//# sourceMappingURL=my-activities-CPonZIpH.mjs.map
