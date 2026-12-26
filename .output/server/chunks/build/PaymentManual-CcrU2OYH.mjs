import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, _ as ssrInterpolate, $ as includeBooleanAttr, a0 as ssrLooseContain, a1 as ssrLooseEqual, Z as ssrRenderAttr, X as useSSRContext } from '../_/vue.mjs';

// app/components/member/PaymentManual.vue?vue&type=script&setup=true&lang.ts
var PaymentManual_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "PaymentManual",
	__ssrInlineRender: true,
	props: {
		form: {},
		submitting: { type: Boolean },
		canPay: { type: Boolean }
	},
	emits: ["file-change", "submit"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-4" }, _attrs))}><div class="rounded-2xl border border-pink-200 bg-pink-50 p-4 text-ink-800 md:p-5"><h4 class="font-bold text-ink-950">bKash Transfer (1.85% charge applies)</h4><hr class="my-2 border-pink-200"><p class="text-sm"><strong>Account No: </strong><b class="text-lg tracking-widest text-pink-700">01754027178</b></p><p class="text-sm"><strong>Account Type:</strong> Personal</p><p class="text-sm"><strong>Transfer Type:</strong> Send Money</p></div><div class="rounded-2xl border border-green-200 bg-green-50 p-4 text-ink-800 md:p-5"><h4 class="font-bold text-ink-950">Bank Transfer</h4><hr class="my-2 border-green-200"><p class="text-sm"><strong>Bank Name:</strong> Pubali Bank Limited</p><p class="text-sm"><strong>Account No: </strong><b class="text-lg tracking-widest text-green-700">0947901042469</b></p><p class="text-sm"><strong>Account Name:</strong> Bangladesh Society of Physical Medicine and Rehabilitation </p><p class="text-sm"><strong>Branch:</strong> Shahbag Avenue</p><p class="text-sm"><strong>Routing No:</strong> 175276222</p></div><div class="rounded-2xl border border-ink-100 bg-ink-50 p-4 text-ink-800 md:p-5"><h4 class="font-bold text-ink-950">Cash Payment</h4><hr class="my-2 border-ink-200"><p class="text-sm leading-relaxed"> সোসাইটির দায়িত্বপ্রাপ্ত অর্থ সম্পাদক বা অফিস সম্পাদক বা দায়িত্বপ্রাপ্ত অন্য কোন ব্যক্তির নিকট সরাসরি ${ssrInterpolate(Number(props.form.amount).toLocaleString("bn-BD"))} টাকা ক্যাশ দিয়ে মানি রিসিট সংগ্রহ করে, তা আপলোড করতে হবে। </p></div><p class="text-center text-sm font-medium leading-relaxed text-brand-700"> উপরে উল্লেখিত যে কোন মাধ্যমে <b>${ssrInterpolate(Number(props.form.amount).toLocaleString("bn-BD"))}</b> টাকা (বিকাশ হলে <b>১.৮৫ %</b> চার্জসহ মোট <b>${ssrInterpolate(Number((props.form.amount + props.form.amount * .0185).toFixed(0)).toLocaleString("bn-BD"))}</b> টাকা) পাঠিয়ে, রিসিট/স্ক্রিনশটসহ নিচের ফরমটি সাবমিট করুন। </p><div class="grid gap-4"><div class="grid gap-4 md:grid-cols-2"><div><label class="ui-label">Payment Method</label><select class="ui-input" required><option value=""${includeBooleanAttr(Array.isArray(props.form.method) ? ssrLooseContain(props.form.method, "") : ssrLooseEqual(props.form.method, "")) ? " selected" : ""}>Select</option><option value="bKash Transfer"${includeBooleanAttr(Array.isArray(props.form.method) ? ssrLooseContain(props.form.method, "bKash Transfer") : ssrLooseEqual(props.form.method, "bKash Transfer")) ? " selected" : ""}>bKash Transfer</option><option value="Bank Transfer"${includeBooleanAttr(Array.isArray(props.form.method) ? ssrLooseContain(props.form.method, "Bank Transfer") : ssrLooseEqual(props.form.method, "Bank Transfer")) ? " selected" : ""}>Bank Transfer</option><option value="Cash payment"${includeBooleanAttr(Array.isArray(props.form.method) ? ssrLooseContain(props.form.method, "Cash payment") : ssrLooseEqual(props.form.method, "Cash payment")) ? " selected" : ""}>Cash payment</option></select></div><div><label class="ui-label">Payment Date</label><input${ssrRenderAttr("value", props.form.paid_at)} type="date" class="ui-input"></div><div><label class="ui-label">Amount Paid</label><input${ssrRenderAttr("value", props.form.amount)} type="number" disabled class="ui-input"></div><div><label class="ui-label">Transaction ID / Scroll &amp; Batch / Receipt No.</label><input${ssrRenderAttr("value", props.form.reference)} type="text" class="ui-input"></div></div><div><label class="ui-label"> Sender Info <span class="text-xs font-normal text-ink-600">(Name, Phone, Account no etc.)</span></label><textarea rows="3" class="ui-input" placeholder="Name, Phone, Account No...">${ssrInterpolate(props.form.sender_info)}</textarea></div><div><label class="ui-label">Upload Payment Proof / Screenshot</label><input type="file" accept="image/jpeg,image/png" class="ui-input" required>`);
			if (!props.form.attachment) _push(`<p class="mt-1 text-xs font-semibold text-brand-700"> Proof of payment is required (jpg/jpeg/png). </p>`);
			else _push(`<!---->`);
			_push(`</div><div class="flex justify-center"><button type="button" class="ui-btn-primary px-8"${includeBooleanAttr(props.submitting || !props.canPay) ? " disabled" : ""}>${ssrInterpolate(props.submitting ? "Submitting..." : "Submit Payment Info")}</button></div></div></div>`);
		};
	}
});
// app/components/member/PaymentManual.vue
var _sfc_setup = PaymentManual_vue_vue_type_script_setup_true_lang_default.setup;
PaymentManual_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/member/PaymentManual.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var PaymentManual_default = Object.assign(PaymentManual_vue_vue_type_script_setup_true_lang_default, { __name: "MemberPaymentManual" });

export { PaymentManual_default as P };
//# sourceMappingURL=PaymentManual-CcrU2OYH.mjs.map
