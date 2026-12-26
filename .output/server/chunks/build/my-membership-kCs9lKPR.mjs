import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { u as useMemberStore } from './member-C2pGtxNk.mjs';
import { d as useAsyncData, N as NuxtLink } from '../virtual/entry.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { D as Details_default, F as ForLifeModal_default } from './Details-B1q4-b6k.mjs';
import { v as defineComponent, w as withAsyncContext, G as watchEffect, g as ssrRenderComponent, y as withCtx, u as unref, j as createVNode, a2 as createTextVNode, aa as openBlock, ab as createBlock, N as createCommentVNode, _ as ssrInterpolate, D as ref, X as useSSRContext } from '../_/vue.mjs';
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
import './user-tYs5Neib.mjs';
import './address-ByHI_fu7.mjs';
import './common-Dax6_jlC.mjs';

// app/pages/my-membership/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const memberStore = useMemberStore();
		const warningText = ref(false);
		const { data: member } = ([__temp, __restore] = withAsyncContext(() => useAsyncData("member", () => {
			return memberStore.fetchMyMembership();
		})), __temp = await __temp, __restore(), __temp);
		const isLifeMemberModalOpen = ref(false);
		const oneYearAgo = /* @__PURE__ */ new Date();
		oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);
		const closeLifeMemberModal = () => {
			isLifeMemberModalOpen.value = false;
		};
		watchEffect(() => {
			if (member.value) {
				if (member.value.days_left <= 30) warningText.value = true;
			}
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[--><div class="mx-auto w-full max-w-6xl space-y-6">`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "My Membership",
				subtitle: "Your membership status, payment and documents",
				crumbs: [{
					label: "Dashboard",
					to: "/dashboard"
				}, { label: "My Membership" }]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						if (unref(member)?.status !== "Inactive") _push(ssrRenderNuxtLink(NuxtLink, {
							to: "/my-membership/edit",
							class: "ui-btn-primary"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`<i class="far fa-edit"${_scopeId}></i> Edit `);
								else return [createVNode("i", { class: "far fa-edit" }), createTextVNode(" Edit ")];
							}),
							_: 1
						}, _parent, _scopeId));
						else _push(`<!---->`);
					} else return [unref(member)?.status !== "Inactive" ? (openBlock(), createBlock(NuxtLink, {
						key: 0,
						to: "/my-membership/edit",
						class: "ui-btn-primary"
					}, {
						default: withCtx(() => [createVNode("i", { class: "far fa-edit" }), createTextVNode(" Edit ")]),
						_: 1
					})) : createCommentVNode("", true)];
				}),
				_: 1
			}, _parent));
			if (unref(member)?.payment_info?.for_membership_renewal && unref(member)?.status === "Inactive") _push(`<div class="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm font-semibold text-amber-800"><i class="far fa-exclamation-triangle mt-0.5"></i><p> আপনার মেম্বারশিপ রিনিউয়াল পেমেন্ট সাবমিট করা হয়েছে। অ্যাডমিনের অনুমোদনের অপেক্ষায় আছে। </p></div>`);
			else _push(`<!---->`);
			if (unref(warningText) && unref(member)?.days_left > 0 && unref(member)?.status === "Active") {
				_push(`<div class="flex items-start justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm font-semibold text-amber-800"><div class="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"><p class="flex items-start gap-3"><i class="far fa-exclamation-triangle mt-0.5"></i><span> আপনার জেনারেল মেম্বারশিপের মেয়াদ ${ssrInterpolate(Number(unref(member)?.days_left).toLocaleString("bn-BD"))} দিনের মধ্যে শেষ হবে। </span></p>`);
				_push(ssrRenderNuxtLink(NuxtLink, {
					to: "/my-membership/payment-renew",
					class: "ui-btn-primary self-start"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(` Renew `);
						else return [createTextVNode(" Renew ")];
					}),
					_: 1
				}, _parent));
				_push(`</div><button type="button" aria-label="Dismiss" class="flex size-8 shrink-0 items-center justify-center rounded-full text-amber-700 transition-colors hover:bg-amber-100"><i class="far fa-times"></i></button></div>`);
			} else _push(`<!---->`);
			if (unref(member)?.is_expired) {
				_push(`<div class="ui-card flex flex-col items-center justify-center space-y-3 p-8 text-center md:p-12">`);
				if (!unref(member)?.payment_info) _push(`<p class="text-xl font-extrabold text-red-600"> Your membership has expired </p>`);
				else _push(`<!---->`);
				if (!unref(member)?.payment_info) _push(`<p class="max-w-md text-base text-ink-600"> To continue enjoying all the exclusive benefits, please renew your membership now. </p>`);
				else _push(`<!---->`);
				if (unref(member).member_type === "General Member") {
					_push(`<div class="flex flex-wrap items-center justify-center gap-3 py-2"><button type="button" class="ui-btn-outline"> Apply for life member </button>`);
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: "/my-membership/payment-renew",
						class: "ui-btn-primary"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(` Renew General Membership `);
							else return [createTextVNode(" Renew General Membership ")];
						}),
						_: 1
					}, _parent));
					_push(`</div>`);
				} else _push(`<!---->`);
				_push(`</div>`);
			} else if (unref(member)) _push(ssrRenderComponent(Details_default, {
				member: unref(member),
				paymentUrl: "/my-membership/payment",
				attachmentUrl: "/my-membership/attachments"
			}, null, _parent));
			else {
				_push(`<div class="ui-card flex flex-col items-center justify-center space-y-4 p-8 text-center md:p-12"><span class="flex size-14 items-center justify-center rounded-2xl bg-brand-50 text-2xl text-brand-600"><i class="far fa-id-card"></i></span><p class="text-lg font-semibold text-ink-800">You are not yet a registered member.</p>`);
				_push(ssrRenderNuxtLink(NuxtLink, {
					to: "/my-membership/register",
					class: "ui-btn-primary"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(` Apply for Membership `);
						else return [createTextVNode(" Apply for Membership ")];
					}),
					_: 1
				}, _parent));
				_push(`</div>`);
			}
			_push(`</div>`);
			_push(ssrRenderComponent(ForLifeModal_default, {
				show: unref(isLifeMemberModalOpen),
				member: unref(member),
				onClose: closeLifeMemberModal
			}, null, _parent));
			_push(`<!--]-->`);
		};
	}
});
// app/pages/my-membership/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/my-membership/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var my_membership_default = index_vue_vue_type_script_setup_true_lang_default;

export { my_membership_default as default };
//# sourceMappingURL=my-membership-kCs9lKPR.mjs.map
