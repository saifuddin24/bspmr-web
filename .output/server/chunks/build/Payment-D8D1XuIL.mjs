import { a as useRouter } from '../virtual/entry.mjs';
import { u as useMembershipFeeStore } from './membership-fee-ByY3mGYS.mjs';
import { t as toast } from './toast-CyL3Wpg9.mjs';
import { u as useMemberStore } from './member-C2pGtxNk.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { P as PolicyAgreement_default } from './PolicyAgreement-BT_6c-Sq.mjs';
import { _ as _sfc_main, a as _sfc_main$1 } from './SslCommerzPaymentSection-JmD6-5L3.mjs';
import { P as PaymentManual_default } from './PaymentManual-CcrU2OYH.mjs';
import { v as defineComponent, r as reactive, D as ref, x as ssrRenderAttrs, u as unref, g as ssrRenderComponent, _ as ssrInterpolate, Z as ssrRenderAttr, O as isRef, y as withCtx, j as createVNode, E as computed, X as useSSRContext } from '../_/vue.mjs';

// app/components/member/Payment.vue?vue&type=script&setup=true&lang.ts
var Payment_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Payment",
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
			amount: 0
		});
		const submitting = ref(false);
		const termsAccepted = ref(false);
		const refundAccepted = ref(false);
		const canPay = computed(() => termsAccepted.value && refundAccepted.value);
		const paymentTab = ref("sslcommerz");
		const showForm = ref(!props.member?.payment_info);
		const membershipFeeStore = useMembershipFeeStore();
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
				_push(`<div class="ui-card space-y-6 p-5 md:p-8"><dl class="grid gap-3 text-sm sm:grid-cols-3"><div><dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Member Name</dt><dd class="font-semibold text-ink-900">${ssrInterpolate(props.member?.user?.name || "N/A")}</dd></div><div><dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Membership Type</dt><dd class="font-semibold text-ink-900">${ssrInterpolate(props.member?.member_type || "N/A")}</dd></div><div><dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Expected Fee</dt><dd class="font-semibold text-ink-900">${ssrInterpolate(unref(membershipFeeStore).membershipFees.find((f) => f.member_type === props.member?.member_type)?.fee?.toLocaleString() ?? (props.member?.member_type === "Life Member" ? "8,000" : "500"))} BDT </dd></div></dl>`);
				if (props.member.payment_info) _push(`<div class="rounded-2xl border border-brand-100 bg-brand-50 p-4 text-ink-800 md:p-5"><p class="text-center font-bold text-ink-950"> You have already submitted your payment information </p><hr class="my-3 border-brand-100"><div class="grid gap-2 text-sm md:grid-cols-2"><p><strong>Amount: </strong> ${ssrInterpolate(props.member.payment_info.amount)} ${ssrInterpolate(props.member.payment_info.currency)}</p><p><strong>Date:</strong> ${ssrInterpolate(props.member.payment_info.paid_at)}</p><p><strong>Payment Method:</strong> ${ssrInterpolate(props.member.payment_info.method)}</p><p><strong>Payment Proof: </strong><a${ssrRenderAttr("href", props.member.payment_info.attachment_url)} class="font-bold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800" target="_blank">See File</a></p></div></div>`);
				else _push(`<!---->`);
				if (props.member.payment_info && !unref(showForm)) _push(`<div class="flex flex-col items-center text-center"><p class="font-semibold text-ink-900">আপনি ইতোমধ্যে পেমেন্টের তথ্য দিয়েছেন।</p><p class="text-sm text-ink-600"> আপনি যদি আবারও পেমেন্ট করতে চান তাহলে নীচের বাটনে ক্লিক করুন। </p><button type="button" class="ui-btn-primary mt-4"> আবারও পেমেন্ট করুন </button></div>`);
				else _push(`<!---->`);
				if (unref(showForm)) {
					_push(`<div class="grid gap-5">`);
					_push(ssrRenderComponent(PolicyAgreement_default, {
						"terms-accepted": unref(termsAccepted),
						"onUpdate:termsAccepted": ($event) => isRef(termsAccepted) ? termsAccepted.value = $event : null,
						"refund-accepted": unref(refundAccepted),
						"onUpdate:refundAccepted": ($event) => isRef(refundAccepted) ? refundAccepted.value = $event : null
					}, null, _parent));
					_push(ssrRenderComponent(_sfc_main$1, {
						paymentTab: unref(paymentTab),
						"onUpdate:paymentTab": ($event) => isRef(paymentTab) ? paymentTab.value = $event : null
					}, {
						sslcommerz: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(ssrRenderComponent(_sfc_main, {
								"payable-type": "membership",
								"payable-id": props.member.id,
								amount: unref(form).amount,
								disabled: !unref(canPay)
							}, null, _parent, _scopeId));
							else return [createVNode(_sfc_main, {
								"payable-type": "membership",
								"payable-id": props.member.id,
								amount: unref(form).amount,
								disabled: !unref(canPay)
							}, null, 8, [
								"payable-id",
								"amount",
								"disabled"
							])];
						}),
						manual: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(ssrRenderComponent(PaymentManual_default, {
								form: unref(form),
								submitting: unref(submitting),
								"can-pay": unref(canPay),
								onFileChange,
								onSubmit: submitPayment
							}, null, _parent, _scopeId));
							else return [createVNode(PaymentManual_default, {
								form: unref(form),
								submitting: unref(submitting),
								"can-pay": unref(canPay),
								onFileChange,
								onSubmit: submitPayment
							}, null, 8, [
								"form",
								"submitting",
								"can-pay"
							])];
						}),
						_: 1
					}, _parent));
					_push(`</div>`);
				} else _push(`<!---->`);
				_push(`</div>`);
			}
			_push(`</div>`);
		};
	}
});
// app/components/member/Payment.vue
var _sfc_setup = Payment_vue_vue_type_script_setup_true_lang_default.setup;
Payment_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/member/Payment.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var Payment_default = Object.assign(Payment_vue_vue_type_script_setup_true_lang_default, { __name: "MemberPayment" });

export { Payment_default as P };
//# sourceMappingURL=Payment-D8D1XuIL.mjs.map
