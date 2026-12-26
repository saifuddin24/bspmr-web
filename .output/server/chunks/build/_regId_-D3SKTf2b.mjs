import { b as useRoute, N as NuxtLink } from '../virtual/entry.mjs';
import { u as useEventRegistrationStore } from './event-registration-C-87FXuO.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { _ as _virtual_public__2Flogo_default } from './_virtual_public-C90oZgW0.mjs';
import { P as PropertyValue_default } from './PropertyValue-jQtMOMyQ.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, j as createVNode, a2 as createTextVNode, u as unref, D as ref, Z as ssrRenderAttr, _ as ssrInterpolate, a7 as ssrRenderClass, E as computed, X as useSSRContext } from '../_/vue.mjs';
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
import './FieldValue-CczuOXiH.mjs';

// app/components/admin-event-response/RegistrationShow.vue?vue&type=script&setup=true&lang.ts
var RegistrationShow_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "RegistrationShow",
	__ssrInlineRender: true,
	props: {
		registration: {
			type: Object,
			required: true
		},
		loading: {
			type: Boolean,
			default: false
		}
	},
	setup(__props) {
		const props = __props;
		function statusClass(status) {
			return {
				"bg-green-100 text-green-800": status === "completed",
				"bg-amber-100 text-amber-800": status === "pending",
				"bg-red-100 text-red-800": status === "rejected"
			};
		}
		/** Safely parse a date string without timezone shift (e.g. 'YYYY-MM-DD') */
		function parseDateLocal(input) {
			if (!input) return null;
			if (typeof input === "string" && /^\d{4}-\d{2}-\d{2}$/.test(input)) {
				const [y, m, d] = input.split("-").map(Number);
				return new Date(y, m - 1, d);
			}
			const dt = new Date(input);
			return Number.isNaN(dt.getTime()) ? null : dt;
		}
		const startDate = computed(() => parseDateLocal(props.registration?.event?.started_date));
		const duration = computed(() => {
			const n = Number(props.registration?.event?.duration);
			return Number.isFinite(n) && n > 0 ? n : 0;
		});
		const endDate = computed(() => {
			if (!startDate.value || duration.value <= 0) return null;
			const d = new Date(startDate.value);
			d.setDate(d.getDate() + (duration.value - 1));
			return d;
		});
		const eventDateText = computed(() => {
			if (!startDate.value) return "";
			const start = startDate.value.toLocaleDateString("en-GB");
			if (endDate.value && duration.value > 1) return `${start} - ${endDate.value.toLocaleDateString("en-GB")}`;
			return start;
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "document-content print:text-xs print:leading-tight" }, _attrs))}><div class="ui-card space-y-5 p-5 md:p-8 print:space-y-3 print:rounded-none print:border-0 print:p-4" style="font-family:&#39;Times New Roman&#39;, Times, serif;"><header class="avoid-break flex flex-col gap-4 pb-2 sm:flex-row sm:items-start sm:justify-between print:flex-row"><div class="flex items-start gap-4"><img${ssrRenderAttr("src", _virtual_public__2Flogo_default)} alt="Organization Logo" class="h-16 w-auto"><div><h2 class="text-xl font-bold text-ink-900 print:text-base"> BSPMR (Bangladesh Society of Physical Medicine &amp; Rehabilitation) </h2><p class="text-sm text-ink-600 print:text-[11px]"> Room:130, Block: C, Bangladesh Medical University, Shahbag, Dhaka-1000 </p></div></div><div class="sm:text-right print:text-right"><p class="text-lg font-semibold text-ink-800 print:text-base">Event Registration</p><p class="text-sm text-ink-600 print:text-[11px]">Ref: #${ssrInterpolate(__props.registration?.id)}</p><p class="text-sm text-ink-600 print:text-[11px]"> Date: ${ssrInterpolate(new Date(__props.registration?.created_at).toLocaleDateString("en-GB"))}</p></div></header><div class="avoid-break mb-4 mt-3 text-center"><h3 class="text-2xl font-bold uppercase tracking-wider text-ink-900 print:text-xl">${ssrInterpolate(__props.registration?.event?.name)}</h3><div class="mt-2 text-sm text-ink-700 print:text-[12px]">`);
			if (__props.registration?.event?.location) _push(`<span>Location: ${ssrInterpolate(__props.registration.event.location)}</span>`);
			else _push(`<!---->`);
			if (__props.registration?.event?.started_date) _push(`<span class="ml-3"> Event Date: ${ssrInterpolate(unref(eventDateText))}</span>`);
			else _push(`<!---->`);
			_push(`</div></div><section class="avoid-break"><div class="mb-2 flex items-center"><i class="fas fa-user mr-3 text-lg text-brand-600"></i><h4 class="text-lg font-semibold uppercase tracking-wide text-ink-900 print:text-base"> Personal Information </h4></div><div class="pl-0 md:pl-8"><div class="grid grid-cols-1 gap-2 md:grid-cols-2 print:grid-cols-2"><div class="flex"><p class="w-32 shrink-0 font-medium text-ink-600">Full Name</p><p class="min-w-0 flex-1 font-bold text-ink-900">${ssrInterpolate(__props.registration.name)}</p></div><div class="flex"><p class="w-32 shrink-0 font-medium text-ink-600">Phone</p><p class="min-w-0 flex-1 font-bold text-ink-900">${ssrInterpolate(__props.registration.phone)}</p></div><div class="flex"><p class="w-32 shrink-0 font-medium text-ink-600">Email</p><p class="min-w-0 flex-1 break-all font-bold text-ink-900">${ssrInterpolate(__props.registration.email || "N/A")}</p></div><div class="flex"><p class="w-32 shrink-0 font-medium text-ink-600">Designation</p><p class="min-w-0 flex-1 font-bold text-ink-900">${ssrInterpolate(__props.registration.designation || "N/A")}</p></div><div class="flex"><p class="w-32 shrink-0 font-medium text-ink-600">Institute</p><p class="min-w-0 flex-1 font-bold text-ink-900">${ssrInterpolate(__props.registration.institute_name || "N/A")}</p></div></div></div></section><section class="avoid-break"><div class="mb-2 flex items-center"><i class="fas fa-briefcase mr-3 text-lg text-brand-600"></i><h4 class="text-lg font-semibold uppercase tracking-wide text-ink-900 print:text-base"> Others Information </h4></div><div class="pl-0 md:pl-8"><div class="grid grid-cols-1 gap-2 md:grid-cols-2 print:grid-cols-2"><!--[-->`);
			ssrRenderList(__props.registration.registration_data || [], (regData, index) => {
				_push(ssrRenderComponent(PropertyValue_default, {
					key: regData.event_property_id || index,
					regData,
					class: "px-1 py-1"
				}, null, _parent));
			});
			_push(`<!--]--></div></div></section><section class="avoid-break"><div class="mb-2 flex items-center"><i class="fas fa-clipboard-check mr-3 text-lg text-brand-600"></i><h4 class="text-lg font-semibold uppercase tracking-wide text-ink-900 print:text-base"> Registration Details </h4></div><div class="pl-0 md:pl-8"><div class="grid grid-cols-1 gap-2 md:grid-cols-2 print:grid-cols-2"><div class="flex"><p class="w-32 shrink-0 font-medium text-ink-600">Category</p><p class="min-w-0 flex-1 font-bold text-ink-900">${ssrInterpolate(__props.registration.registration_category?.name)}</p></div><div class="flex"><p class="w-32 shrink-0 font-medium text-ink-600">Fee</p><p class="min-w-0 flex-1 font-bold text-ink-900">${ssrInterpolate(__props.registration.registration_fee)} ${ssrInterpolate(__props.registration.registration_currency)}</p></div><div class="flex items-center"><p class="w-32 shrink-0 font-medium text-ink-600">Status</p><p class="${ssrRenderClass([statusClass(__props.registration.status), "inline-block rounded-full px-3 py-1 text-xs font-bold"])}">${ssrInterpolate(__props.registration.status)}</p></div><div class="flex"><p class="w-32 shrink-0 font-medium text-ink-600">Registered</p><p class="min-w-0 flex-1 font-bold text-ink-900">${ssrInterpolate(new Date(__props.registration?.created_at).toLocaleDateString("en-GB"))}</p></div></div></div></section><section class="avoid-break"><div class="mb-2 flex items-center"><i class="fas fa-receipt mr-3 text-lg text-brand-600"></i><h4 class="text-lg font-semibold uppercase tracking-wide text-ink-900 print:text-base"> Payment Information </h4></div><div class="pl-0 md:pl-8">`);
			if (__props.registration.payment_info && Object.keys(__props.registration.payment_info).length > 0) _push(`<div class="grid grid-cols-1 gap-2 md:grid-cols-2 print:grid-cols-2"><div class="flex"><p class="w-32 shrink-0 font-medium text-ink-600">Reference</p><p class="min-w-0 flex-1 break-all font-bold text-ink-900">${ssrInterpolate(__props.registration.payment_info.reference)}</p></div><div class="flex"><p class="w-32 shrink-0 font-medium text-ink-600">Method</p><p class="min-w-0 flex-1 font-bold text-ink-900">${ssrInterpolate(__props.registration.payment_info.method)}</p></div><div class="flex"><p class="w-32 shrink-0 font-medium text-ink-600">Paid At</p><p class="min-w-0 flex-1 font-bold text-ink-900">${ssrInterpolate(__props.registration.payment_info.paid_at)}</p></div><div class="flex"><p class="w-32 shrink-0 font-medium text-ink-600">Amount</p><p class="min-w-0 flex-1 font-bold text-ink-900">${ssrInterpolate(__props.registration.payment_info.amount)} ${ssrInterpolate(__props.registration.registration_currency)}</p></div></div>`);
			else {
				_push(`<div class="rounded-xl bg-ink-50 py-6 text-center print:bg-white"><i class="fas fa-money-bill-wave no-print mb-2 text-3xl text-ink-300"></i><p class="font-medium text-ink-700">Payment information not yet submitted</p><div class="no-print mt-3 flex justify-center">`);
				_push(ssrRenderNuxtLink(NuxtLink, {
					to: `/events/${__props.registration.event_id}/registrations/${__props.registration.id}/payment`,
					class: "ui-btn-primary"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(` Pay Now `);
						else return [createTextVNode(" Pay Now ")];
					}),
					_: 1
				}, _parent));
				_push(`</div></div>`);
			}
			_push(`</div></section><section class="avoid-break"><h4 class="text-lg font-semibold uppercase tracking-wide text-ink-900 print:text-base">Declaration</h4><div class="mt-2"><p class="mb-4 text-ink-800"> I hereby declare that the above information is true and correct. I agree to abide by the rules and regulations of the BSPMR. </p><div class="flex gap-6"><div class="flex select-none items-center"><div class="${ssrRenderClass([{ "border-brand-600 bg-brand-600 text-white": __props.registration.declaration_accepted }, "flex size-5 items-center justify-center rounded-sm border-2 border-ink-300"])}">`);
			if (__props.registration.declaration_accepted) _push(`<i class="fas fa-check text-xs text-white"></i>`);
			else _push(`<!---->`);
			_push(`</div><span class="${ssrRenderClass([__props.registration.declaration_accepted ? "text-brand-700" : "text-ink-600", "ml-2 font-medium"])}"> Yes </span></div><div class="flex select-none items-center"><div class="${ssrRenderClass([{ "border-red-500 bg-red-500 text-white": !__props.registration.declaration_accepted }, "flex size-5 items-center justify-center rounded-sm border-2 border-ink-300"])}">`);
			if (!__props.registration.declaration_accepted) _push(`<i class="fas fa-times text-xs text-white"></i>`);
			else _push(`<!---->`);
			_push(`</div><span class="${ssrRenderClass([!__props.registration.declaration_accepted ? "text-red-600" : "text-ink-600", "ml-2 font-medium"])}"> No </span></div></div></div></section>`);
			if (__props.registration.status === "approved") _push(`<div class="text-center"><div class="font-bold text-green-700">${ssrInterpolate(__props.registration.status.toUpperCase())}</div></div>`);
			else _push(`<!---->`);
			_push(`<section class="mt-6 print:mt-2"><div class="grid grid-cols-1 gap-2 md:grid-cols-2 print:grid-cols-2"><div><div class="h-36 border border-dashed border-black"></div><p class="mt-1 text-sm text-ink-700">Applicant Signature</p></div><div>`);
			if (!__props.registration.signers?.length) _push(`<div class="h-36 border border-dashed border-black"></div>`);
			else {
				_push(`<div class="rounded-md border border-ink-100 p-3"><div class="grid grid-cols-2 gap-3 sm:grid-cols-3 print:grid-cols-2"><!--[-->`);
				ssrRenderList(__props.registration.signers, (s, i) => {
					_push(`<div class="text-center"><div class="flex h-20 items-center justify-center">`);
					if (s.signature_image_url) _push(`<img${ssrRenderAttr("src", s.signature_image_url)}${ssrRenderAttr("alt", `Signature of ${s.name}`)} class="max-h-16 object-contain">`);
					else _push(`<div class="h-16 w-full border border-dashed border-black/40"></div>`);
					_push(`</div><div class="mt-1 text-sm font-medium leading-tight text-ink-900">${ssrInterpolate(s.name)}</div><div class="text-xs leading-tight text-ink-600">${ssrInterpolate(s.designation || "")}</div></div>`);
				});
				_push(`<!--]--></div></div>`);
			}
			_push(`<p class="mt-1 text-sm text-ink-700">Authorized Signature</p></div></div><div class="mt-4 print:hidden"><p class="font-medium text-ink-900">Notes:</p><div class="h-24 rounded-md border border-ink-300"></div></div></section></div></div>`);
		};
	}
});
// app/components/admin-event-response/RegistrationShow.vue
var _sfc_setup$1 = RegistrationShow_vue_vue_type_script_setup_true_lang_default.setup;
RegistrationShow_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin-event-response/RegistrationShow.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var RegistrationShow_default = Object.assign(RegistrationShow_vue_vue_type_script_setup_true_lang_default, { __name: "AdminEventResponseRegistrationShow" });
// app/pages/event-list/[id]/registrations/[regId].vue?vue&type=script&setup=true&lang.ts
var _regId__vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "[regId]",
	__ssrInlineRender: true,
	setup(__props) {
		const route = useRoute();
		const eventId = Number(route.params.id);
		Number(route.params.regId);
		useEventRegistrationStore();
		const loading = ref(true);
		const registration = ref(null);
		const printPage = () => {
			(void 0).print();
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Registration Details",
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
						to: `/event-list/${unref(eventId)}/show`
					},
					{
						label: "Responses",
						to: `/event-list/${unref(eventId)}/response`
					},
					{ label: "Registration" }
				]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(BackButton_default, null, null, _parent, _scopeId));
						_push(`<button type="button" class="ui-btn-primary"${_scopeId}><i class="fas fa-print"${_scopeId}></i> Print </button>`);
					} else return [createVNode(BackButton_default), createVNode("button", {
						onClick: printPage,
						type: "button",
						class: "ui-btn-primary"
					}, [createVNode("i", { class: "fas fa-print" }), createTextVNode(" Print ")])];
				}),
				_: 1
			}, _parent));
			if (unref(loading)) _push(ssrRenderComponent(common_default, { class: "print:hidden" }, null, _parent));
			else if (unref(registration)) _push(ssrRenderComponent(RegistrationShow_default, { registration: unref(registration) }, null, _parent));
			else _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-exclamation-triangle",
				tone: "error",
				message: "No registration found"
			}, null, _parent));
			_push(`</div>`);
		};
	}
});
// app/pages/event-list/[id]/registrations/[regId].vue
var _sfc_setup = _regId__vue_vue_type_script_setup_true_lang_default.setup;
_regId__vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/event-list/[id]/registrations/[regId].vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var _regId__default = _regId__vue_vue_type_script_setup_true_lang_default;

export { _regId__default as default };
//# sourceMappingURL=_regId_-D3SKTf2b.mjs.map
