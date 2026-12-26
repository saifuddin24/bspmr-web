import { d as useAsyncData } from '../virtual/entry.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { storeToRefs } from 'pinia';
import { u as usePaymentStore } from './payment-D0nj7Nd-.mjs';
import { v as defineComponent, w as withAsyncContext, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, _ as ssrInterpolate, u as unref, a7 as ssrRenderClass, D as ref, E as computed, Z as ssrRenderAttr, $ as includeBooleanAttr, X as useSSRContext } from '../_/vue.mjs';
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
import './nuxt-link-ssr-render-D8MenVSh.mjs';

// app/components/my-payment/InvoiceModal.vue?vue&type=script&setup=true&lang.ts
var InvoiceModal_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "InvoiceModal",
	__ssrInlineRender: true,
	props: {
		open: {
			type: Boolean,
			default: false
		},
		invoice: {
			type: Object,
			default: null
		},
		loading: {
			type: Boolean,
			default: false
		}
	},
	emits: ["update:open", "close"],
	setup(__props, { emit: __emit }) {
		const fmtAmount = (amt, cur) => {
			const n = Number(amt || 0);
			const currency = (cur || "BDT").toUpperCase();
			return `${currency === "BDT" ? "৳" : currency + " "} ${n.toLocaleString("en-BD", { maximumFractionDigits: 2 })}`;
		};
		const logoSrc = "/logo.png";
		return (_ctx, _push, _parent, _attrs) => {
			if (__props.open) {
				_push(`<div${ssrRenderAttrs(mergeProps({
					class: "fixed inset-0 z-50 flex items-center justify-center bg-ink-950/60 p-4 backdrop-blur-xs",
					role: "dialog",
					"aria-modal": "true"
				}, _attrs))}><div class="flex max-h-[92vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl bg-white shadow-xl"><div class="flex items-center justify-between border-b border-ink-100 px-5 py-4"><h3 class="text-lg font-extrabold text-ink-900"> Invoice ${ssrInterpolate(__props.invoice?.invoice_no ? `#${__props.invoice.invoice_no}` : "")}</h3><button type="button" aria-label="Close" class="flex size-9 items-center justify-center rounded-full text-ink-500 transition-colors hover:bg-ink-50 hover:text-ink-900"><i class="far fa-times"></i></button></div><div class="overflow-y-auto">`);
				if (__props.loading) _push(`<div class="py-10 text-center text-ink-500">Loading invoice...</div>`);
				else if (__props.invoice) {
					_push(`<div class="space-y-4 bg-white p-5"><div class="flex items-center justify-between gap-3 border-b border-ink-100 pb-3"><div class="flex items-center gap-3"><img id="invoice-logo"${ssrRenderAttr("src", unref(logoSrc))} crossOrigin="anonymous" alt="Organization Logo" class="h-16 w-auto"><div><div class="text-lg font-extrabold text-ink-900">Invoice</div><div class="text-sm text-ink-500">${ssrInterpolate(__props.invoice?.invoice_no ? `#${__props.invoice.invoice_no}` : "")}</div></div></div><div class="text-right"><div class="text-lg font-extrabold text-ink-900">Reg No</div><div>`);
					if (__props.invoice.reg_no) _push(`<span class="text-sm text-ink-500">${ssrInterpolate(__props.invoice.reg_no)}</span>`);
					else _push(`<!---->`);
					if (__props.invoice.member_id) _push(`<span class="text-sm text-ink-500"> MEM-${ssrInterpolate(__props.invoice.member_id)}</span>`);
					else _push(`<!---->`);
					_push(`</div></div></div><div class="grid gap-3 md:grid-cols-2"><div><div class="text-xs font-semibold uppercase text-ink-500">Type</div><div class="font-semibold text-ink-900">${ssrInterpolate(__props.invoice.type)}</div></div><div><div class="text-xs font-semibold uppercase text-ink-500">Paid Date</div><div class="font-semibold text-ink-900">${ssrInterpolate(new Date(__props.invoice.paid_at).toLocaleDateString("en-GB"))}</div></div><div><div class="text-xs font-semibold uppercase text-ink-500">Amount</div><div class="font-extrabold text-green-700">${ssrInterpolate(fmtAmount(__props.invoice.amount, __props.invoice.currency))}</div></div><div><div class="text-xs font-semibold uppercase text-ink-500">Method / Reference</div><div class="break-all font-semibold text-ink-900">${ssrInterpolate(__props.invoice.method || "N/A")} `);
					if (__props.invoice.reference) _push(`<span> — ${ssrInterpolate(__props.invoice.reference)}</span>`);
					else _push(`<!---->`);
					_push(`</div></div></div><div><div class="mb-1 text-xs font-semibold uppercase text-ink-500">Payer</div><div class="font-semibold text-ink-900">${ssrInterpolate(__props.invoice.user?.name)} — ${ssrInterpolate(__props.invoice.user?.phone)}</div><div class="text-sm text-ink-500">${ssrInterpolate(__props.invoice.member_type ? `Member: ${__props.invoice.member_type}` : "")}</div></div>`);
					if (__props.invoice.type === "EventRegistration") _push(`<div><div class="mb-1 text-xs font-semibold uppercase text-ink-500">Event</div><div class="font-semibold text-ink-900">${ssrInterpolate(__props.invoice.payable?.event?.name || "Event")}</div><div class="text-sm text-ink-500">Category: ${ssrInterpolate(__props.invoice.payable?.category?.name || "-")}</div></div>`);
					else _push(`<div class="rounded-xl border border-ink-100 bg-ink-50 p-3"><div class="mb-1 text-xs font-semibold uppercase text-ink-500">Membership</div><div class="font-semibold text-ink-900">${ssrInterpolate(__props.invoice.payable?.member_type || "Membership")}</div><div class="text-sm text-ink-500">LM No: ${ssrInterpolate(__props.invoice.payable?.lm_no || "-")}</div></div>`);
					_push(`</div>`);
				} else _push(`<div class="py-10 text-center text-ink-500">Invoice not found</div>`);
				_push(`</div><div class="flex justify-end gap-2 border-t border-ink-100 px-5 py-3"><button type="button" class="ui-btn-primary"${includeBooleanAttr(__props.loading || !__props.invoice) ? " disabled" : ""}><i class="fas fa-download"></i> Save Photo </button><button type="button" class="ui-btn-outline">Close</button></div></div></div>`);
			} else _push(`<!---->`);
		};
	}
});
// app/components/my-payment/InvoiceModal.vue
var _sfc_setup$1 = InvoiceModal_vue_vue_type_script_setup_true_lang_default.setup;
InvoiceModal_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/my-payment/InvoiceModal.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var InvoiceModal_default = Object.assign(InvoiceModal_vue_vue_type_script_setup_true_lang_default, { __name: "MyPaymentInvoiceModal" });
// app/pages/my-payments/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const paymentStore = usePaymentStore();
		const { myPayments, loadingMy, errorMy, currentInvoice, loadingInvoice } = storeToRefs(paymentStore);
		const showInvoice = ref(false);
		[__temp, __restore] = withAsyncContext(async () => useAsyncData("my-payments", async () => {
			await paymentStore.fetchMyPayments();
			return myPayments.value;
		})), await __temp, __restore();
		const fmtAmount = (amt, cur) => {
			const n = Number(amt || 0);
			const currency = (cur || "BDT").toUpperCase();
			return `${currency === "BDT" ? "৳" : currency + " "} ${n.toLocaleString("en-BD", { maximumFractionDigits: 2 })}`;
		};
		const closeInvoice = () => {
			showInvoice.value = false;
			paymentStore.resetInvoice();
		};
		const totalPaid = computed(() => {
			const sum = (myPayments.value || []).reduce((acc, p) => acc + Number(p.amount || 0), 0);
			return fmtAmount(sum, myPayments.value?.[0]?.currency || "BDT");
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "My Payments",
				subtitle: "Your payment history and invoices.",
				crumbs: [{
					label: "Dashboard",
					to: "/dashboard"
				}, { label: "My Payments" }]
			}, null, _parent));
			_push(`<div class="grid gap-4 md:grid-cols-2"><div class="ui-card p-5"><div class="text-xs font-bold uppercase tracking-wide text-ink-500">Total Payments</div><div class="mt-1 text-3xl font-extrabold text-ink-900">${ssrInterpolate(unref(myPayments)?.length || 0)}</div></div><div class="ui-card p-5"><div class="text-xs font-bold uppercase tracking-wide text-ink-500">Total Amount</div><div class="mt-1 text-3xl font-extrabold text-ink-900">${ssrInterpolate(totalPaid.value)}</div></div></div>`);
			if (unref(errorMy)) _push(ssrRenderComponent(UiEmpty_default, {
				tone: "error",
				icon: "fa-exclamation-triangle",
				message: String(unref(errorMy))
			}, null, _parent));
			else _push(`<!---->`);
			if (unref(loadingMy)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (unref(myPayments) && unref(myPayments).length) {
				_push(`<!--[--><div class="ui-card hidden overflow-x-auto md:block"><table class="min-w-full text-sm"><thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600"><tr><th class="px-4 py-3 text-left">#</th><th class="px-4 py-3 text-left">Type</th><th class="px-4 py-3 text-left">Details</th><th class="px-4 py-3 text-left">Amount</th><th class="px-4 py-3 text-left">Method</th><th class="px-4 py-3 text-left">Reference</th><th class="whitespace-nowrap px-4 py-3 text-left">Paid At</th><th class="px-4 py-3 text-center">Actions</th></tr></thead><tbody><!--[-->`);
				ssrRenderList(unref(myPayments), (p, idx) => {
					_push(`<tr class="border-t border-ink-100 hover:bg-ink-50"><td class="px-4 py-3 text-ink-600">${ssrInterpolate(idx + 1)}</td><td class="px-4 py-3"><span class="${ssrRenderClass([p.type === "EventRegistration" ? "bg-brand-50 text-brand-700" : "bg-green-50 text-green-700", "inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold"])}"><i class="${ssrRenderClass([p.type === "EventRegistration" ? "fa-ticket" : "fa-id-card", "fas"])}"></i> ${ssrInterpolate(p.type)}</span><div class="pt-1 text-center text-sm text-ink-600">`);
					if (p.reg_no) _push(`<span>${ssrInterpolate(p.reg_no)}</span>`);
					else _push(`<!---->`);
					if (p.member_id) _push(`<span>MEM-${ssrInterpolate(p.member_id)}</span>`);
					else _push(`<!---->`);
					_push(`</div></td><td class="px-4 py-3">`);
					if (p.type === "EventRegistration") _push(`<div><div class="font-semibold text-ink-900">${ssrInterpolate(p.event?.name || "Event")}</div><div class="text-xs text-ink-500">${ssrInterpolate(p.user?.name)} — ${ssrInterpolate(p.user?.phone)}</div></div>`);
					else _push(`<div><div class="font-semibold text-ink-900">Membership</div><div class="text-xs text-ink-500">${ssrInterpolate(p.member_type || "N/A")}</div></div>`);
					_push(`</td><td class="whitespace-nowrap px-4 py-3"><span class="font-bold text-green-700">${ssrInterpolate(fmtAmount(p.amount, p.currency))}</span></td><td class="px-4 py-3"><span class="inline-block rounded-md bg-ink-100 px-2 py-1 text-xs font-bold uppercase tracking-wide text-ink-700">${ssrInterpolate(p.method || "N/A")}</span></td><td class="px-4 py-3"><div class="flex items-center gap-2"><span class="truncate">${ssrInterpolate(p.reference || "-")}</span>`);
					if (p.reference) _push(`<button type="button" class="flex size-8 shrink-0 items-center justify-center rounded-full border border-ink-200 text-ink-600 transition-colors hover:border-brand-600 hover:text-brand-600" title="Copy" aria-label="Copy reference"><i class="far fa-copy"></i></button>`);
					else _push(`<!---->`);
					_push(`</div></td><td class="whitespace-nowrap px-4 py-3">${ssrInterpolate(p.paid_at || "-")}</td><td class="px-4 py-3 text-center"><button type="button" class="ui-btn-primary whitespace-nowrap px-4 py-2 text-xs"><i class="fas fa-file-invoice"></i> View Invoice </button></td></tr>`);
				});
				_push(`<!--]--></tbody></table></div><div class="space-y-3 md:hidden"><!--[-->`);
				ssrRenderList(unref(myPayments), (p) => {
					_push(`<div class="ui-card p-4"><div class="flex items-start justify-between gap-3"><span class="${ssrRenderClass([p.type === "EventRegistration" ? "bg-brand-50 text-brand-700" : "bg-green-50 text-green-700", "inline-flex items-center gap-2 rounded-full px-2.5 py-1 text-xs font-bold"])}"><i class="${ssrRenderClass([p.type === "EventRegistration" ? "fa-ticket" : "fa-id-card", "fas"])}"></i> ${ssrInterpolate(p.type)}</span><div class="text-right"><div class="text-xs text-ink-500">Amount</div><div class="font-extrabold text-green-700">${ssrInterpolate(fmtAmount(p.amount, p.currency))}</div></div></div><div class="mt-3">`);
					if (p.type === "EventRegistration") _push(`<div><div class="font-semibold text-ink-900">${ssrInterpolate(p.event?.name || "Event")}</div><div class="text-xs text-ink-500">${ssrInterpolate(p.user?.name)} — ${ssrInterpolate(p.user?.phone)}</div></div>`);
					else _push(`<div><div class="font-semibold text-ink-900">Membership</div><div class="text-xs text-ink-500">${ssrInterpolate(p.member_type || "N/A")}</div></div>`);
					_push(`</div><div class="mt-3 grid grid-cols-2 gap-3 text-sm"><div class="rounded-xl bg-ink-50 px-3 py-2"><div class="text-[11px] font-semibold uppercase text-ink-500">Method</div><div class="font-semibold uppercase text-ink-900">${ssrInterpolate(p.method || "N/A")}</div></div><div class="rounded-xl bg-ink-50 px-3 py-2"><div class="text-[11px] font-semibold uppercase text-ink-500">Paid At</div><div class="font-semibold text-ink-900">${ssrInterpolate(p.paid_at || "-")}</div></div></div><div class="mt-3 flex items-center justify-between gap-2"><div class="flex min-w-0 items-center gap-2 text-sm"><span class="text-ink-500">Ref:</span><span class="max-w-[160px] truncate">${ssrInterpolate(p.reference || "-")}</span>`);
					if (p.reference) _push(`<button type="button" class="flex size-8 shrink-0 items-center justify-center rounded-full border border-ink-200 text-ink-600 transition-colors hover:border-brand-600 hover:text-brand-600" title="Copy" aria-label="Copy reference"><i class="far fa-copy"></i></button>`);
					else _push(`<!---->`);
					_push(`</div></div><div class="mt-3 flex justify-center border-t border-ink-100 pt-3"><button type="button" class="ui-btn-primary"><i class="fas fa-file-invoice"></i> Save Invoice </button></div></div>`);
				});
				_push(`<!--]--></div><!--]-->`);
			} else _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-money-bill-wave",
				message: "No payments found"
			}, null, _parent));
			_push(ssrRenderComponent(InvoiceModal_default, {
				open: showInvoice.value,
				"onUpdate:open": ($event) => showInvoice.value = $event,
				invoice: unref(currentInvoice),
				loading: unref(loadingInvoice),
				onClose: closeInvoice
			}, null, _parent));
			_push(`</div>`);
		};
	}
});
// app/pages/my-payments/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/my-payments/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var my_payments_default = index_vue_vue_type_script_setup_true_lang_default;

export { my_payments_default as default };
//# sourceMappingURL=my-payments-Cx02cGyX.mjs.map
