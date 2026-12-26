import { b as useRoute } from '../virtual/entry.mjs';
import { u as usePublicationStore } from './publication-Bw5iqHYh.mjs';
import { c as composables_exports } from './composables-DlwI-nmj.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { I as IconBtn_default } from './IconBtn-DVqXMpo4.mjs';
import { t as toast } from './toast-CyL3Wpg9.mjs';
import { O as OverlyModal_default } from './OverlyModal-C_SYvKSQ.mjs';
import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, j as createVNode, u as unref, Z as ssrRenderAttr, _ as ssrInterpolate, a7 as ssrRenderClass, r as reactive, $ as includeBooleanAttr, a9 as withModifiers, aa as openBlock, ab as createBlock, N as createCommentVNode, a3 as toDisplayString, a2 as createTextVNode, D as ref, E as computed, X as useSSRContext } from '../_/vue.mjs';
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

// app/components/admin-content/PublicationVerifyModal.vue?vue&type=script&setup=true&lang.ts
var PublicationVerifyModal_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "PublicationVerifyModal",
	__ssrInlineRender: true,
	props: {
		order: {
			type: Object,
			default: () => ({})
		},
		publication: {
			type: Object,
			default: () => ({})
		}
	},
	emits: ["closeClick"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const publicationStore = usePublicationStore();
		const state = ref("");
		const paymentInfo = computed(() => {
			return props.order?.payment_info || null;
		});
		const handleVerifyPayment = async () => {
			try {
				state.value = "loading";
				await publicationStore.verifyPublicationPayment(props.order.publication_id, props.order.id);
				toast.success("Payment verified successfully");
				setTimeout(() => {
					(void 0).location.reload();
				}, 2e3);
			} catch (err) {
				console.error(err.response?.data?.message || "Failed to verify");
				toast.error("Failed to verify payment");
			} finally {
				state.value = "";
				emit("closeClick");
			}
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(OverlyModal_default, mergeProps({ class: "*:max-w-lg" }, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<form class="relative"${_scopeId}>`);
						if (!__props.order || unref(state) == "loading") _push(ssrRenderComponent(common_default, { class: "absolute inset-0 z-10 h-full bg-white/80" }, null, _parent, _scopeId));
						else _push(`<!---->`);
						_push(`<div class="space-y-3 p-5 md:p-6"${_scopeId}><div class="flex items-start gap-3 text-base font-bold text-ink-900"${_scopeId}><i class="far fa-book mt-1 text-ink-400"${_scopeId}></i><span class="min-w-0"${_scopeId}>${ssrInterpolate(__props.publication?.title)}</span></div><div class="flex items-center gap-3 text-sm font-semibold text-ink-900"${_scopeId}><i class="far fa-user text-ink-400"${_scopeId}></i> ${ssrInterpolate(__props.order?.user?.name)}</div><div class="flex items-center gap-3 text-sm font-semibold text-ink-900"${_scopeId}><i class="far fa-phone text-ink-400"${_scopeId}></i> ${ssrInterpolate(__props.order?.user?.phone)}</div><h4 class="border-b border-dashed border-ink-200 pb-1 pt-3 text-xs font-bold uppercase tracking-wide text-ink-600"${_scopeId}> Payment Info </h4>`);
						if (unref(paymentInfo)) {
							_push(`<dl class="space-y-1.5 text-sm"${_scopeId}><div class="flex gap-2"${_scopeId}><dt class="text-ink-600"${_scopeId}>Amount:</dt><dd class="font-semibold text-ink-900"${_scopeId}>${ssrInterpolate(unref(paymentInfo)?.amount)}</dd></div><div class="flex gap-2"${_scopeId}><dt class="text-ink-600"${_scopeId}>Paid At:</dt><dd class="font-semibold text-ink-900"${_scopeId}>${ssrInterpolate(unref(paymentInfo)?.paid_at)}</dd></div><div class="flex gap-2"${_scopeId}><dt class="text-ink-600"${_scopeId}>Sender Info:</dt><dd class="min-w-0 font-semibold text-ink-900"${_scopeId}>${ssrInterpolate(unref(paymentInfo)?.sender_info)}</dd></div><div class="flex gap-2"${_scopeId}><dt class="text-ink-600"${_scopeId}>Method:</dt><dd class="font-semibold text-ink-900"${_scopeId}>${ssrInterpolate(unref(paymentInfo)?.method)}</dd></div><div class="flex gap-2"${_scopeId}><dt class="text-ink-600"${_scopeId}>Reference:</dt><dd class="min-w-0 break-all font-semibold text-ink-900"${_scopeId}>${ssrInterpolate(unref(paymentInfo)?.reference)}</dd></div>`);
							if (unref(paymentInfo)?.attachment) _push(`<div${_scopeId}><dt class="text-ink-600"${_scopeId}>Attachment:</dt><dd class="mt-1 w-full md:w-8/12"${_scopeId}><img class="h-auto w-full rounded-xl border border-ink-100"${ssrRenderAttr("src", unref(paymentInfo)?.attachment)} alt="Payment proof"${_scopeId}></dd></div>`);
							else _push(`<!---->`);
							_push(`</dl>`);
						} else _push(`<div class="rounded-xl border border-dashed border-ink-200 bg-ink-50 py-6 text-center text-base font-medium text-ink-600"${_scopeId}> No Payment information provided </div>`);
						_push(`</div><div class="sticky bottom-0 flex items-center justify-between gap-3 border-t border-ink-100 bg-ink-50/95 px-5 py-4 md:px-6"${_scopeId}><button type="submit" class="ui-btn-primary"${includeBooleanAttr(!__props.order || !unref(paymentInfo)) ? " disabled" : ""}${_scopeId}> Verify Payment </button><button type="button" class="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-bold text-ink-700 transition-colors hover:bg-ink-100"${_scopeId}><i class="far fa-times"${_scopeId}></i> Close </button></div></form>`);
					} else return [createVNode("form", {
						class: "relative",
						onSubmit: withModifiers(handleVerifyPayment, ["prevent"])
					}, [
						!__props.order || unref(state) == "loading" ? (openBlock(), createBlock(common_default, {
							key: 0,
							class: "absolute inset-0 z-10 h-full bg-white/80"
						})) : createCommentVNode("", true),
						createVNode("div", { class: "space-y-3 p-5 md:p-6" }, [
							createVNode("div", { class: "flex items-start gap-3 text-base font-bold text-ink-900" }, [createVNode("i", { class: "far fa-book mt-1 text-ink-400" }), createVNode("span", { class: "min-w-0" }, toDisplayString(__props.publication?.title), 1)]),
							createVNode("div", { class: "flex items-center gap-3 text-sm font-semibold text-ink-900" }, [createVNode("i", { class: "far fa-user text-ink-400" }), createTextVNode(" " + toDisplayString(__props.order?.user?.name), 1)]),
							createVNode("div", { class: "flex items-center gap-3 text-sm font-semibold text-ink-900" }, [createVNode("i", { class: "far fa-phone text-ink-400" }), createTextVNode(" " + toDisplayString(__props.order?.user?.phone), 1)]),
							createVNode("h4", { class: "border-b border-dashed border-ink-200 pb-1 pt-3 text-xs font-bold uppercase tracking-wide text-ink-600" }, " Payment Info "),
							unref(paymentInfo) ? (openBlock(), createBlock("dl", {
								key: 0,
								class: "space-y-1.5 text-sm"
							}, [
								createVNode("div", { class: "flex gap-2" }, [createVNode("dt", { class: "text-ink-600" }, "Amount:"), createVNode("dd", { class: "font-semibold text-ink-900" }, toDisplayString(unref(paymentInfo)?.amount), 1)]),
								createVNode("div", { class: "flex gap-2" }, [createVNode("dt", { class: "text-ink-600" }, "Paid At:"), createVNode("dd", { class: "font-semibold text-ink-900" }, toDisplayString(unref(paymentInfo)?.paid_at), 1)]),
								createVNode("div", { class: "flex gap-2" }, [createVNode("dt", { class: "text-ink-600" }, "Sender Info:"), createVNode("dd", { class: "min-w-0 font-semibold text-ink-900" }, toDisplayString(unref(paymentInfo)?.sender_info), 1)]),
								createVNode("div", { class: "flex gap-2" }, [createVNode("dt", { class: "text-ink-600" }, "Method:"), createVNode("dd", { class: "font-semibold text-ink-900" }, toDisplayString(unref(paymentInfo)?.method), 1)]),
								createVNode("div", { class: "flex gap-2" }, [createVNode("dt", { class: "text-ink-600" }, "Reference:"), createVNode("dd", { class: "min-w-0 break-all font-semibold text-ink-900" }, toDisplayString(unref(paymentInfo)?.reference), 1)]),
								unref(paymentInfo)?.attachment ? (openBlock(), createBlock("div", { key: 0 }, [createVNode("dt", { class: "text-ink-600" }, "Attachment:"), createVNode("dd", { class: "mt-1 w-full md:w-8/12" }, [createVNode("img", {
									class: "h-auto w-full rounded-xl border border-ink-100",
									src: unref(paymentInfo)?.attachment,
									alt: "Payment proof"
								}, null, 8, ["src"])])])) : createCommentVNode("", true)
							])) : (openBlock(), createBlock("div", {
								key: 1,
								class: "rounded-xl border border-dashed border-ink-200 bg-ink-50 py-6 text-center text-base font-medium text-ink-600"
							}, " No Payment information provided "))
						]),
						createVNode("div", { class: "sticky bottom-0 flex items-center justify-between gap-3 border-t border-ink-100 bg-ink-50/95 px-5 py-4 md:px-6" }, [createVNode("button", {
							type: "submit",
							class: "ui-btn-primary",
							disabled: !__props.order || !unref(paymentInfo)
						}, " Verify Payment ", 8, ["disabled"]), createVNode("button", {
							type: "button",
							class: "inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-bold text-ink-700 transition-colors hover:bg-ink-100",
							onClick: withModifiers(($event) => emit("closeClick"), ["prevent"])
						}, [createVNode("i", { class: "far fa-times" }), createTextVNode(" Close ")], 8, ["onClick"])])
					], 32)];
				}),
				_: 1
			}, _parent));
		};
	}
});
// app/components/admin-content/PublicationVerifyModal.vue
var _sfc_setup$1 = PublicationVerifyModal_vue_vue_type_script_setup_true_lang_default.setup;
PublicationVerifyModal_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin-content/PublicationVerifyModal.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var PublicationVerifyModal_default = Object.assign(PublicationVerifyModal_vue_vue_type_script_setup_true_lang_default, { __name: "AdminContentPublicationVerifyModal" });
// app/pages/settings/publications/[id]/orders.vue?vue&type=script&setup=true&lang.ts
var orders_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "orders",
	__ssrInlineRender: true,
	setup(__props) {
		useRoute();
		const publicationStore = usePublicationStore();
		const { publication, orders, loading } = (0, composables_exports.storeToRefs)(publicationStore);
		const paymentModal = reactive({
			order: null,
			eventId: "",
			publicationId: 0,
			orderId: 0,
			open: false
		});
		async function handleVerifyPublication(publicationId, orderId) {
			const order = await publicationStore.getOrder(publicationId, orderId);
			paymentModal.order = order.order;
			paymentModal.publicationId = publicationId;
			paymentModal.orderId = orderId;
			paymentModal.open = true;
		}
		const orderTone = (status) => status === "pending" ? "bg-amber-50 text-amber-700" : status === "approved" ? "bg-green-50 text-green-700" : status === "rejected" ? "bg-red-50 text-red-700" : "bg-ink-50 text-ink-600";
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-7xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Publication Orders",
				crumbs: [
					{
						label: "Admin",
						to: "/admin"
					},
					{
						label: "Settings",
						to: "/settings"
					},
					{
						label: "Publications",
						to: "/settings/publications"
					},
					{ label: "Orders" }
				]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(BackButton_default, null, null, _parent, _scopeId));
					else return [createVNode(BackButton_default)];
				}),
				_: 1
			}, _parent));
			if (unref(publication)) {
				_push(`<div class="ui-card flex flex-col gap-4 p-4 sm:flex-row sm:items-center md:p-5">`);
				if (unref(publication).thumbnail) _push(`<img${ssrRenderAttr("src", unref(publication).thumbnail)}${ssrRenderAttr("alt", unref(publication).title)} class="h-32 w-full rounded-xl object-cover sm:h-24 sm:w-40 sm:shrink-0">`);
				else _push(`<!---->`);
				_push(`<div class="min-w-0"><h3 class="text-lg font-bold text-ink-900">${ssrInterpolate(unref(publication).title)}</h3><p class="mt-1 text-sm font-semibold text-ink-700">Price: ${ssrInterpolate(unref(publication).price)} BDT</p></div></div>`);
			} else _push(`<!---->`);
			if (unref(loading)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (!unref(orders).length) _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-receipt",
				message: "No orders found"
			}, null, _parent));
			else {
				_push(`<!--[--><div class="ui-card hidden overflow-x-auto lg:block"><table class="min-w-full text-left text-sm"><thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600"><tr><th class="px-4 py-3">#</th><th class="px-4 py-3">User</th><th class="px-4 py-3">Phone</th><th class="px-4 py-3">Email</th><th class="px-4 py-3">Amount</th><th class="px-4 py-3">Method</th><th class="px-4 py-3">Reference</th><th class="px-4 py-3">Status</th><th class="px-4 py-3 text-center">Actions</th></tr></thead><tbody><!--[-->`);
				ssrRenderList(unref(orders), (order, index) => {
					_push(`<tr class="border-t border-ink-100 align-middle hover:bg-ink-50"><td class="px-4 py-3 text-ink-600">${ssrInterpolate(index + 1)}</td><td class="px-4 py-3 font-semibold text-ink-900">${ssrInterpolate(order.user?.name)}</td><td class="whitespace-nowrap px-4 py-3">${ssrInterpolate(order.user?.phone)}</td><td class="break-all px-4 py-3">${ssrInterpolate(order.user?.email)}</td><td class="whitespace-nowrap px-4 py-3">${ssrInterpolate(order.payment_info?.amount || unref(publication)?.price)} BDT </td><td class="px-4 py-3">${ssrInterpolate(order.payment_info?.method || "-")}</td><td class="break-all px-4 py-3">${ssrInterpolate(order.payment_info?.reference || "-")}</td><td class="px-4 py-3"><span class="${ssrRenderClass(["inline-block rounded-full px-2.5 py-1 text-xs font-bold capitalize", orderTone(order.status)])}">${ssrInterpolate(order.status)}</span></td><td class="px-4 py-3 text-center">`);
					if (order.status !== "approved") _push(`<button type="button" class="ui-btn-primary px-4 py-2 text-xs"><i class="far fa-lock-open"></i> Verify </button>`);
					else _push(ssrRenderComponent(IconBtn_default, {
						icon: "fa-money-bill-wave",
						label: "View payment",
						onClick: ($event) => handleVerifyPublication(order.publication_id, order.id)
					}, null, _parent));
					_push(`</td></tr>`);
				});
				_push(`<!--]--></tbody></table></div><div class="space-y-3 lg:hidden"><!--[-->`);
				ssrRenderList(unref(orders), (order) => {
					_push(`<div class="ui-card space-y-3 p-4"><div class="flex items-start justify-between gap-3"><div class="min-w-0"><p class="font-bold text-ink-900">${ssrInterpolate(order.user?.name)}</p><p class="text-sm text-ink-600">${ssrInterpolate(order.user?.phone)}</p>`);
					if (order.user?.email) _push(`<p class="break-all text-xs text-ink-500">${ssrInterpolate(order.user?.email)}</p>`);
					else _push(`<!---->`);
					_push(`</div><span class="${ssrRenderClass(["shrink-0 rounded-full px-2.5 py-1 text-xs font-bold capitalize", orderTone(order.status)])}">${ssrInterpolate(order.status)}</span></div><dl class="grid grid-cols-2 gap-3 text-sm"><div class="rounded-xl bg-ink-50 px-3 py-2"><dt class="text-[11px] font-semibold uppercase text-ink-500">Amount</dt><dd class="font-semibold text-ink-900">${ssrInterpolate(order.payment_info?.amount || unref(publication)?.price)} BDT</dd></div><div class="rounded-xl bg-ink-50 px-3 py-2"><dt class="text-[11px] font-semibold uppercase text-ink-500">Method</dt><dd class="font-semibold text-ink-900">${ssrInterpolate(order.payment_info?.method || "-")}</dd></div><div class="col-span-2 rounded-xl bg-ink-50 px-3 py-2"><dt class="text-[11px] font-semibold uppercase text-ink-500">Reference</dt><dd class="break-all font-semibold text-ink-900">${ssrInterpolate(order.payment_info?.reference || "-")}</dd></div></dl><div class="flex justify-end border-t border-ink-100 pt-3">`);
					if (order.status !== "approved") _push(`<button type="button" class="ui-btn-primary"><i class="far fa-lock-open"></i> Verify </button>`);
					else _push(`<button type="button" class="ui-btn-outline"><i class="far fa-money-bill-wave"></i> Payment </button>`);
					_push(`</div></div>`);
				});
				_push(`<!--]--></div><!--]-->`);
			}
			if (unref(paymentModal).open) _push(ssrRenderComponent(PublicationVerifyModal_default, {
				order: unref(paymentModal).order,
				publication: unref(publication),
				onCloseClick: ($event) => unref(paymentModal).open = false
			}, null, _parent));
			else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
// app/pages/settings/publications/[id]/orders.vue
var _sfc_setup = orders_vue_vue_type_script_setup_true_lang_default.setup;
orders_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/settings/publications/[id]/orders.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var orders_default = orders_vue_vue_type_script_setup_true_lang_default;

export { orders_default as default };
//# sourceMappingURL=orders-DeqoEp0R.mjs.map
