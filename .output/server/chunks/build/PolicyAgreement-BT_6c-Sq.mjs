import { u as useSiteContentStore } from './site-content-DkZdwGcQ.mjs';
import { d as useAsyncData } from '../virtual/entry.mjs';
import { v as defineComponent, w as withAsyncContext, x as ssrRenderAttrs, q as mergeProps, $ as includeBooleanAttr, af as ssrRenderTeleport, u as unref, _ as ssrInterpolate, D as ref, E as computed, X as useSSRContext } from '../_/vue.mjs';

// app/components/payment/PolicyAgreement.vue?vue&type=script&setup=true&lang.ts
var defaultRefundPolicy = "<p>Refunds will be processed within 7 to 10 working days after approval.</p>";
var defaultTerms = "<p>Please read and accept the terms and conditions before making payment.</p>";
var PolicyAgreement_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "PolicyAgreement",
	__ssrInlineRender: true,
	props: {
		termsAccepted: {
			type: Boolean,
			default: false
		},
		refundAccepted: {
			type: Boolean,
			default: false
		}
	},
	emits: ["update:termsAccepted", "update:refundAccepted"],
	async setup(__props, { emit: __emit }) {
		let __temp, __restore;
		const props = __props;
		const siteContentStore = useSiteContentStore();
		const { data: siteContent } = ([__temp, __restore] = withAsyncContext(() => useAsyncData("payment-policy-content", () => siteContentStore.fetchSiteContent())), __temp = await __temp, __restore(), __temp);
		const activePolicy = ref(null);
		const modalTitle = computed(() => activePolicy.value === "refund" ? "Return and Refund Policy" : "Terms and Conditions");
		const modalContent = computed(() => activePolicy.value === "refund" ? siteContent.value?.return_refund_policy || defaultRefundPolicy : siteContent.value?.terms_conditions || defaultTerms);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-3 border-t border-dashed border-ink-200 pt-5" }, _attrs))}><label class="flex items-start gap-3 text-sm text-ink-800"><input type="checkbox" class="mt-0.5 size-4 accent-brand-600"${includeBooleanAttr(props.refundAccepted) ? " checked" : ""}><span> I agree to the <button type="button" class="font-semibold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800"> Return and Refund Policy </button></span></label><label class="flex items-start gap-3 text-sm text-ink-800"><input type="checkbox" class="mt-0.5 size-4 accent-brand-600"${includeBooleanAttr(props.termsAccepted) ? " checked" : ""}><span> I agree to the <button type="button" class="font-semibold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800"> Terms and Conditions </button></span></label>`);
			ssrRenderTeleport(_push, (_push) => {
				if (unref(activePolicy)) _push(`<div class="fixed inset-0 z-[100] flex items-center justify-center bg-ink-950/60 px-4 backdrop-blur-xs"><div class="flex h-[80vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"><div class="bg-ink-900 px-5 py-4 text-center text-lg font-bold text-white">${ssrInterpolate(unref(modalTitle))}</div><div class="flex-1 overflow-y-auto p-5 md:p-6"><div class="prose-bspmr">${unref(modalContent) ?? ""}</div></div><div class="flex justify-end border-t border-ink-100 bg-white p-4"><button type="button" class="ui-btn-primary"> I accept </button></div></div></div>`);
				else _push(`<!---->`);
			}, "body", false, _parent);
			_push(`</div>`);
		};
	}
});
// app/components/payment/PolicyAgreement.vue
var _sfc_setup = PolicyAgreement_vue_vue_type_script_setup_true_lang_default.setup;
PolicyAgreement_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/payment/PolicyAgreement.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var PolicyAgreement_default = Object.assign(PolicyAgreement_vue_vue_type_script_setup_true_lang_default, { __name: "PaymentPolicyAgreement" });

export { PolicyAgreement_default as P };
//# sourceMappingURL=PolicyAgreement-BT_6c-Sq.mjs.map
