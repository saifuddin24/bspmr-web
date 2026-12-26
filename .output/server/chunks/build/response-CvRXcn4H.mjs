import { b as useRoute, a as useRouter, d as useAsyncData, N as NuxtLink } from '../virtual/entry.mjs';
import { u as useEventStore } from './event-BZ3ugBk3.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { u as useEventRegistrationStore } from './event-registration-C-87FXuO.mjs';
import { u as useRegistrationCategoryStore } from './registration-category-C4RTE6ok.mjs';
import { u as useCertificateStore } from './certificate-_-RyDQXk.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { U as UiSearch_default } from './UiSearch-cdkTcJCZ.mjs';
import { I as Input_default } from './Input-C-OeTFsn.mjs';
import { t as toast } from './toast-CyL3Wpg9.mjs';
import { O as OverlyModal_default } from './OverlyModal-C_SYvKSQ.mjs';
import { storeToRefs } from 'pinia';
import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, j as createVNode, u as unref, D as ref, _ as ssrInterpolate, a3 as toDisplayString, w as withAsyncContext, O as isRef, $ as includeBooleanAttr, a0 as ssrLooseContain, a1 as ssrLooseEqual, Z as ssrRenderAttr, ag as ssrRenderDynamicModel, a7 as ssrRenderClass, r as reactive, E as computed, a9 as withModifiers, aa as openBlock, ab as createBlock, N as createCommentVNode, a2 as createTextVNode, Y as Fragment, X as useSSRContext } from '../_/vue.mjs';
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
import './institute-1eVug-oX.mjs';

// app/components/admin-event-response/PaymentVerifyModal.vue?vue&type=script&setup=true&lang.ts
var PaymentVerifyModal_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "PaymentVerifyModal",
	__ssrInlineRender: true,
	props: { registration: {
		type: Object,
		default: () => ({})
	} },
	emits: ["closeClick"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const registrationStore = useEventRegistrationStore();
		const state = ref("");
		const paymentInfo = computed(() => props.registration?.payment_info || null);
		const isFree = computed(() => Number(props.registration?.registration_fee ?? props.registration?.registration_category?.registration_fee ?? 0) === 0);
		const handleVerifyPayment = async () => {
			try {
				state.value = "loading";
				await registrationStore.verifyPayment(props.registration.event_id, props.registration.id);
				toast.success(isFree.value ? "Verified as FREE" : "Payment verified successfully");
				setTimeout(() => (void 0).location.reload(), 1200);
			} catch (err) {
				console.error(err?.response?.data?.message || err);
				toast.error("Failed to verify payment");
			} finally {
				state.value = "";
				emit("closeClick");
			}
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(OverlyModal_default, mergeProps({ class: "print:hidden" }, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<form class="relative"${_scopeId}>`);
						if (!__props.registration || unref(state) == "loading") {
							_push(`<div class="absolute inset-0 z-10 flex items-center justify-center bg-white/80"${_scopeId}>`);
							_push(ssrRenderComponent(common_default, { class: "border-0 bg-transparent" }, null, _parent, _scopeId));
							_push(`</div>`);
						} else _push(`<!---->`);
						_push(`<div class="space-y-5 p-5 md:p-6"${_scopeId}><div class="space-y-1"${_scopeId}><p class="flex items-center gap-2 text-lg font-extrabold text-ink-900"${_scopeId}><i class="fas fa-user-alt text-ink-400"${_scopeId}></i> ${ssrInterpolate(__props.registration?.name)}</p><p class="flex items-center gap-2 text-ink-700"${_scopeId}><i class="fas fa-phone text-ink-400"${_scopeId}></i> ${ssrInterpolate(__props.registration?.phone)}</p></div><div${_scopeId}><h4 class="mb-3 border-b border-dashed border-ink-200 pb-2 text-sm font-extrabold uppercase tracking-wide text-ink-900"${_scopeId}> Payment Info </h4>`);
						if (unref(paymentInfo)) {
							_push(`<dl class="space-y-1.5 text-sm"${_scopeId}><div class="flex flex-wrap gap-x-2"${_scopeId}><dt class="text-ink-600"${_scopeId}>Amount:</dt><dd class="font-semibold text-ink-900"${_scopeId}>${ssrInterpolate(unref(paymentInfo)?.amount)}</dd></div><div class="flex flex-wrap gap-x-2"${_scopeId}><dt class="text-ink-600"${_scopeId}>Paid At:</dt><dd class="font-semibold text-ink-900"${_scopeId}>${ssrInterpolate(unref(paymentInfo)?.paid_at)}</dd></div>`);
							if (unref(paymentInfo)?.account_number) _push(`<div class="flex flex-wrap gap-x-2"${_scopeId}><dt class="text-ink-600"${_scopeId}>Account Number:</dt><dd class="font-semibold text-ink-900"${_scopeId}>${ssrInterpolate(unref(paymentInfo)?.account_number)}</dd></div>`);
							else _push(`<!---->`);
							_push(`<div class="flex flex-wrap gap-x-2"${_scopeId}><dt class="text-ink-600"${_scopeId}>Sender Info:</dt><dd class="break-all font-semibold text-ink-900"${_scopeId}>${ssrInterpolate(unref(paymentInfo)?.sender_info)}</dd></div><div class="flex flex-wrap gap-x-2"${_scopeId}><dt class="text-ink-600"${_scopeId}>Method:</dt><dd class="font-semibold text-ink-900"${_scopeId}>${ssrInterpolate(unref(paymentInfo)?.method)}</dd></div><div class="flex flex-wrap gap-x-2"${_scopeId}><dt class="text-ink-600"${_scopeId}>Reference:</dt><dd class="break-all font-semibold text-ink-900"${_scopeId}>${ssrInterpolate(unref(paymentInfo)?.reference)}</dd></div>`);
							if (unref(paymentInfo)?.attachment_url) _push(`<div class="pt-2"${_scopeId}><dt class="mb-1 text-ink-600"${_scopeId}>Attachment:</dt><dd class="w-full md:w-8/12 lg:w-7/12"${_scopeId}><img class="h-auto w-full rounded-xl border border-ink-100"${ssrRenderAttr("src", unref(paymentInfo)?.attachment_url)} alt="Payment attachment"${_scopeId}></dd></div>`);
							else _push(`<!---->`);
							_push(`</dl>`);
						} else {
							_push(`<div class="w-full rounded-xl border border-dashed border-ink-200 bg-ink-50 py-6 text-center text-sm text-ink-700"${_scopeId}>`);
							if (unref(isFree)) _push(`<!--[--> No payment info provided (FREE). You may proceed to verify. <!--]-->`);
							else _push(`<!--[--> No Payment information provided <!--]-->`);
							_push(`</div>`);
						}
						_push(`</div></div><div class="sticky bottom-0 flex items-center justify-between gap-3 border-t border-ink-100 bg-ink-50/90 px-5 py-4"${_scopeId}><button type="submit" class="ui-btn-primary"${includeBooleanAttr(!__props.registration || !unref(paymentInfo) && !unref(isFree)) ? " disabled" : ""}${_scopeId}><i class="fas fa-check"${_scopeId}></i> Verify Payment </button><button type="button" class="ui-btn-outline"${_scopeId}><i class="fas fa-times"${_scopeId}></i>Close </button></div></form>`);
					} else return [createVNode("form", {
						class: "relative",
						onSubmit: withModifiers(handleVerifyPayment, ["prevent"])
					}, [
						!__props.registration || unref(state) == "loading" ? (openBlock(), createBlock("div", {
							key: 0,
							class: "absolute inset-0 z-10 flex items-center justify-center bg-white/80"
						}, [createVNode(common_default, { class: "border-0 bg-transparent" })])) : createCommentVNode("", true),
						createVNode("div", { class: "space-y-5 p-5 md:p-6" }, [createVNode("div", { class: "space-y-1" }, [createVNode("p", { class: "flex items-center gap-2 text-lg font-extrabold text-ink-900" }, [createVNode("i", { class: "fas fa-user-alt text-ink-400" }), createTextVNode(" " + toDisplayString(__props.registration?.name), 1)]), createVNode("p", { class: "flex items-center gap-2 text-ink-700" }, [createVNode("i", { class: "fas fa-phone text-ink-400" }), createTextVNode(" " + toDisplayString(__props.registration?.phone), 1)])]), createVNode("div", null, [createVNode("h4", { class: "mb-3 border-b border-dashed border-ink-200 pb-2 text-sm font-extrabold uppercase tracking-wide text-ink-900" }, " Payment Info "), unref(paymentInfo) ? (openBlock(), createBlock("dl", {
							key: 0,
							class: "space-y-1.5 text-sm"
						}, [
							createVNode("div", { class: "flex flex-wrap gap-x-2" }, [createVNode("dt", { class: "text-ink-600" }, "Amount:"), createVNode("dd", { class: "font-semibold text-ink-900" }, toDisplayString(unref(paymentInfo)?.amount), 1)]),
							createVNode("div", { class: "flex flex-wrap gap-x-2" }, [createVNode("dt", { class: "text-ink-600" }, "Paid At:"), createVNode("dd", { class: "font-semibold text-ink-900" }, toDisplayString(unref(paymentInfo)?.paid_at), 1)]),
							unref(paymentInfo)?.account_number ? (openBlock(), createBlock("div", {
								key: 0,
								class: "flex flex-wrap gap-x-2"
							}, [createVNode("dt", { class: "text-ink-600" }, "Account Number:"), createVNode("dd", { class: "font-semibold text-ink-900" }, toDisplayString(unref(paymentInfo)?.account_number), 1)])) : createCommentVNode("", true),
							createVNode("div", { class: "flex flex-wrap gap-x-2" }, [createVNode("dt", { class: "text-ink-600" }, "Sender Info:"), createVNode("dd", { class: "break-all font-semibold text-ink-900" }, toDisplayString(unref(paymentInfo)?.sender_info), 1)]),
							createVNode("div", { class: "flex flex-wrap gap-x-2" }, [createVNode("dt", { class: "text-ink-600" }, "Method:"), createVNode("dd", { class: "font-semibold text-ink-900" }, toDisplayString(unref(paymentInfo)?.method), 1)]),
							createVNode("div", { class: "flex flex-wrap gap-x-2" }, [createVNode("dt", { class: "text-ink-600" }, "Reference:"), createVNode("dd", { class: "break-all font-semibold text-ink-900" }, toDisplayString(unref(paymentInfo)?.reference), 1)]),
							unref(paymentInfo)?.attachment_url ? (openBlock(), createBlock("div", {
								key: 1,
								class: "pt-2"
							}, [createVNode("dt", { class: "mb-1 text-ink-600" }, "Attachment:"), createVNode("dd", { class: "w-full md:w-8/12 lg:w-7/12" }, [createVNode("img", {
								class: "h-auto w-full rounded-xl border border-ink-100",
								src: unref(paymentInfo)?.attachment_url,
								alt: "Payment attachment"
							}, null, 8, ["src"])])])) : createCommentVNode("", true)
						])) : (openBlock(), createBlock("div", {
							key: 1,
							class: "w-full rounded-xl border border-dashed border-ink-200 bg-ink-50 py-6 text-center text-sm text-ink-700"
						}, [unref(isFree) ? (openBlock(), createBlock(Fragment, { key: 0 }, [createTextVNode(" No payment info provided (FREE). You may proceed to verify. ")], 64)) : (openBlock(), createBlock(Fragment, { key: 1 }, [createTextVNode(" No Payment information provided ")], 64))]))])]),
						createVNode("div", { class: "sticky bottom-0 flex items-center justify-between gap-3 border-t border-ink-100 bg-ink-50/90 px-5 py-4" }, [createVNode("button", {
							type: "submit",
							class: "ui-btn-primary",
							disabled: !__props.registration || !unref(paymentInfo) && !unref(isFree)
						}, [createVNode("i", { class: "fas fa-check" }), createTextVNode(" Verify Payment ")], 8, ["disabled"]), createVNode("button", {
							type: "button",
							class: "ui-btn-outline",
							onClick: withModifiers(($event) => emit("closeClick"), ["prevent"])
						}, [createVNode("i", { class: "fas fa-times" }), createTextVNode("Close ")], 8, ["onClick"])])
					], 32)];
				}),
				_: 1
			}, _parent));
		};
	}
});
// app/components/admin-event-response/PaymentVerifyModal.vue
var _sfc_setup$5 = PaymentVerifyModal_vue_vue_type_script_setup_true_lang_default.setup;
PaymentVerifyModal_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin-event-response/PaymentVerifyModal.vue");
	return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
var PaymentVerifyModal_default = Object.assign(PaymentVerifyModal_vue_vue_type_script_setup_true_lang_default, { __name: "AdminEventResponsePaymentVerifyModal" });
// app/components/admin-event-response/DeleteModal.vue?vue&type=script&setup=true&lang.ts
var DeleteModal_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "DeleteModal",
	__ssrInlineRender: true,
	props: {
		eventId: {
			type: [Number, String],
			default: ""
		},
		registrationId: {
			type: [Number, String],
			default: ""
		}
	},
	emits: ["closeClick", "delete"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const registrationStore = useEventRegistrationStore();
		const state = ref("");
		const handleDeleteRegistration = async () => {
			try {
				state.value = "loading";
				await registrationStore.deleteRegistration(props.eventId, props.registrationId);
				toast.success("Registration deleted successfully");
				emit("delete");
			} catch (err) {
				toast.error(err.response?.data?.message || "Failed to delete");
			} finally {
				state.value = "";
				emit("closeClick");
			}
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(OverlyModal_default, mergeProps({ class: "print:hidden" }, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<form class="relative"${_scopeId}><div class="px-6 py-12 text-center"${_scopeId}><div class="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-red-50 text-red-500"${_scopeId}><i class="fas fa-trash-alt text-xl"${_scopeId}></i></div><p class="text-xl font-extrabold text-ink-900"${_scopeId}>Do you want to delete?</p><p class="mt-1 text-sm text-ink-600"${_scopeId}>This registration will be removed permanently.</p></div><div class="sticky bottom-0 flex items-center justify-between gap-3 border-t border-ink-100 bg-ink-50/90 px-5 py-4"${_scopeId}><button type="submit" class="ui-btn-primary"${includeBooleanAttr(unref(state) === "loading") ? " disabled" : ""}${_scopeId}><i class="fas fa-trash-alt"${_scopeId}></i> ${ssrInterpolate(unref(state) === "loading" ? "Deleting..." : "Delete")}</button><button type="button" class="ui-btn-outline"${_scopeId}><i class="fas fa-times"${_scopeId}></i>Close </button></div></form>`);
					else return [createVNode("form", {
						class: "relative",
						onSubmit: withModifiers(handleDeleteRegistration, ["prevent"])
					}, [createVNode("div", { class: "px-6 py-12 text-center" }, [
						createVNode("div", { class: "mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-red-50 text-red-500" }, [createVNode("i", { class: "fas fa-trash-alt text-xl" })]),
						createVNode("p", { class: "text-xl font-extrabold text-ink-900" }, "Do you want to delete?"),
						createVNode("p", { class: "mt-1 text-sm text-ink-600" }, "This registration will be removed permanently.")
					]), createVNode("div", { class: "sticky bottom-0 flex items-center justify-between gap-3 border-t border-ink-100 bg-ink-50/90 px-5 py-4" }, [createVNode("button", {
						type: "submit",
						class: "ui-btn-primary",
						disabled: unref(state) === "loading"
					}, [createVNode("i", { class: "fas fa-trash-alt" }), createTextVNode(" " + toDisplayString(unref(state) === "loading" ? "Deleting..." : "Delete"), 1)], 8, ["disabled"]), createVNode("button", {
						type: "button",
						class: "ui-btn-outline",
						onClick: withModifiers(($event) => emit("closeClick"), ["prevent"])
					}, [createVNode("i", { class: "fas fa-times" }), createTextVNode("Close ")], 8, ["onClick"])])], 32)];
				}),
				_: 1
			}, _parent));
		};
	}
});
// app/components/admin-event-response/DeleteModal.vue
var _sfc_setup$4 = DeleteModal_vue_vue_type_script_setup_true_lang_default.setup;
DeleteModal_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin-event-response/DeleteModal.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var DeleteModal_default = Object.assign(DeleteModal_vue_vue_type_script_setup_true_lang_default, { __name: "AdminEventResponseDeleteModal" });
// app/components/admin-event-response/RegistrationActions.vue?vue&type=script&setup=true&lang.ts
var RegistrationActions_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "RegistrationActions",
	__ssrInlineRender: true,
	props: { reg: {} },
	emits: ["verify", "delete"],
	setup(__props, { emit: __emit }) {
		const feeOf = (reg) => Number(reg?.registration_fee ?? reg?.registration_category?.registration_fee ?? 0);
		const isFree = (reg) => feeOf(reg) === 0;
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "flex flex-wrap items-center gap-2" }, _attrs))}>`);
			_push(ssrRenderNuxtLink(NuxtLink, {
				to: `/event-list/${__props.reg.event?.id}/registrations/${__props.reg.id}`,
				class: "inline-flex size-9 items-center justify-center rounded-full border border-ink-200 text-ink-700 transition-colors hover:border-ink-900 hover:text-ink-900",
				title: "View",
				"aria-label": "View registration"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<i class="fas fa-eye"${_scopeId}></i>`);
					else return [createVNode("i", { class: "fas fa-eye" })];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderNuxtLink(NuxtLink, {
				to: `/event-list/${__props.reg.event?.id}/registrations/${__props.reg.id}/edit`,
				class: "inline-flex size-9 items-center justify-center rounded-full border border-ink-200 text-ink-700 transition-colors hover:border-ink-900 hover:text-ink-900",
				title: "Edit",
				"aria-label": "Edit registration"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<i class="fas fa-edit"${_scopeId}></i>`);
					else return [createVNode("i", { class: "fas fa-edit" })];
				}),
				_: 1
			}, _parent));
			if (!isFree(__props.reg) && !__props.reg.payment_info && __props.reg.status !== "approved") _push(ssrRenderNuxtLink(NuxtLink, {
				to: `/events/${__props.reg.event?.id}/registrations/${__props.reg.id}/payment`,
				class: "inline-flex items-center rounded-full bg-red-50 px-3 py-2 text-xs font-bold text-red-700 transition-colors hover:bg-red-100"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(` Pay `);
					else return [createTextVNode(" Pay ")];
				}),
				_: 1
			}, _parent));
			else _push(`<!---->`);
			if ((__props.reg.payment_info || isFree(__props.reg)) && __props.reg.status !== "approved") _push(`<button type="button" class="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-brand-600 px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-brand-700"${ssrRenderAttr("title", isFree(__props.reg) ? "Verify (Free)" : "Verify")}><i class="fas fa-lock-open"></i> ${ssrInterpolate(isFree(__props.reg) ? "Verify (Free)" : "Verify")}</button>`);
			else if (__props.reg.status === "approved") _push(`<span class="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-2 text-xs font-bold text-green-700" title="Already verified"><i class="fas fa-check-circle"></i> Verified </span>`);
			else _push(`<!---->`);
			if (__props.reg.status !== "approved") _push(`<button type="button" class="inline-flex size-9 items-center justify-center rounded-full border border-red-200 text-red-500 transition-colors hover:border-red-500 hover:bg-red-50" title="Delete" aria-label="Delete registration"><i class="fas fa-trash-alt"></i></button>`);
			else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
// app/components/admin-event-response/RegistrationActions.vue
var _sfc_setup$3 = RegistrationActions_vue_vue_type_script_setup_true_lang_default.setup;
RegistrationActions_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin-event-response/RegistrationActions.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var RegistrationActions_default = Object.assign(RegistrationActions_vue_vue_type_script_setup_true_lang_default, { __name: "AdminEventResponseRegistrationActions" });
// app/components/admin-event-response/RegistrationList.vue?vue&type=script&setup=true&lang.ts
var RegistrationList_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "RegistrationList",
	__ssrInlineRender: true,
	props: { eventId: {} },
	async setup(__props) {
		let __temp, __restore;
		const props = __props;
		const registrationStore = useEventRegistrationStore();
		const registrationCategoryStore = useRegistrationCategoryStore();
		const certificateStore = useCertificateStore();
		const paymentModal = reactive({
			eventId: "",
			regId: "",
			open: false,
			registration: null
		});
		const deleteModal = reactive({
			eventId: "",
			regId: "",
			open: false
		});
		const route = useRoute();
		const router = useRouter();
		const search = ref(route.query.search?.toString() || "");
		const searchStatus = ref(route.query.status?.toString() || "");
		const searchCategory = ref(route.query.category?.toString() || "");
		const searchInstituteId = ref(route.query.institute_id?.toString() || "");
		const membersOnly = ref(route.query.members_only?.toString() || "");
		const instituteModel = computed({
			get: () => searchInstituteId.value ? Number(searchInstituteId.value) : null,
			set: (v) => {
				searchInstituteId.value = v == null ? "" : String(v);
			}
		});
		const { data } = ([__temp, __restore] = withAsyncContext(async () => useAsyncData("admin-event-registrations", async () => {
			return await registrationStore.fetchRegistrations(props.eventId, {
				search: search.value,
				status: searchStatus.value,
				category: searchCategory.value,
				institute_id: searchInstituteId.value,
				members_only: membersOnly.value
			}) ?? [];
		}, { watch: [
			search,
			searchStatus,
			searchCategory,
			searchInstituteId,
			membersOnly
		] })), __temp = await __temp, __restore(), __temp);
		async function handleRegistrationDeleteSuccess() {
			return await registrationStore.fetchRegistrations(props.eventId) ?? [];
		}
		const { registrations, loading } = storeToRefs(registrationStore);
		const { categories } = storeToRefs(registrationCategoryStore);
		const onSearchInput = async (val) => {
			const query = {
				...route.query,
				search: val || void 0
			};
			router.replace({
				path: route.path,
				query
			});
			await registrationStore.fetchRegistrations(props.eventId, {
				search: search.value,
				status: searchStatus.value,
				category: searchCategory.value
			});
		};
		async function handleVerifyPayment(eventId, regId) {
			paymentModal.registration = null;
			paymentModal.eventId = eventId;
			paymentModal.regId = regId;
			paymentModal.open = true;
			const res = await registrationStore.getRegistration(eventId, regId);
			paymentModal.registration = res?.data?.registration ?? null;
		}
		async function handleDelete(eventId, regId) {
			deleteModal.eventId = eventId;
			deleteModal.regId = regId;
			deleteModal.open = true;
		}
		const selectedIds = ref([]);
		const forceRegen = ref(false);
		const allSelected = computed(() => registrations.value?.length > 0 && selectedIds.value.length === registrations.value.length);
		const statusClass = (status) => ({
			"bg-amber-50 text-amber-700": status === "pending",
			"bg-green-50 text-green-700": status === "approved",
			"bg-red-50 text-red-700": status === "rejected",
			"bg-ink-100 text-ink-700": ![
				"pending",
				"approved",
				"rejected"
			].includes(status)
		});
		const memberTypeClass = (type) => type === "Life Member" ? "bg-green-50 text-green-700" : "bg-ink-100 text-ink-700";
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-5" }, _attrs))}><div class="ui-card grid gap-4 p-4 sm:grid-cols-2 lg:grid-cols-12 lg:items-end"><div class="sm:col-span-2 lg:col-span-4"><label class="ui-label">Search</label>`);
			_push(ssrRenderComponent(UiSearch_default, {
				modelValue: unref(search),
				"onUpdate:modelValue": ($event) => isRef(search) ? search.value = $event : null,
				"min-length": 3,
				placeholder: "Search by name, phone",
				onSearch: onSearchInput
			}, null, _parent));
			_push(`</div><div class="lg:col-span-2"><label class="ui-label" for="reg-status">Status</label><select id="reg-status" class="ui-input"><option value=""${includeBooleanAttr(Array.isArray(unref(searchStatus)) ? ssrLooseContain(unref(searchStatus), "") : ssrLooseEqual(unref(searchStatus), "")) ? " selected" : ""}>All Status</option><option value="pending"${includeBooleanAttr(Array.isArray(unref(searchStatus)) ? ssrLooseContain(unref(searchStatus), "pending") : ssrLooseEqual(unref(searchStatus), "pending")) ? " selected" : ""}>Pending</option><option value="approved"${includeBooleanAttr(Array.isArray(unref(searchStatus)) ? ssrLooseContain(unref(searchStatus), "approved") : ssrLooseEqual(unref(searchStatus), "approved")) ? " selected" : ""}>Approved</option><option value="rejected"${includeBooleanAttr(Array.isArray(unref(searchStatus)) ? ssrLooseContain(unref(searchStatus), "rejected") : ssrLooseEqual(unref(searchStatus), "rejected")) ? " selected" : ""}>Rejected</option></select></div><div class="lg:col-span-3"><label class="ui-label" for="reg-category">Category</label><select id="reg-category" class="ui-input"><option value=""${includeBooleanAttr(Array.isArray(unref(searchCategory)) ? ssrLooseContain(unref(searchCategory), "") : ssrLooseEqual(unref(searchCategory), "")) ? " selected" : ""}>All Category</option><!--[-->`);
			ssrRenderList(unref(categories), (category) => {
				_push(`<option${ssrRenderAttr("value", category.id)}${includeBooleanAttr(Array.isArray(unref(searchCategory)) ? ssrLooseContain(unref(searchCategory), category.id) : ssrLooseEqual(unref(searchCategory), category.id)) ? " selected" : ""}>${ssrInterpolate(category.name)}</option>`);
			});
			_push(`<!--]--></select></div><div class="sm:col-span-2 lg:col-span-3"><label class="ui-label">Institute</label>`);
			_push(ssrRenderComponent(Input_default, {
				modelValue: unref(instituteModel),
				"onUpdate:modelValue": ($event) => isRef(instituteModel) ? instituteModel.value = $event : null,
				"can-add-new": false
			}, null, _parent));
			_push(`</div><label class="flex items-center gap-2 text-sm font-semibold text-ink-900 sm:col-span-2 lg:col-span-12"><input${ssrRenderDynamicModel("checkbox", unref(membersOnly), void 0)} type="checkbox" class="size-4 accent-brand-600"><span class="whitespace-nowrap">Members Only</span></label></div><div class="flex flex-wrap items-center justify-between gap-3"><div class="flex flex-wrap items-center gap-3"><button type="button" class="ui-btn-primary"${includeBooleanAttr(unref(certificateStore).issuing) ? " disabled" : ""}><i class="far fa-certificate"></i> ${ssrInterpolate(unref(certificateStore).issuing ? "Issuing..." : "সার্টিফিকেট ইস্যু")}</button><label class="inline-flex items-center gap-2 text-sm font-medium text-ink-800"><input${ssrRenderDynamicModel("checkbox", unref(forceRegen), void 0)} type="checkbox" class="size-4 accent-brand-600"> Force re-issue </label>`);
			if (unref(selectedIds).length) _push(`<span class="rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-700">${ssrInterpolate(unref(selectedIds).length)} selected </span>`);
			else _push(`<!---->`);
			_push(`</div>`);
			_push(ssrRenderNuxtLink(NuxtLink, {
				to: `/event-list/${props.eventId}/form`,
				class: "inline-flex size-10 items-center justify-center rounded-full border border-ink-200 bg-white text-ink-900 transition-colors hover:border-ink-900",
				title: "Add registration form",
				"aria-label": "Registration form"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<i class="fas fa-plus"${_scopeId}></i>`);
					else return [createVNode("i", { class: "fas fa-plus" })];
				}),
				_: 1
			}, _parent));
			_push(`</div><div class="flex flex-wrap items-baseline gap-x-4 gap-y-1"><h2 class="text-xl font-extrabold text-ink-900">Event Registrations</h2><p class="text-sm font-semibold text-ink-600">Total ${ssrInterpolate(unref(registrations).length)}</p></div>`);
			if (unref(paymentModal).open) _push(ssrRenderComponent(PaymentVerifyModal_default, {
				registration: unref(paymentModal).registration,
				onCloseClick: ($event) => unref(paymentModal).open = false
			}, null, _parent));
			else _push(`<!---->`);
			if (unref(deleteModal).open) _push(ssrRenderComponent(DeleteModal_default, {
				eventId: unref(deleteModal).eventId,
				registrationId: unref(deleteModal).regId,
				onCloseClick: ($event) => unref(deleteModal).open = false,
				onDelete: handleRegistrationDeleteSuccess
			}, null, _parent));
			else _push(`<!---->`);
			if (unref(loading)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (unref(registrations).length === 0) _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-clipboard-list",
				message: "No registrations found"
			}, null, _parent));
			else {
				_push(`<!--[--><div class="ui-card hidden overflow-x-auto lg:block"><table class="min-w-full text-sm"><thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600"><tr><th class="px-4 py-3 text-left"><input type="checkbox" class="size-4 accent-brand-600" aria-label="Select all"${includeBooleanAttr(unref(allSelected)) ? " checked" : ""}></th><th class="px-4 py-3 text-left">#</th><th class="px-4 py-3 text-left">Reg No</th><th class="px-4 py-3 text-left">Name</th><th class="px-4 py-3 text-left">Phone</th><th class="px-4 py-3 text-left">Category</th><th class="px-4 py-3 text-left">Fee</th><th class="px-4 py-3 text-left">Status</th><th class="px-4 py-3 text-left">Certificate</th><th class="whitespace-nowrap px-4 py-3 text-left">Registered At</th><th class="px-4 py-3 text-left">Actions</th></tr></thead><tbody><!--[-->`);
				ssrRenderList(unref(registrations), (reg, index) => {
					_push(`<tr class="border-t border-ink-100 align-top hover:bg-ink-50"><td class="px-4 py-3"><input${ssrRenderDynamicModel("checkbox", unref(selectedIds), reg.id)} type="checkbox" class="size-4 accent-brand-600"${ssrRenderAttr("value", reg.id)}${ssrRenderAttr("aria-label", `Select ${reg.user?.name || reg.name}`)}></td><td class="px-4 py-3 text-ink-600">${ssrInterpolate(index + 1)}</td><td class="whitespace-nowrap px-4 py-3">${ssrInterpolate(reg.reg_no || "Not Generated")}</td><td class="px-4 py-3"><div class="flex flex-wrap items-center gap-2 font-semibold text-ink-900">${ssrInterpolate(reg.user?.name)} `);
					if (reg.user?.member?.member_type) _push(`<span class="${ssrRenderClass([memberTypeClass(reg.user?.member?.member_type), "inline-block rounded-full px-2.5 py-0.5 text-xs font-bold"])}">${ssrInterpolate(reg.user?.member?.member_type)}</span>`);
					else _push(`<!---->`);
					_push(`</div><div class="mt-1 text-xs text-ink-500">${ssrInterpolate(reg.institute?.name)}</div></td><td class="whitespace-nowrap px-4 py-3">${ssrInterpolate(reg.phone)}</td><td class="px-4 py-3">${ssrInterpolate(reg.registration_category?.name)}</td><td class="whitespace-nowrap px-4 py-3">${ssrInterpolate(reg.registration_fee)} ${ssrInterpolate(reg.registration_currency)}</td><td class="px-4 py-3"><span class="${ssrRenderClass([statusClass(reg.status), "rounded-full px-2.5 py-1 text-xs font-bold capitalize"])}">${ssrInterpolate(reg.status)}</span></td><td class="px-4 py-3">`);
					if (reg.certificate_issued) _push(`<button type="button" class="rounded-full border border-ink-200 px-4 py-1.5 text-xs font-bold text-ink-900 transition-colors hover:border-ink-900"> View </button>`);
					else _push(`<span class="text-ink-500">Not issued</span>`);
					_push(`</td><td class="whitespace-nowrap px-4 py-3">${ssrInterpolate(new Date(reg.created_at).toLocaleDateString("en-GB"))}</td><td class="px-4 py-3">`);
					_push(ssrRenderComponent(RegistrationActions_default, {
						reg,
						onVerify: handleVerifyPayment,
						onDelete: handleDelete
					}, null, _parent));
					_push(`</td></tr>`);
				});
				_push(`<!--]--></tbody></table></div><div class="space-y-3 lg:hidden"><label class="inline-flex items-center gap-2 text-sm font-semibold text-ink-800"><input type="checkbox" class="size-4 accent-brand-600"${includeBooleanAttr(unref(allSelected)) ? " checked" : ""}> Select all </label><!--[-->`);
				ssrRenderList(unref(registrations), (reg, index) => {
					_push(`<article class="ui-card space-y-3 p-4"><div class="flex items-start gap-3"><input${ssrRenderDynamicModel("checkbox", unref(selectedIds), reg.id)} type="checkbox" class="mt-1 size-4 shrink-0 accent-brand-600"${ssrRenderAttr("value", reg.id)}${ssrRenderAttr("aria-label", `Select ${reg.user?.name || reg.name}`)}><div class="min-w-0 flex-1"><p class="text-xs font-bold text-ink-500"> #${ssrInterpolate(index + 1)} · ${ssrInterpolate(reg.reg_no || "Not Generated")}</p><h3 class="break-words text-base font-extrabold text-ink-900">${ssrInterpolate(reg.user?.name)}</h3><div class="mt-1 flex flex-wrap items-center gap-2">`);
					if (reg.user?.member?.member_type) _push(`<span class="${ssrRenderClass([memberTypeClass(reg.user?.member?.member_type), "inline-block rounded-full px-2.5 py-0.5 text-xs font-bold"])}">${ssrInterpolate(reg.user?.member?.member_type)}</span>`);
					else _push(`<!---->`);
					_push(`<span class="${ssrRenderClass([statusClass(reg.status), "rounded-full px-2.5 py-0.5 text-xs font-bold capitalize"])}">${ssrInterpolate(reg.status)}</span></div>`);
					if (reg.institute?.name) _push(`<p class="mt-1 text-xs text-ink-500">${ssrInterpolate(reg.institute?.name)}</p>`);
					else _push(`<!---->`);
					_push(`</div></div><dl class="grid grid-cols-2 gap-x-3 gap-y-2 text-sm"><div><dt class="text-xs font-bold uppercase tracking-wide text-ink-500">Phone</dt><dd class="text-ink-900">${ssrInterpolate(reg.phone)}</dd></div><div><dt class="text-xs font-bold uppercase tracking-wide text-ink-500">Category</dt><dd class="text-ink-900">${ssrInterpolate(reg.registration_category?.name)}</dd></div><div><dt class="text-xs font-bold uppercase tracking-wide text-ink-500">Fee</dt><dd class="text-ink-900">${ssrInterpolate(reg.registration_fee)} ${ssrInterpolate(reg.registration_currency)}</dd></div><div><dt class="text-xs font-bold uppercase tracking-wide text-ink-500">Registered At</dt><dd class="text-ink-900">${ssrInterpolate(new Date(reg.created_at).toLocaleDateString("en-GB"))}</dd></div><div class="col-span-2"><dt class="text-xs font-bold uppercase tracking-wide text-ink-500">Certificate</dt><dd>`);
					if (reg.certificate_issued) _push(`<button type="button" class="mt-1 rounded-full border border-ink-200 px-4 py-1.5 text-xs font-bold text-ink-900 transition-colors hover:border-ink-900"> View </button>`);
					else _push(`<span class="text-ink-500">Not issued</span>`);
					_push(`</dd></div></dl><div class="border-t border-ink-100 pt-3">`);
					_push(ssrRenderComponent(RegistrationActions_default, {
						reg,
						onVerify: handleVerifyPayment,
						onDelete: handleDelete
					}, null, _parent));
					_push(`</div></article>`);
				});
				_push(`<!--]--></div><!--]-->`);
			}
			_push(`</div>`);
		};
	}
});
// app/components/admin-event-response/RegistrationList.vue
var _sfc_setup$2 = RegistrationList_vue_vue_type_script_setup_true_lang_default.setup;
RegistrationList_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin-event-response/RegistrationList.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var RegistrationList_default = Object.assign(RegistrationList_vue_vue_type_script_setup_true_lang_default, { __name: "AdminEventResponseRegistrationList" });
// app/components/admin-event-response/Overview.vue?vue&type=script&setup=true&lang.ts
var Overview_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Overview",
	__ssrInlineRender: true,
	props: {
		event: {},
		loading: { type: Boolean },
		error: {}
	},
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-6" }, _attrs))}>`);
			if (__props.loading) _push(ssrRenderComponent(common_default, null, null, _parent));
			else _push(`<!---->`);
			if (__props.error) _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-exclamation-circle",
				tone: "error",
				message: "Error loading event"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<p class="text-sm"${_scopeId}>${ssrInterpolate(__props.error)}</p>`);
					else return [createVNode("p", { class: "text-sm" }, toDisplayString(__props.error), 1)];
				}),
				_: 1
			}, _parent));
			else _push(`<!---->`);
			if (!__props.loading && !__props.error && __props.event) {
				_push(`<div class="space-y-6"><div class="ui-card p-5 md:p-8"><h2 class="break-words text-2xl font-extrabold leading-tight text-ink-900 md:text-3xl">${ssrInterpolate(__props.event.name)}</h2><div class="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-600"><span><i class="far fa-calendar-alt mr-1.5 text-brand-600"></i> Event Date: ${ssrInterpolate(new Date(__props.event.started_date).toLocaleDateString("en-GB"))}</span><span><i class="far fa-calendar-check mr-1.5 text-brand-600"></i>`);
				if (__props.event.published_at) _push(`<!--[--> Published: ${ssrInterpolate(new Date(__props.event.published_at).toLocaleDateString("en-GB"))}<!--]-->`);
				else _push(`<span class="font-semibold text-red-600">Not Published</span>`);
				_push(`</span></div></div>`);
				_push(ssrRenderComponent(RegistrationList_default, { eventId: __props.event.id }, null, _parent));
				_push(`</div>`);
			} else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
// app/components/admin-event-response/Overview.vue
var _sfc_setup$1 = Overview_vue_vue_type_script_setup_true_lang_default.setup;
Overview_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin-event-response/Overview.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var Overview_default = Object.assign(Overview_vue_vue_type_script_setup_true_lang_default, { __name: "AdminEventResponseOverview" });
// app/pages/event-list/[id]/response.vue?vue&type=script&setup=true&lang.ts
var response_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "response",
	__ssrInlineRender: true,
	setup(__props) {
		const route = useRoute();
		useEventStore();
		const loading = ref(true);
		const error = ref(null);
		const event = ref(null);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-7xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Event Response",
				subtitle: "Registrations, payments and certificates for this event.",
				crumbs: [
					{
						label: "Admin",
						to: "/admin"
					},
					{
						label: "Manage Events",
						to: "/event-list"
					},
					{
						label: "Event",
						to: `/event-list/${unref(route).params.id}/show`
					},
					{ label: "Responses" }
				]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(BackButton_default, null, null, _parent, _scopeId));
					else return [createVNode(BackButton_default)];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Overview_default, {
				event: unref(event),
				loading: unref(loading),
				error: unref(error)
			}, null, _parent));
			_push(`</div>`);
		};
	}
});
// app/pages/event-list/[id]/response.vue
var _sfc_setup = response_vue_vue_type_script_setup_true_lang_default.setup;
response_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/event-list/[id]/response.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var response_default = response_vue_vue_type_script_setup_true_lang_default;

export { response_default as default };
//# sourceMappingURL=response-CvRXcn4H.mjs.map
