import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { b as useRoute, a as useRouter, N as NuxtLink } from '../virtual/entry.mjs';
import { u as useEventRegistrationStore } from './event-registration-C-87FXuO.mjs';
import { c as composables_exports } from './composables-DlwI-nmj.mjs';
import { t as toast } from './toast-CyL3Wpg9.mjs';
import { U as UiPageHero_default } from './UiPageHero-B6vsO87w.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { P as PolicyAgreement_default } from './PolicyAgreement-BT_6c-Sq.mjs';
import { _ as _sfc_main, a as _sfc_main$1 } from './SslCommerzPaymentSection-JmD6-5L3.mjs';
import { v as defineComponent, g as ssrRenderComponent, u as unref, _ as ssrInterpolate, O as isRef, y as withCtx, $ as includeBooleanAttr, a0 as ssrLooseContain, a1 as ssrLooseEqual, Z as ssrRenderAttr, j as createVNode, a2 as createTextVNode, a3 as toDisplayString, a9 as withModifiers, ac as withDirectives, ad as vModelSelect, ae as vModelText, aa as openBlock, ab as createBlock, N as createCommentVNode, D as ref, r as reactive, E as computed, X as useSSRContext } from '../_/vue.mjs';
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
import './site-content-DkZdwGcQ.mjs';

// app/pages/events/[eventId]/registrations/[registrationId]/payment.vue?vue&type=script&setup=true&lang.ts
var payment_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "payment",
	__ssrInlineRender: true,
	setup(__props) {
		const route = useRoute();
		const router = useRouter();
		const registrationStore = useEventRegistrationStore();
		const loading = ref(true);
		const submitting = ref(false);
		const resubmit = ref(false);
		const paymentTab = ref("sslcommerz");
		const termsAccepted = ref(false);
		const refundAccepted = ref(false);
		const { registration } = (0, composables_exports.storeToRefs)(registrationStore);
		const form = reactive({ payment_info: {
			method: "",
			reference: "",
			paid_at: "",
			amount: 0,
			sender_info: "",
			attachment: null
		} });
		const isFree = computed(() => {
			const r = registration.value;
			return Number(r?.registration_category?.registration_fee ?? r?.registration_fee ?? 0) === 0;
		});
		const canPay = computed(() => termsAccepted.value && refundAccepted.value);
		const submitPayment = async () => {
			if (!registration.value) return;
			if (!canPay.value) {
				toast.error("Please accept the refund policy and terms before payment.");
				return;
			}
			if (!form.payment_info.method || !form.payment_info.reference || !form.payment_info.sender_info || !form.payment_info.paid_at) {
				alert("Please fill in all required fields.");
				return;
			}
			submitting.value = true;
			try {
				await registrationStore.updatePayment(Number(route.params.eventId), Number(registration.value?.id || ""), form);
				toast.success("Payment information submitted successfully.");
				router.push("/my-registrations");
			} catch (error) {
				console.error(error);
				toast.error(error.response?.data?.message || "Failed to submit payment info.");
			} finally {
				submitting.value = false;
			}
		};
		const onFileChange = (event) => {
			const target = event.target;
			if (target.files && target.files.length > 0) form.payment_info.attachment = target.files[0];
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[-->`);
			_push(ssrRenderComponent(UiPageHero_default, {
				eyebrow: "Event registration",
				title: "Confirm Event Registration Payment",
				crumbs: [
					{
						label: "Events",
						to: "/events"
					},
					{ label: "Registration" },
					{ label: "Payment" }
				]
			}, null, _parent));
			_push(`<section class="py-16"><div class="wrap max-w-4xl space-y-6">`);
			if (unref(loading) || unref(submitting)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (unref(registration)) {
				_push(`<div class="ui-card space-y-6 p-6 md:p-10"><dl class="grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2"><div><dt class="text-xs font-bold uppercase tracking-wider text-ink-500">Name</dt><dd class="mt-0.5 font-semibold text-ink-900">${ssrInterpolate(unref(registration).name || "N/A")}</dd></div><div><dt class="text-xs font-bold uppercase tracking-wider text-ink-500">Phone</dt><dd class="mt-0.5 font-semibold text-ink-900">${ssrInterpolate(unref(registration).phone || "N/A")}</dd></div><div><dt class="text-xs font-bold uppercase tracking-wider text-ink-500">Email</dt><dd class="mt-0.5 break-all font-semibold text-ink-900">${ssrInterpolate(unref(registration).email || "N/A")}</dd></div><div><dt class="text-xs font-bold uppercase tracking-wider text-ink-500">Designation</dt><dd class="mt-0.5 font-semibold text-ink-900">${ssrInterpolate(unref(registration).designation || "N/A")}</dd></div><div><dt class="text-xs font-bold uppercase tracking-wider text-ink-500">Category</dt><dd class="mt-0.5 font-semibold text-ink-900">${ssrInterpolate(unref(registration).registration_category?.name)}</dd></div><div><dt class="text-xs font-bold uppercase tracking-wider text-ink-500">Fee</dt><dd class="mt-0.5 font-bold text-brand-700">${ssrInterpolate(unref(registration).registration_category?.registration_fee ?? unref(registration).registration_fee)} ${ssrInterpolate(unref(registration).registration_category?.registration_currency ?? unref(registration).registration_currency)}</dd></div></dl>`);
				if (unref(isFree)) _push(`<div class="rounded-2xl border border-green-200 bg-green-50 p-5 text-center text-green-900"><p class="font-semibold"> This event is complimentary for selected individuals. <br><span class="text-red-600">No payment is required. </span> <br>Your registration is confirmed. Thank you! </p></div>`);
				else {
					_push(`<!--[-->`);
					if (unref(registration).payment_info && !unref(resubmit)) _push(`<div class="space-y-4"><div class="grid grid-cols-1 gap-3 rounded-2xl border border-green-200 bg-green-50 p-5 md:grid-cols-2"><div class="flex gap-2"><p class="font-medium text-ink-600">Method:</p><p class="font-bold text-ink-900">${ssrInterpolate(unref(registration).payment_info.method)}</p></div><div class="flex gap-2"><p class="font-medium text-ink-600">Reference:</p><p class="break-all font-bold text-ink-900">${ssrInterpolate(unref(registration).payment_info.reference)}</p></div><div class="flex gap-2"><p class="font-medium text-ink-600">Paid At:</p><p class="font-bold text-ink-900">${ssrInterpolate(unref(registration).payment_info.paid_at)}</p></div><div class="flex gap-2"><p class="font-medium text-ink-600">Amount:</p><p class="font-bold text-ink-900">${ssrInterpolate(unref(registration).payment_info.amount)} ${ssrInterpolate(unref(registration).registration_currency)}</p></div></div><p class="text-center font-bold text-green-700"> আপনি ইতোমধ্যে এই ইভেন্টের জন্য পেমেন্টে তথ্য সাবমিট করেছেন। যদি পুনরায় সাবমিট করতে চান নীচের বাটনে ক্লিক করুন। </p><div class="flex justify-center"><button class="ui-btn-outline" type="button"> Resubmit </button></div></div>`);
					else {
						_push(`<div class="space-y-5">`);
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
									"payable-type": "event",
									"payable-id": unref(registration).id,
									amount: unref(form).payment_info.amount,
									disabled: !unref(canPay)
								}, null, _parent, _scopeId));
								else return [createVNode(_sfc_main, {
									"payable-type": "event",
									"payable-id": unref(registration).id,
									amount: unref(form).payment_info.amount,
									disabled: !unref(canPay)
								}, null, 8, [
									"payable-id",
									"amount",
									"disabled"
								])];
							}),
							manual: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<div class="space-y-4"${_scopeId}><div class="rounded-2xl bg-pink-50 p-5 text-ink-800"${_scopeId}><h4 class="text-lg font-bold text-ink-950"${_scopeId}>bKash Transfer (1.85% charge applies)</h4><hr class="mb-3 mt-2 border-ink-200"${_scopeId}><p${_scopeId}><strong${_scopeId}>Account No: </strong><b class="text-lg tracking-widest text-pink-700"${_scopeId}>01754027178</b></p><p${_scopeId}><strong${_scopeId}>Account Type:</strong> Personal</p><p${_scopeId}><strong${_scopeId}>Transfer Type:</strong> Send Money</p></div><div class="rounded-2xl bg-green-50 p-5 text-ink-800"${_scopeId}><h4 class="text-lg font-bold text-ink-950"${_scopeId}>Bank Transfer</h4><hr class="mb-3 mt-2 border-ink-200"${_scopeId}><p${_scopeId}><strong${_scopeId}>Bank Name:</strong> Pubali Bank Limited</p><p${_scopeId}><strong${_scopeId}>Account No: </strong><b class="text-lg tracking-widest text-green-700"${_scopeId}>0947901042469</b></p><p${_scopeId}><strong${_scopeId}>Account Name:</strong> Bangladesh Society of Physical Medicine and Rehabilitation </p><p${_scopeId}><strong${_scopeId}>Branch:</strong> Shahbag Avenue</p><p${_scopeId}><strong${_scopeId}>Routing No:</strong> 175276222</p></div><div class="rounded-2xl bg-ink-50 p-5 text-ink-800"${_scopeId}><h4 class="text-lg font-bold text-ink-950"${_scopeId}>Cash Payment</h4><hr class="mb-3 mt-2 border-ink-200"${_scopeId}><p${_scopeId}> সোসাইটির দায়িত্বপ্রাপ্ত অর্থ সম্পাদক বা অফিস সম্পাদক বা দায়িত্বপ্রাপ্ত অন্য কোন ব্যক্তির নিকট সরাসরি ${ssrInterpolate(Number(unref(form).payment_info.amount).toLocaleString("bn-BD"))} টাকা ক্যাশ দিয়ে মানি রিসিট সংগ্রহ করে, তা আপলোড করতে হবে। </p></div><div${_scopeId}><p class="text-center text-brand-700"${_scopeId}> উপরে উল্লেখিত যে কোন মাধ্যমে <b${_scopeId}>${ssrInterpolate(Number(unref(form).payment_info.amount).toLocaleString("bn-BD"))}</b> টাকা (বিকাশ হলে <b${_scopeId}>১.৮৫ %</b> চার্জসহ মোট <b${_scopeId}>${ssrInterpolate(Number((unref(form).payment_info.amount + unref(form).payment_info.amount * .0185).toFixed(0)).toLocaleString("bn-BD"))}</b> টাকা) পাঠিয়ে, রিসিট/স্ক্রিনশটসহ নিচের ফরমটি সাবমিট করুন। </p></div><hr class="border-ink-100"${_scopeId}><form class="space-y-4"${_scopeId}><div class="grid gap-5"${_scopeId}><div class="grid gap-5 md:grid-cols-2"${_scopeId}><div${_scopeId}><label class="ui-label"${_scopeId}>Payment Method</label><select class="ui-input" required${_scopeId}><option value=""${includeBooleanAttr(Array.isArray(unref(form).payment_info.method) ? ssrLooseContain(unref(form).payment_info.method, "") : ssrLooseEqual(unref(form).payment_info.method, "")) ? " selected" : ""}${_scopeId}>Select</option><option value="bKash Transfer"${includeBooleanAttr(Array.isArray(unref(form).payment_info.method) ? ssrLooseContain(unref(form).payment_info.method, "bKash Transfer") : ssrLooseEqual(unref(form).payment_info.method, "bKash Transfer")) ? " selected" : ""}${_scopeId}>bKash Transfer</option><option value="Bank Transfer"${includeBooleanAttr(Array.isArray(unref(form).payment_info.method) ? ssrLooseContain(unref(form).payment_info.method, "Bank Transfer") : ssrLooseEqual(unref(form).payment_info.method, "Bank Transfer")) ? " selected" : ""}${_scopeId}>Bank Transfer</option><option value="Cash payment"${includeBooleanAttr(Array.isArray(unref(form).payment_info.method) ? ssrLooseContain(unref(form).payment_info.method, "Cash payment") : ssrLooseEqual(unref(form).payment_info.method, "Cash payment")) ? " selected" : ""}${_scopeId}>Cash payment</option></select></div><div${_scopeId}><label class="ui-label"${_scopeId}>Payment Date</label><input${ssrRenderAttr("value", unref(form).payment_info.paid_at)} type="date" class="ui-input"${_scopeId}></div><div${_scopeId}><label class="ui-label"${_scopeId}>Amount Paid</label><input${ssrRenderAttr("value", unref(form).payment_info.amount)} type="number" disabled class="ui-input"${_scopeId}></div><div${_scopeId}><label class="ui-label"${_scopeId}> Transaction ID / Scroll &amp; Batch / Receipt No. </label><input${ssrRenderAttr("value", unref(form).payment_info.reference)} type="text" class="ui-input"${_scopeId}></div></div><div class="space-y-5"${_scopeId}><div${_scopeId}><label class="ui-label"${_scopeId}> Sender Info <span class="text-xs font-normal text-ink-500"${_scopeId}>(Name, Phone, Account no etc.)</span></label><textarea rows="3" class="ui-input" placeholder="Name, Phone, Account No..."${_scopeId}>${ssrInterpolate(unref(form).payment_info.sender_info)}</textarea></div><div${_scopeId}><label class="ui-label"${_scopeId}>Upload Payment Proof / Screenshot</label><input type="file" accept="image/jpeg,image/png" class="ui-input file:mr-4 file:cursor-pointer file:rounded-full file:border-0 file:bg-brand-600 file:px-4 file:py-1.5 file:text-sm file:font-bold file:text-white hover:file:bg-brand-700" required${_scopeId}>`);
									if (!unref(form).payment_info.attachment) _push(`<p class="mt-1.5 text-xs font-medium text-red-600"${_scopeId}> Proof of payment is required (jpg/jpeg/png). </p>`);
									else _push(`<!---->`);
									_push(`</div></div><div class="flex justify-center"${_scopeId}><button class="ui-btn-primary px-8 py-3.5"${includeBooleanAttr(unref(submitting) || !unref(canPay)) ? " disabled" : ""}${_scopeId}> Submit Payment Info </button></div></div></form></div>`);
								} else return [createVNode("div", { class: "space-y-4" }, [
									createVNode("div", { class: "rounded-2xl bg-pink-50 p-5 text-ink-800" }, [
										createVNode("h4", { class: "text-lg font-bold text-ink-950" }, "bKash Transfer (1.85% charge applies)"),
										createVNode("hr", { class: "mb-3 mt-2 border-ink-200" }),
										createVNode("p", null, [createVNode("strong", null, "Account No: "), createVNode("b", { class: "text-lg tracking-widest text-pink-700" }, "01754027178")]),
										createVNode("p", null, [createVNode("strong", null, "Account Type:"), createTextVNode(" Personal")]),
										createVNode("p", null, [createVNode("strong", null, "Transfer Type:"), createTextVNode(" Send Money")])
									]),
									createVNode("div", { class: "rounded-2xl bg-green-50 p-5 text-ink-800" }, [
										createVNode("h4", { class: "text-lg font-bold text-ink-950" }, "Bank Transfer"),
										createVNode("hr", { class: "mb-3 mt-2 border-ink-200" }),
										createVNode("p", null, [createVNode("strong", null, "Bank Name:"), createTextVNode(" Pubali Bank Limited")]),
										createVNode("p", null, [createVNode("strong", null, "Account No: "), createVNode("b", { class: "text-lg tracking-widest text-green-700" }, "0947901042469")]),
										createVNode("p", null, [createVNode("strong", null, "Account Name:"), createTextVNode(" Bangladesh Society of Physical Medicine and Rehabilitation ")]),
										createVNode("p", null, [createVNode("strong", null, "Branch:"), createTextVNode(" Shahbag Avenue")]),
										createVNode("p", null, [createVNode("strong", null, "Routing No:"), createTextVNode(" 175276222")])
									]),
									createVNode("div", { class: "rounded-2xl bg-ink-50 p-5 text-ink-800" }, [
										createVNode("h4", { class: "text-lg font-bold text-ink-950" }, "Cash Payment"),
										createVNode("hr", { class: "mb-3 mt-2 border-ink-200" }),
										createVNode("p", null, " সোসাইটির দায়িত্বপ্রাপ্ত অর্থ সম্পাদক বা অফিস সম্পাদক বা দায়িত্বপ্রাপ্ত অন্য কোন ব্যক্তির নিকট সরাসরি " + toDisplayString(Number(unref(form).payment_info.amount).toLocaleString("bn-BD")) + " টাকা ক্যাশ দিয়ে মানি রিসিট সংগ্রহ করে, তা আপলোড করতে হবে। ", 1)
									]),
									createVNode("div", null, [createVNode("p", { class: "text-center text-brand-700" }, [
										createTextVNode(" উপরে উল্লেখিত যে কোন মাধ্যমে "),
										createVNode("b", null, toDisplayString(Number(unref(form).payment_info.amount).toLocaleString("bn-BD")), 1),
										createTextVNode(" টাকা (বিকাশ হলে "),
										createVNode("b", null, "১.৮৫ %"),
										createTextVNode(" চার্জসহ মোট "),
										createVNode("b", null, toDisplayString(Number((unref(form).payment_info.amount + unref(form).payment_info.amount * .0185).toFixed(0)).toLocaleString("bn-BD")), 1),
										createTextVNode(" টাকা) পাঠিয়ে, রিসিট/স্ক্রিনশটসহ নিচের ফরমটি সাবমিট করুন। ")
									])]),
									createVNode("hr", { class: "border-ink-100" }),
									createVNode("form", {
										onSubmit: withModifiers(submitPayment, ["prevent"]),
										class: "space-y-4"
									}, [createVNode("div", { class: "grid gap-5" }, [
										createVNode("div", { class: "grid gap-5 md:grid-cols-2" }, [
											createVNode("div", null, [createVNode("label", { class: "ui-label" }, "Payment Method"), withDirectives(createVNode("select", {
												"onUpdate:modelValue": ($event) => unref(form).payment_info.method = $event,
												class: "ui-input",
												required: ""
											}, [
												createVNode("option", { value: "" }, "Select"),
												createVNode("option", { value: "bKash Transfer" }, "bKash Transfer"),
												createVNode("option", { value: "Bank Transfer" }, "Bank Transfer"),
												createVNode("option", { value: "Cash payment" }, "Cash payment")
											], 8, ["onUpdate:modelValue"]), [[vModelSelect, unref(form).payment_info.method]])]),
											createVNode("div", null, [createVNode("label", { class: "ui-label" }, "Payment Date"), withDirectives(createVNode("input", {
												"onUpdate:modelValue": ($event) => unref(form).payment_info.paid_at = $event,
												type: "date",
												class: "ui-input"
											}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).payment_info.paid_at]])]),
											createVNode("div", null, [createVNode("label", { class: "ui-label" }, "Amount Paid"), createVNode("input", {
												value: unref(form).payment_info.amount,
												type: "number",
												disabled: "",
												class: "ui-input"
											}, null, 8, ["value"])]),
											createVNode("div", null, [createVNode("label", { class: "ui-label" }, " Transaction ID / Scroll & Batch / Receipt No. "), withDirectives(createVNode("input", {
												"onUpdate:modelValue": ($event) => unref(form).payment_info.reference = $event,
												type: "text",
												class: "ui-input"
											}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).payment_info.reference]])])
										]),
										createVNode("div", { class: "space-y-5" }, [createVNode("div", null, [createVNode("label", { class: "ui-label" }, [createTextVNode(" Sender Info "), createVNode("span", { class: "text-xs font-normal text-ink-500" }, "(Name, Phone, Account no etc.)")]), withDirectives(createVNode("textarea", {
											"onUpdate:modelValue": ($event) => unref(form).payment_info.sender_info = $event,
											rows: "3",
											class: "ui-input",
											placeholder: "Name, Phone, Account No..."
										}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).payment_info.sender_info]])]), createVNode("div", null, [
											createVNode("label", { class: "ui-label" }, "Upload Payment Proof / Screenshot"),
											createVNode("input", {
												type: "file",
												accept: "image/jpeg,image/png",
												onChange: onFileChange,
												class: "ui-input file:mr-4 file:cursor-pointer file:rounded-full file:border-0 file:bg-brand-600 file:px-4 file:py-1.5 file:text-sm file:font-bold file:text-white hover:file:bg-brand-700",
												required: ""
											}, null, 32),
											!unref(form).payment_info.attachment ? (openBlock(), createBlock("p", {
												key: 0,
												class: "mt-1.5 text-xs font-medium text-red-600"
											}, " Proof of payment is required (jpg/jpeg/png). ")) : createCommentVNode("", true)
										])]),
										createVNode("div", { class: "flex justify-center" }, [createVNode("button", {
											class: "ui-btn-primary px-8 py-3.5",
											disabled: unref(submitting) || !unref(canPay),
											onClick: submitPayment
										}, " Submit Payment Info ", 8, ["disabled"])])
									])], 32)
								])];
							}),
							_: 1
						}, _parent));
						_push(`</div>`);
					}
					_push(`<!--]-->`);
				}
				_push(`</div>`);
			} else _push(`<!---->`);
			_push(`<div class="flex justify-center gap-3"><button type="button" class="ui-btn-outline"><i class="far fa-arrow-left"></i> <span class="hidden md:inline">Back</span></button>`);
			_push(ssrRenderNuxtLink(NuxtLink, {
				to: "/my-registrations",
				class: "ui-btn-primary"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`My Registrations`);
					else return [createTextVNode("My Registrations")];
				}),
				_: 1
			}, _parent));
			_push(`</div></div></section><!--]-->`);
		};
	}
});
// app/pages/events/[eventId]/registrations/[registrationId]/payment.vue
var _sfc_setup = payment_vue_vue_type_script_setup_true_lang_default.setup;
payment_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/events/[eventId]/registrations/[registrationId]/payment.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var payment_default = payment_vue_vue_type_script_setup_true_lang_default;

export { payment_default as default };
//# sourceMappingURL=payment-3kPNI6Xs.mjs.map
