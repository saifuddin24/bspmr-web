import { b as useRoute, a as useRouter } from '../virtual/entry.mjs';
import { u as usePublicationStore } from './publication-Bw5iqHYh.mjs';
import { c as composables_exports } from './composables-DlwI-nmj.mjs';
import { t as toast } from './toast-CyL3Wpg9.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { P as PolicyAgreement_default } from './PolicyAgreement-BT_6c-Sq.mjs';
import { _ as _sfc_main, a as _sfc_main$1 } from './SslCommerzPaymentSection-JmD6-5L3.mjs';
import { v as defineComponent, D as ref, r as reactive, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, j as createVNode, u as unref, _ as ssrInterpolate, O as isRef, $ as includeBooleanAttr, a0 as ssrLooseContain, a1 as ssrLooseEqual, Z as ssrRenderAttr, a2 as createTextVNode, a3 as toDisplayString, a9 as withModifiers, ac as withDirectives, ad as vModelSelect, ae as vModelText, aa as openBlock, ab as createBlock, N as createCommentVNode, E as computed, X as useSSRContext } from '../_/vue.mjs';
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
import './nuxt-link-ssr-render-D8MenVSh.mjs';
import './render-list-T7RaFHiu.mjs';
import './site-content-DkZdwGcQ.mjs';

// app/pages/settings/publications/[id]/payment.vue?vue&type=script&setup=true&lang.ts
var payment_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "payment",
	__ssrInlineRender: true,
	setup(__props) {
		const route = useRoute();
		const router = useRouter();
		const publicationStore = usePublicationStore();
		const paymentTab = ref("sslcommerz");
		const loading = ref(true);
		const submitting = ref(false);
		const resubmit = ref(false);
		const pubId = ref(Number(route?.params?.id));
		const termsAccepted = ref(false);
		const refundAccepted = ref(false);
		const canPay = computed(() => termsAccepted.value && refundAccepted.value);
		const { publication, payment } = (0, composables_exports.storeToRefs)(publicationStore);
		const form = reactive({ payment_info: {
			method: "",
			reference: "",
			paid_at: (/* @__PURE__ */ new Date()).toISOString().substr(0, 10),
			amount: 0,
			sender_info: "",
			attachment: null
		} });
		const submitPayment = async () => {
			if (!publication.value) return;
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
				await publicationStore.updatePayment(pubId.value, { ...form.payment_info });
				toast.success("Payment information submitted successfully.");
				router.push(`/my-publication`);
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
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Confirm Publication Payment",
				crumbs: [
					{
						label: "Dashboard",
						to: "/dashboard"
					},
					{
						label: "My Publications",
						to: "/my-publication"
					},
					{ label: "Payment" }
				]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(BackButton_default, null, null, _parent, _scopeId));
					else return [createVNode(BackButton_default)];
				}),
				_: 1
			}, _parent));
			if (unref(loading) || unref(submitting)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (unref(publication)) {
				_push(`<div class="ui-card space-y-6 p-5 md:p-8"><dl class="grid gap-3 text-sm sm:grid-cols-2"><div><dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Title</dt><dd class="font-semibold text-ink-900">${ssrInterpolate(unref(publication).title)}</dd></div><div><dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Price</dt><dd class="font-semibold text-ink-900">${ssrInterpolate(unref(publication).price)} BDT</dd></div></dl>`);
				if (unref(payment)?.payment_info && !unref(resubmit)) _push(`<div class="space-y-4"><div class="grid gap-3 rounded-2xl border border-green-200 bg-green-50 p-4 text-sm md:grid-cols-2 md:p-5"><p class="flex gap-2"><span class="font-medium text-ink-700">Method:</span><span class="font-bold text-ink-900">${ssrInterpolate(unref(payment).payment_info.method)}</span></p><p class="flex min-w-0 gap-2"><span class="font-medium text-ink-700">Reference:</span><span class="break-all font-bold text-ink-900">${ssrInterpolate(unref(payment).payment_info.reference)}</span></p><p class="flex gap-2"><span class="font-medium text-ink-700">Paid At:</span><span class="font-bold text-ink-900">${ssrInterpolate(unref(payment).payment_info.paid_at)}</span></p><p class="flex gap-2"><span class="font-medium text-ink-700">Amount:</span><span class="font-bold text-ink-900">${ssrInterpolate(unref(payment).payment_info.amount)} BDT</span></p></div><p class="text-center font-bold text-green-700"> আপনি ইতোমধ্যে এই publication এর জন্য payment submit করেছেন। যদি আবার submit করতে চান নিচের বাটনে ক্লিক করুন। </p><div class="flex justify-center"><button type="button" class="ui-btn-outline">Resubmit</button></div></div>`);
				else if (!unref(publication).payment_info || unref(resubmit)) {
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
								"payable-type": "publication",
								"payable-id": unref(pubId),
								amount: unref(form).payment_info.amount,
								disabled: !unref(canPay)
							}, null, _parent, _scopeId));
							else return [createVNode(_sfc_main, {
								"payable-type": "publication",
								"payable-id": unref(pubId),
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
								_push(`<div class="space-y-4"${_scopeId}><div class="rounded-2xl border border-pink-200 bg-pink-50 p-4 text-ink-800 md:p-5"${_scopeId}><h4 class="font-bold text-ink-950"${_scopeId}>bKash Transfer (1.85% charge applies)</h4><hr class="my-2 border-pink-200"${_scopeId}><p class="text-sm"${_scopeId}><strong${_scopeId}>Account No: </strong><b class="text-lg tracking-widest text-pink-700"${_scopeId}>01754027178</b></p><p class="text-sm"${_scopeId}><strong${_scopeId}>Account Type:</strong> Personal</p><p class="text-sm"${_scopeId}><strong${_scopeId}>Transfer Type:</strong> Send Money</p></div><div class="rounded-2xl border border-green-200 bg-green-50 p-4 text-ink-800 md:p-5"${_scopeId}><h4 class="font-bold text-ink-950"${_scopeId}>Bank Transfer</h4><hr class="my-2 border-green-200"${_scopeId}><p class="text-sm"${_scopeId}><strong${_scopeId}>Bank Name:</strong> Pubali Bank Limited</p><p class="text-sm"${_scopeId}><strong${_scopeId}>Account No: </strong><b class="text-lg tracking-widest text-green-700"${_scopeId}>0947901042469</b></p><p class="text-sm"${_scopeId}><strong${_scopeId}>Account Name:</strong> Bangladesh Society of Physical Medicine and Rehabilitation </p><p class="text-sm"${_scopeId}><strong${_scopeId}>Branch:</strong> Shahbag Avenue</p><p class="text-sm"${_scopeId}><strong${_scopeId}>Routing No:</strong> 175276222</p></div><div class="rounded-2xl border border-ink-100 bg-ink-50 p-4 text-ink-800 md:p-5"${_scopeId}><h4 class="font-bold text-ink-950"${_scopeId}>Cash Payment</h4><hr class="my-2 border-ink-200"${_scopeId}><p class="text-sm leading-relaxed"${_scopeId}> সোসাইটির দায়িত্বপ্রাপ্ত ব্যক্তির কাছে সরাসরি ${ssrInterpolate(Number(unref(form).payment_info.amount).toLocaleString("bn-BD"))} টাকা ক্যাশ দিয়ে রসিদ সংগ্রহ করতে হবে এবং তা upload করতে হবে। </p></div><p class="text-center text-sm font-medium leading-relaxed text-brand-700"${_scopeId}> উপরে উল্লেখিত যে কোন মাধ্যমে <b${_scopeId}>${ssrInterpolate(Number(unref(form).payment_info.amount).toLocaleString("bn-BD"))}</b> টাকা (বিকাশ হলে <b${_scopeId}>১.৮৫ %</b> চার্জসহ মোট <b${_scopeId}>${ssrInterpolate(Number((unref(form).payment_info.amount + unref(form).payment_info.amount * .0185).toFixed(0)).toLocaleString("bn-BD"))}</b> টাকা) পাঠিয়ে, রিসিট/স্ক্রিনশটসহ নিচের ফরমটি সাবমিট করুন। </p><form class="grid gap-4 border-t border-ink-100 pt-5"${_scopeId}><div class="grid gap-4 md:grid-cols-2"${_scopeId}><div${_scopeId}><label for="pp-method" class="ui-label"${_scopeId}>Payment Method</label><select id="pp-method" class="ui-input" required${_scopeId}><option value=""${includeBooleanAttr(Array.isArray(unref(form).payment_info.method) ? ssrLooseContain(unref(form).payment_info.method, "") : ssrLooseEqual(unref(form).payment_info.method, "")) ? " selected" : ""}${_scopeId}>Select</option><option value="bKash Transfer"${includeBooleanAttr(Array.isArray(unref(form).payment_info.method) ? ssrLooseContain(unref(form).payment_info.method, "bKash Transfer") : ssrLooseEqual(unref(form).payment_info.method, "bKash Transfer")) ? " selected" : ""}${_scopeId}>bKash Transfer</option><option value="Bank Transfer"${includeBooleanAttr(Array.isArray(unref(form).payment_info.method) ? ssrLooseContain(unref(form).payment_info.method, "Bank Transfer") : ssrLooseEqual(unref(form).payment_info.method, "Bank Transfer")) ? " selected" : ""}${_scopeId}>Bank Transfer</option><option value="Cash payment"${includeBooleanAttr(Array.isArray(unref(form).payment_info.method) ? ssrLooseContain(unref(form).payment_info.method, "Cash payment") : ssrLooseEqual(unref(form).payment_info.method, "Cash payment")) ? " selected" : ""}${_scopeId}>Cash payment</option></select></div><div${_scopeId}><label for="pp-date" class="ui-label"${_scopeId}>Payment Date</label><input id="pp-date"${ssrRenderAttr("value", unref(form).payment_info.paid_at)} type="date" class="ui-input"${_scopeId}></div><div${_scopeId}><label for="pp-amount" class="ui-label"${_scopeId}>Amount Paid</label><input id="pp-amount"${ssrRenderAttr("value", unref(form).payment_info.amount)} type="number" disabled class="ui-input"${_scopeId}></div><div${_scopeId}><label for="pp-ref" class="ui-label"${_scopeId}>Transaction ID / Receipt No.</label><input id="pp-ref"${ssrRenderAttr("value", unref(form).payment_info.reference)} type="text" class="ui-input"${_scopeId}></div></div><div${_scopeId}><label for="pp-sender" class="ui-label"${_scopeId}> Sender Info <span class="text-xs font-normal text-ink-600"${_scopeId}>(Name, Phone, Account no etc.)</span></label><textarea id="pp-sender" rows="3" class="ui-input" placeholder="Name, Phone, Account No..."${_scopeId}>${ssrInterpolate(unref(form).payment_info.sender_info)}</textarea></div><div${_scopeId}><label for="pp-proof" class="ui-label"${_scopeId}>Upload Payment Proof / Screenshot</label><input id="pp-proof" type="file" accept="image/jpeg,image/png" class="ui-input" required${_scopeId}>`);
								if (!unref(form).payment_info.attachment) _push(`<p class="mt-1 text-xs font-semibold text-brand-700"${_scopeId}> Proof of payment is required (jpg/jpeg/png). </p>`);
								else _push(`<!---->`);
								_push(`</div><div class="flex justify-center"${_scopeId}><button type="submit" class="ui-btn-primary px-8"${includeBooleanAttr(unref(submitting) || !unref(canPay)) ? " disabled" : ""}${_scopeId}> Submit Payment Info </button></div></form></div>`);
							} else return [createVNode("div", { class: "space-y-4" }, [
								createVNode("div", { class: "rounded-2xl border border-pink-200 bg-pink-50 p-4 text-ink-800 md:p-5" }, [
									createVNode("h4", { class: "font-bold text-ink-950" }, "bKash Transfer (1.85% charge applies)"),
									createVNode("hr", { class: "my-2 border-pink-200" }),
									createVNode("p", { class: "text-sm" }, [createVNode("strong", null, "Account No: "), createVNode("b", { class: "text-lg tracking-widest text-pink-700" }, "01754027178")]),
									createVNode("p", { class: "text-sm" }, [createVNode("strong", null, "Account Type:"), createTextVNode(" Personal")]),
									createVNode("p", { class: "text-sm" }, [createVNode("strong", null, "Transfer Type:"), createTextVNode(" Send Money")])
								]),
								createVNode("div", { class: "rounded-2xl border border-green-200 bg-green-50 p-4 text-ink-800 md:p-5" }, [
									createVNode("h4", { class: "font-bold text-ink-950" }, "Bank Transfer"),
									createVNode("hr", { class: "my-2 border-green-200" }),
									createVNode("p", { class: "text-sm" }, [createVNode("strong", null, "Bank Name:"), createTextVNode(" Pubali Bank Limited")]),
									createVNode("p", { class: "text-sm" }, [createVNode("strong", null, "Account No: "), createVNode("b", { class: "text-lg tracking-widest text-green-700" }, "0947901042469")]),
									createVNode("p", { class: "text-sm" }, [createVNode("strong", null, "Account Name:"), createTextVNode(" Bangladesh Society of Physical Medicine and Rehabilitation ")]),
									createVNode("p", { class: "text-sm" }, [createVNode("strong", null, "Branch:"), createTextVNode(" Shahbag Avenue")]),
									createVNode("p", { class: "text-sm" }, [createVNode("strong", null, "Routing No:"), createTextVNode(" 175276222")])
								]),
								createVNode("div", { class: "rounded-2xl border border-ink-100 bg-ink-50 p-4 text-ink-800 md:p-5" }, [
									createVNode("h4", { class: "font-bold text-ink-950" }, "Cash Payment"),
									createVNode("hr", { class: "my-2 border-ink-200" }),
									createVNode("p", { class: "text-sm leading-relaxed" }, " সোসাইটির দায়িত্বপ্রাপ্ত ব্যক্তির কাছে সরাসরি " + toDisplayString(Number(unref(form).payment_info.amount).toLocaleString("bn-BD")) + " টাকা ক্যাশ দিয়ে রসিদ সংগ্রহ করতে হবে এবং তা upload করতে হবে। ", 1)
								]),
								createVNode("p", { class: "text-center text-sm font-medium leading-relaxed text-brand-700" }, [
									createTextVNode(" উপরে উল্লেখিত যে কোন মাধ্যমে "),
									createVNode("b", null, toDisplayString(Number(unref(form).payment_info.amount).toLocaleString("bn-BD")), 1),
									createTextVNode(" টাকা (বিকাশ হলে "),
									createVNode("b", null, "১.৮৫ %"),
									createTextVNode(" চার্জসহ মোট "),
									createVNode("b", null, toDisplayString(Number((unref(form).payment_info.amount + unref(form).payment_info.amount * .0185).toFixed(0)).toLocaleString("bn-BD")), 1),
									createTextVNode(" টাকা) পাঠিয়ে, রিসিট/স্ক্রিনশটসহ নিচের ফরমটি সাবমিট করুন। ")
								]),
								createVNode("form", {
									class: "grid gap-4 border-t border-ink-100 pt-5",
									onSubmit: withModifiers(submitPayment, ["prevent"])
								}, [
									createVNode("div", { class: "grid gap-4 md:grid-cols-2" }, [
										createVNode("div", null, [createVNode("label", {
											for: "pp-method",
											class: "ui-label"
										}, "Payment Method"), withDirectives(createVNode("select", {
											id: "pp-method",
											"onUpdate:modelValue": ($event) => unref(form).payment_info.method = $event,
											class: "ui-input",
											required: ""
										}, [
											createVNode("option", { value: "" }, "Select"),
											createVNode("option", { value: "bKash Transfer" }, "bKash Transfer"),
											createVNode("option", { value: "Bank Transfer" }, "Bank Transfer"),
											createVNode("option", { value: "Cash payment" }, "Cash payment")
										], 8, ["onUpdate:modelValue"]), [[vModelSelect, unref(form).payment_info.method]])]),
										createVNode("div", null, [createVNode("label", {
											for: "pp-date",
											class: "ui-label"
										}, "Payment Date"), withDirectives(createVNode("input", {
											id: "pp-date",
											"onUpdate:modelValue": ($event) => unref(form).payment_info.paid_at = $event,
											type: "date",
											class: "ui-input"
										}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).payment_info.paid_at]])]),
										createVNode("div", null, [createVNode("label", {
											for: "pp-amount",
											class: "ui-label"
										}, "Amount Paid"), createVNode("input", {
											id: "pp-amount",
											value: unref(form).payment_info.amount,
											type: "number",
											disabled: "",
											class: "ui-input"
										}, null, 8, ["value"])]),
										createVNode("div", null, [createVNode("label", {
											for: "pp-ref",
											class: "ui-label"
										}, "Transaction ID / Receipt No."), withDirectives(createVNode("input", {
											id: "pp-ref",
											"onUpdate:modelValue": ($event) => unref(form).payment_info.reference = $event,
											type: "text",
											class: "ui-input"
										}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).payment_info.reference]])])
									]),
									createVNode("div", null, [createVNode("label", {
										for: "pp-sender",
										class: "ui-label"
									}, [createTextVNode(" Sender Info "), createVNode("span", { class: "text-xs font-normal text-ink-600" }, "(Name, Phone, Account no etc.)")]), withDirectives(createVNode("textarea", {
										id: "pp-sender",
										"onUpdate:modelValue": ($event) => unref(form).payment_info.sender_info = $event,
										rows: "3",
										class: "ui-input",
										placeholder: "Name, Phone, Account No..."
									}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).payment_info.sender_info]])]),
									createVNode("div", null, [
										createVNode("label", {
											for: "pp-proof",
											class: "ui-label"
										}, "Upload Payment Proof / Screenshot"),
										createVNode("input", {
											id: "pp-proof",
											type: "file",
											accept: "image/jpeg,image/png",
											class: "ui-input",
											required: "",
											onChange: onFileChange
										}, null, 32),
										!unref(form).payment_info.attachment ? (openBlock(), createBlock("p", {
											key: 0,
											class: "mt-1 text-xs font-semibold text-brand-700"
										}, " Proof of payment is required (jpg/jpeg/png). ")) : createCommentVNode("", true)
									]),
									createVNode("div", { class: "flex justify-center" }, [createVNode("button", {
										type: "submit",
										class: "ui-btn-primary px-8",
										disabled: unref(submitting) || !unref(canPay)
									}, " Submit Payment Info ", 8, ["disabled"])])
								], 32)
							])];
						}),
						_: 1
					}, _parent));
					_push(`</div>`);
				} else _push(`<!---->`);
				_push(`</div>`);
			} else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
// app/pages/settings/publications/[id]/payment.vue
var _sfc_setup = payment_vue_vue_type_script_setup_true_lang_default.setup;
payment_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/settings/publications/[id]/payment.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var payment_default = payment_vue_vue_type_script_setup_true_lang_default;

export { payment_default as default };
//# sourceMappingURL=payment-D96_ZazB.mjs.map
