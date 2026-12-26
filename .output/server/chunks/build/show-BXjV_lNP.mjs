import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { b as useRoute, d as useAsyncData, N as NuxtLink } from '../virtual/entry.mjs';
import { u as useMemberStore } from './member-C2pGtxNk.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { D as Details_default } from './Details-B1q4-b6k.mjs';
import { v as defineComponent, w as withAsyncContext, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, u as unref, j as createVNode, D as ref, X as useSSRContext } from '../_/vue.mjs';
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
import './render-list-T7RaFHiu.mjs';
import './user-tYs5Neib.mjs';
import './address-ByHI_fu7.mjs';

// app/pages/members/[id]/show.vue?vue&type=script&setup=true&lang.ts
var show_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "show",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const route = useRoute();
		const memberStore = useMemberStore();
		const formError = ref(null);
		const memberId = Number(route.params.id);
		const { data: member, pending: loading } = ([__temp, __restore] = withAsyncContext(async () => useAsyncData("member", async () => {
			await memberStore.fetchMember(memberId);
			return memberStore.member;
		})), __temp = await __temp, __restore(), __temp);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Member Details",
				crumbs: [
					{
						label: "Admin",
						to: "/admin"
					},
					{
						label: "Manage Members",
						to: "/members"
					},
					{ label: "Show" }
				]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(BackButton_default, null, null, _parent, _scopeId));
						_push(ssrRenderNuxtLink(NuxtLink, {
							to: `/members/${unref(memberId)}/edit`,
							class: "ui-btn-primary"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`<i class="far fa-edit"${_scopeId}></i><span class="hidden md:inline"${_scopeId}>Edit</span>`);
								else return [createVNode("i", { class: "far fa-edit" }), createVNode("span", { class: "hidden md:inline" }, "Edit")];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(BackButton_default), createVNode(NuxtLink, {
						to: `/members/${unref(memberId)}/edit`,
						class: "ui-btn-primary"
					}, {
						default: withCtx(() => [createVNode("i", { class: "far fa-edit" }), createVNode("span", { class: "hidden md:inline" }, "Edit")]),
						_: 1
					}, 8, ["to"])];
				}),
				_: 1
			}, _parent));
			if (unref(loading)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (unref(formError)) _push(ssrRenderComponent(UiEmpty_default, {
				tone: "error",
				icon: "fa-exclamation-circle",
				message: unref(formError)
			}, null, _parent));
			else if (unref(member)) _push(ssrRenderComponent(Details_default, {
				member: unref(member),
				paymentUrl: `/members/${unref(member).id}/payment`,
				attachmentUrl: `/members/${unref(member).id}/attachments`
			}, null, _parent));
			else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
// app/pages/members/[id]/show.vue
var _sfc_setup = show_vue_vue_type_script_setup_true_lang_default.setup;
show_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/members/[id]/show.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var show_default = show_vue_vue_type_script_setup_true_lang_default;

export { show_default as default };
//# sourceMappingURL=show-BXjV_lNP.mjs.map
