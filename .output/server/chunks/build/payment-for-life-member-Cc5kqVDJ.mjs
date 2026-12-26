import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { u as useMemberStore } from './member-C2pGtxNk.mjs';
import { d as useAsyncData, N as NuxtLink, a as useRouter } from '../virtual/entry.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { t as toast } from './toast-CyL3Wpg9.mjs';
import { P as PolicyAgreement_default } from './PolicyAgreement-BT_6c-Sq.mjs';
import { P as PaymentManual_default } from './PaymentManual-CcrU2OYH.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { v as defineComponent, w as withAsyncContext, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, u as unref, y as withCtx, j as createVNode, a2 as createTextVNode, r as reactive, _ as ssrInterpolate, O as isRef, D as ref, E as computed, X as useSSRContext } from '../_/vue.mjs';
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
import './site-content-DkZdwGcQ.mjs';

// app/components/member/PaymentForLifeMember.vue?vue&type=script&setup=true&lang.ts
var PaymentForLifeMember_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "PaymentForLifeMember",
	__ssrInlineRender: true,
	props: {
		member: {
			type: Object,
			required: true
		},
		redirect: {
			type: String,
			default: null
		}
	},
	setup(__props) {
		const props = __props;
		const router = useRouter();
		const form = reactive({
			method: "",
			reference: "",
			sender_info: "",
			paid_at: (/* @__PURE__ */ new Date()).toISOString().substr(0, 10),
			attachment: null,
			amount: 8e3
		});
		const submitting = ref(false);
		const termsAccepted = ref(false);
		const refundAccepted = ref(false);
		const canPay = computed(() => termsAccepted.value && refundAccepted.value);
		const onFileChange = (event) => {
			const file = event.target.files?.[0] ?? null;
			if (file && !file.type.startsWith("image/")) {
				toast.error("Only image files (jpg/jpeg/png) are allowed.");
				form.attachment = null;
				return;
			}
			form.attachment = file;
		};
		const submitPayment = async () => {
			if (!canPay.value) {
				toast.error("Please accept the refund policy and terms before payment.");
				return;
			}
			if (!form.method || !form.paid_at) {
				toast.error("Please fill in required fields.");
				return;
			}
			if (!form.attachment) {
				toast.error("Please upload a payment proof image.");
				return;
			}
			const formData = new FormData();
			formData.append("method", form.method);
			formData.append("currency", "BDT");
			formData.append("reference", form.reference);
			formData.append("paid_at", form.paid_at);
			formData.append("meta[sender_info]", form.sender_info);
			formData.append("meta[note]", "");
			formData.append("amount", form.amount.toString());
			formData.append("attachment", form.attachment);
			submitting.value = true;
			try {
				await useMemberStore().submitPaymentInfo(props.member.id, formData);
				toast.success("Payment submitted successfully.");
				router.push(props?.redirect ?? "/my-membership");
			} catch (e) {
				toast.error("Failed to submit payment.");
			} finally {
				submitting.value = false;
			}
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(_attrs)}>`);
			if (unref(submitting)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else {
				_push(`<div class="ui-card space-y-6 p-5 md:p-8"><dl class="grid gap-3 text-sm sm:grid-cols-3"><div><dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Member Name</dt><dd class="font-semibold text-ink-900">${ssrInterpolate(props.member?.user?.name || "N/A")}</dd></div><div><dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Membership Type</dt><dd class="font-semibold text-ink-900">Life Member</dd></div><div><dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Expected Fee</dt><dd class="font-semibold text-ink-900">8000 BDT</dd></div></dl><div class="grid gap-5">`);
				_push(ssrRenderComponent(PolicyAgreement_default, {
					"terms-accepted": unref(termsAccepted),
					"onUpdate:termsAccepted": ($event) => isRef(termsAccepted) ? termsAccepted.value = $event : null,
					"refund-accepted": unref(refundAccepted),
					"onUpdate:refundAccepted": ($event) => isRef(refundAccepted) ? refundAccepted.value = $event : null
				}, null, _parent));
				_push(ssrRenderComponent(PaymentManual_default, {
					form: unref(form),
					submitting: unref(submitting),
					"can-pay": unref(canPay),
					onFileChange,
					onSubmit: submitPayment
				}, null, _parent));
				_push(`</div></div>`);
			}
			_push(`</div>`);
		};
	}
});
// app/components/member/PaymentForLifeMember.vue
var _sfc_setup$1 = PaymentForLifeMember_vue_vue_type_script_setup_true_lang_default.setup;
PaymentForLifeMember_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/member/PaymentForLifeMember.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var PaymentForLifeMember_default = Object.assign(PaymentForLifeMember_vue_vue_type_script_setup_true_lang_default, { __name: "MemberPaymentForLifeMember" });
// app/pages/my-membership/payment-for-life-member.vue?vue&type=script&setup=true&lang.ts
var payment_for_life_member_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "payment-for-life-member",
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
					{ label: "Life Member Payment" }
				]
			}, null, _parent));
			if (unref(loading)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (unref(member)) {
				_push(`<div class="space-y-6">`);
				_push(ssrRenderComponent(PaymentForLifeMember_default, {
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
// app/pages/my-membership/payment-for-life-member.vue
var _sfc_setup = payment_for_life_member_vue_vue_type_script_setup_true_lang_default.setup;
payment_for_life_member_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/my-membership/payment-for-life-member.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var payment_for_life_member_default = payment_for_life_member_vue_vue_type_script_setup_true_lang_default;

export { payment_for_life_member_default as default };
//# sourceMappingURL=payment-for-life-member-Cc5kqVDJ.mjs.map
