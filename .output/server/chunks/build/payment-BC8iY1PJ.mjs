import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { u as useMemberStore } from './member-C2pGtxNk.mjs';
import { d as useAsyncData, N as NuxtLink } from '../virtual/entry.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { P as Payment_default } from './Payment-D8D1XuIL.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { v as defineComponent, w as withAsyncContext, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, u as unref, y as withCtx, j as createVNode, a2 as createTextVNode, X as useSSRContext } from '../_/vue.mjs';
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
import './membership-fee-ByY3mGYS.mjs';
import './toast-CyL3Wpg9.mjs';
import './PolicyAgreement-BT_6c-Sq.mjs';
import './site-content-DkZdwGcQ.mjs';
import './SslCommerzPaymentSection-JmD6-5L3.mjs';
import './PaymentManual-CcrU2OYH.mjs';

// app/pages/my-membership/payment.vue?vue&type=script&setup=true&lang.ts
var payment_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "payment",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const memberStore = useMemberStore();
		const { data: member, pending: loading } = ([__temp, __restore] = withAsyncContext(() => useAsyncData("my-membership", () => memberStore.fetchMyMembership())), __temp = await __temp, __restore(), __temp);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Confirm Membership Payment",
				subtitle: "Review your membership fee and submit your payment",
				crumbs: [
					{
						label: "Dashboard",
						to: "/dashboard"
					},
					{
						label: "My Membership",
						to: "/my-membership"
					},
					{ label: "Payment" }
				]
			}, null, _parent));
			if (unref(loading)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (unref(member)) {
				_push(`<div class="space-y-6">`);
				_push(ssrRenderComponent(Payment_default, {
					member: unref(member),
					redirect: "/my-membership"
				}, null, _parent));
				_push(`<div class="flex justify-center">`);
				_push(ssrRenderNuxtLink(NuxtLink, {
					class: "ui-btn-outline",
					to: "/my-membership"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<i class="far fa-arrow-left"${_scopeId}></i> Back to My Membership `);
						else return [createVNode("i", { class: "far fa-arrow-left" }), createTextVNode(" Back to My Membership ")];
					}),
					_: 1
				}, _parent));
				_push(`</div></div>`);
			} else _push(ssrRenderComponent(UiEmpty_default, {
				tone: "error",
				icon: "fa-exclamation-triangle",
				message: "You are not a member yet. Please apply first."
			}, null, _parent));
			_push(`</div>`);
		};
	}
});
// app/pages/my-membership/payment.vue
var _sfc_setup = payment_vue_vue_type_script_setup_true_lang_default.setup;
payment_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/my-membership/payment.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var payment_default = payment_vue_vue_type_script_setup_true_lang_default;

export { payment_default as default };
//# sourceMappingURL=payment-BC8iY1PJ.mjs.map
