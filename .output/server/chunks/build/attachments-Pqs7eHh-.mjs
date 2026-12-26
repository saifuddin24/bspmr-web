import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { u as useMemberStore } from './member-C2pGtxNk.mjs';
import { d as useAsyncData, N as NuxtLink } from '../virtual/entry.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { A as Attachment_default } from './Attachment-Dbu1ioJj.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { v as defineComponent, w as withAsyncContext, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, u as unref, y as withCtx, a2 as createTextVNode, j as createVNode, E as computed, X as useSSRContext } from '../_/vue.mjs';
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
import './render-list-T7RaFHiu.mjs';

// app/pages/my-membership/attachments.vue?vue&type=script&setup=true&lang.ts
var attachments_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "attachments",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const memberStore = useMemberStore();
		const { data: member, pending: loading } = ([__temp, __restore] = withAsyncContext(() => useAsyncData("my-membership", () => memberStore.fetchMyMembership())), __temp = await __temp, __restore(), __temp);
		const redirectPath = computed(() => {
			const alreadyMember = member.value?.already_member;
			const expectedType = member.value?.member_type;
			if (!alreadyMember?.is_member) return "/my-membership/payment";
			if (alreadyMember.type === expectedType) return "/my-membership";
			return "/my-membership/payment";
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Attachments",
				subtitle: "Upload the documents required for your membership",
				crumbs: [
					{
						label: "Dashboard",
						to: "/dashboard"
					},
					{
						label: "My Membership",
						to: "/my-membership"
					},
					{ label: "Attachments" }
				]
			}, null, _parent));
			if (unref(loading)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (unref(member)) _push(ssrRenderComponent(Attachment_default, {
				member: unref(member),
				redirectPath: unref(redirectPath)
			}, null, _parent));
			else _push(ssrRenderComponent(UiEmpty_default, {
				tone: "error",
				icon: "fa-exclamation-triangle",
				message: "You are not a member yet. Please apply first."
			}, null, _parent));
			_push(`<div class="flex flex-wrap justify-center gap-3">`);
			_push(ssrRenderComponent(BackButton_default, null, null, _parent));
			_push(ssrRenderNuxtLink(NuxtLink, {
				to: "/my-membership/payment",
				class: "ui-btn-outline"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(` Skip Now <i class="far fa-arrow-right"${_scopeId}></i>`);
					else return [createTextVNode(" Skip Now "), createVNode("i", { class: "far fa-arrow-right" })];
				}),
				_: 1
			}, _parent));
			_push(`</div></div>`);
		};
	}
});
// app/pages/my-membership/attachments.vue
var _sfc_setup = attachments_vue_vue_type_script_setup_true_lang_default.setup;
attachments_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/my-membership/attachments.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var attachments_default = attachments_vue_vue_type_script_setup_true_lang_default;

export { attachments_default as default };
//# sourceMappingURL=attachments-Pqs7eHh-.mjs.map
