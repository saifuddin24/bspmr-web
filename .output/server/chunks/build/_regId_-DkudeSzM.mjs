import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { b as useRoute, a as useRouter, u as useNuxtApp, N as NuxtLink, h as useRuntimeConfig } from '../virtual/entry.mjs';
import { u as useConferenceAdmin } from './useConferenceAdmin-CX2IG5gg.mjs';
import { t as toast } from './toast-CyL3Wpg9.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { H as Head_default } from './Head-BFc3ch5a.mjs';
import { F as Field_default } from './Field-B5UEEx2S.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { v as defineComponent, n as inject, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, u as unref, aa as openBlock, ab as createBlock, Y as Fragment, j as createVNode, a2 as createTextVNode, N as createCommentVNode, a7 as ssrRenderClass, _ as ssrInterpolate, Z as ssrRenderAttr, ac as withDirectives, ae as vModelText, $ as includeBooleanAttr, a0 as ssrLooseContain, a1 as ssrLooseEqual, ad as vModelSelect, D as ref, E as computed, X as useSSRContext } from '../_/vue.mjs';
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
import './UiPanelHead-DC94gYEF.mjs';
import './LaravelErrors-DQXplzNm.mjs';

// app/pages/conference-admin/[id]/registrations/[regId].vue?vue&type=script&setup=true&lang.ts
var _regId__vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "[regId]",
	__ssrInlineRender: true,
	setup(__props) {
		const conference = inject("conference");
		const reloadConference = inject("reloadConference");
		const route = useRoute();
		useRouter();
		const config = useRuntimeConfig();
		const { api, base, errorMessage, formatDateTime, money } = useConferenceAdmin();
		const { $swal } = useNuxtApp();
		const url = computed(() => `${base}/conferences/${conference.value.id}/registrations/${route.params.regId}`);
		const registration = ref(null);
		const form = ref(null);
		const errors = ref({});
		const saving = ref(false);
		const publicLink = computed(() => {
			const site = config.public.conferenceUrl || "https://conference.bspmr.org";
			return registration.value ? `${site}/registration/${registration.value.access_token}` : "";
		});
		async function load() {
			try {
				const { data } = await api.get(url.value);
				registration.value = data;
				form.value = {
					name: data.name,
					bmdc_no: data.bmdc_no,
					designation: data.designation,
					institution: data.institution,
					phone: data.phone,
					email: data.email,
					status: data.status,
					admin_note: data.admin_note
				};
			} catch (error) {
				$swal.fire("Error", errorMessage(error), "error");
			}
		}
		async function recordPayment() {
			const r = registration.value;
			const { value, isConfirmed } = await $swal.fire({
				title: "Record manual payment",
				html: `
      <label class="ui-label text-left">Amount (${r.currency})</label>
      <input id="mp-amount" type="number" class="ui-input mb-2" value="${r.fee}">
      <label class="ui-label mt-2 text-left">Method</label>
      <select id="mp-method" class="ui-input mb-2">
        <option value="cash">Cash</option><option value="bank">Bank</option>
        <option value="bkash">bKash</option><option value="nagad">Nagad</option>
      </select>
      <input id="mp-note" class="ui-input mb-2" placeholder="Note / reference">`,
				showCancelButton: true,
				confirmButtonText: "Mark as paid",
				preConfirm: () => {
					const v = (id) => (void 0).getElementById(id).value;
					return {
						amount: v("mp-amount"),
						method: v("mp-method"),
						note: v("mp-note")
					};
				}
			});
			if (!isConfirmed) return;
			try {
				await api.post(`${url.value}/payments`, value);
				toast.success("Payment recorded, SMS sent");
				await load();
				reloadConference();
			} catch (error) {
				$swal.fire("Error", errorMessage(error), "error");
			}
		}
		async function copyLink() {
			await (void 0).clipboard.writeText(publicLink.value);
			toast.success("Link copied");
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(Head_default, {
				title: unref(registration)?.reg_no || "Registration",
				subtitle: "Registration details"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						if (unref(registration) && unref(form)) {
							_push(`<!--[--><button type="button" class="ui-btn-outline"${_scopeId}><i class="far fa-link"${_scopeId}></i> Copy public link</button>`);
							if (unref(registration).status !== "paid") _push(`<button type="button" class="ui-btn-primary"${_scopeId}><i class="far fa-money-bill"${_scopeId}></i> Record payment</button>`);
							else _push(`<!---->`);
							_push(`<!--]-->`);
						} else _push(`<!---->`);
					} else return [unref(registration) && unref(form) ? (openBlock(), createBlock(Fragment, { key: 0 }, [createVNode("button", {
						type: "button",
						class: "ui-btn-outline",
						onClick: copyLink
					}, [createVNode("i", { class: "far fa-link" }), createTextVNode(" Copy public link")]), unref(registration).status !== "paid" ? (openBlock(), createBlock("button", {
						key: 0,
						type: "button",
						class: "ui-btn-primary",
						onClick: recordPayment
					}, [createVNode("i", { class: "far fa-money-bill" }), createTextVNode(" Record payment")])) : createCommentVNode("", true)], 64)) : createCommentVNode("", true)];
				}),
				_: 1
			}, _parent));
			if (unref(registration) && unref(form)) {
				_push(`<!--[--><div class="flex flex-wrap items-center gap-3">`);
				_push(ssrRenderNuxtLink(NuxtLink, {
					to: `/conference-admin/${unref(conference).id}/registrations`,
					class: "ui-btn-outline !py-2"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<i class="far fa-arrow-left"${_scopeId}></i> All registrations`);
						else return [createVNode("i", { class: "far fa-arrow-left" }), createTextVNode(" All registrations")];
					}),
					_: 1
				}, _parent));
				_push(`<span class="${ssrRenderClass([unref(registration).status === "paid" ? "bg-green-50 text-green-700" : unref(registration).status === "pending" ? "bg-amber-50 text-amber-700" : "bg-ink-100 text-ink-600", "rounded-full px-3 py-1 text-xs font-bold capitalize"])}">${ssrInterpolate(unref(registration).status)}</span></div><div class="grid gap-6 lg:grid-cols-3"><form class="ui-card space-y-5 p-5 md:p-8 lg:col-span-2"><div class="grid gap-4 md:grid-cols-2">`);
				_push(ssrRenderComponent(Field_default, {
					label: "Name",
					required: "",
					errors: unref(errors).name
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<input${ssrRenderAttr("value", unref(form).name)} class="ui-input"${_scopeId}>`);
						else return [withDirectives(createVNode("input", {
							"onUpdate:modelValue": ($event) => unref(form).name = $event,
							class: "ui-input"
						}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).name]])];
					}),
					_: 1
				}, _parent));
				_push(ssrRenderComponent(Field_default, {
					label: "BMDC no",
					required: "",
					errors: unref(errors).bmdc_no
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<input${ssrRenderAttr("value", unref(form).bmdc_no)} class="ui-input"${_scopeId}>`);
						else return [withDirectives(createVNode("input", {
							"onUpdate:modelValue": ($event) => unref(form).bmdc_no = $event,
							class: "ui-input"
						}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).bmdc_no]])];
					}),
					_: 1
				}, _parent));
				_push(ssrRenderComponent(Field_default, {
					label: "Designation",
					errors: unref(errors).designation
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<input${ssrRenderAttr("value", unref(form).designation)} class="ui-input"${_scopeId}>`);
						else return [withDirectives(createVNode("input", {
							"onUpdate:modelValue": ($event) => unref(form).designation = $event,
							class: "ui-input"
						}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).designation]])];
					}),
					_: 1
				}, _parent));
				_push(ssrRenderComponent(Field_default, {
					label: "Institution",
					errors: unref(errors).institution
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<input${ssrRenderAttr("value", unref(form).institution)} class="ui-input"${_scopeId}>`);
						else return [withDirectives(createVNode("input", {
							"onUpdate:modelValue": ($event) => unref(form).institution = $event,
							class: "ui-input"
						}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).institution]])];
					}),
					_: 1
				}, _parent));
				_push(ssrRenderComponent(Field_default, {
					label: "Mobile",
					required: "",
					errors: unref(errors).phone
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<input${ssrRenderAttr("value", unref(form).phone)} class="ui-input"${_scopeId}>`);
						else return [withDirectives(createVNode("input", {
							"onUpdate:modelValue": ($event) => unref(form).phone = $event,
							class: "ui-input"
						}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).phone]])];
					}),
					_: 1
				}, _parent));
				_push(ssrRenderComponent(Field_default, {
					label: "Email",
					required: "",
					errors: unref(errors).email
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<input${ssrRenderAttr("value", unref(form).email)} class="ui-input"${_scopeId}>`);
						else return [withDirectives(createVNode("input", {
							"onUpdate:modelValue": ($event) => unref(form).email = $event,
							class: "ui-input"
						}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).email]])];
					}),
					_: 1
				}, _parent));
				_push(ssrRenderComponent(Field_default, {
					label: "Status",
					errors: unref(errors).status
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<select class="ui-input"${_scopeId}><option value="pending"${includeBooleanAttr(Array.isArray(unref(form).status) ? ssrLooseContain(unref(form).status, "pending") : ssrLooseEqual(unref(form).status, "pending")) ? " selected" : ""}${_scopeId}>Pending</option><option value="paid"${includeBooleanAttr(unref(registration).status !== "paid") ? " disabled" : ""}${includeBooleanAttr(Array.isArray(unref(form).status) ? ssrLooseContain(unref(form).status, "paid") : ssrLooseEqual(unref(form).status, "paid")) ? " selected" : ""}${_scopeId}>Paid</option><option value="cancelled"${includeBooleanAttr(Array.isArray(unref(form).status) ? ssrLooseContain(unref(form).status, "cancelled") : ssrLooseEqual(unref(form).status, "cancelled")) ? " selected" : ""}${_scopeId}>Cancelled</option></select>`);
						else return [withDirectives(createVNode("select", {
							"onUpdate:modelValue": ($event) => unref(form).status = $event,
							class: "ui-input"
						}, [
							createVNode("option", { value: "pending" }, "Pending"),
							createVNode("option", {
								value: "paid",
								disabled: unref(registration).status !== "paid"
							}, "Paid", 8, ["disabled"]),
							createVNode("option", { value: "cancelled" }, "Cancelled")
						], 8, ["onUpdate:modelValue"]), [[vModelSelect, unref(form).status]])];
					}),
					_: 1
				}, _parent));
				_push(ssrRenderComponent(Field_default, {
					label: "Admin note",
					class: "md:col-span-2"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<textarea rows="2" class="ui-input"${_scopeId}>${ssrInterpolate(unref(form).admin_note)}</textarea>`);
						else return [withDirectives(createVNode("textarea", {
							"onUpdate:modelValue": ($event) => unref(form).admin_note = $event,
							rows: "2",
							class: "ui-input"
						}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).admin_note]])];
					}),
					_: 1
				}, _parent));
				_push(`</div><div class="flex items-center justify-between border-t border-ink-100 pt-5">`);
				if (unref(registration).status !== "paid") _push(`<button type="button" class="inline-flex items-center justify-center gap-2 rounded-full border border-red-200 bg-white px-5 py-2.5 text-sm font-bold text-red-600 transition-colors hover:bg-red-600 hover:text-white"><i class="far fa-trash"></i> Delete </button>`);
				else _push(`<span></span>`);
				_push(`<button type="submit" class="ui-btn-primary"${includeBooleanAttr(unref(saving)) ? " disabled" : ""}>Save</button></div></form><div class="space-y-6"><div class="ui-card space-y-1.5 p-5 text-sm text-ink-700"><p><b class="text-ink-900">Category:</b> ${ssrInterpolate(unref(registration).category?.name)}</p><p><b class="text-ink-900">Fee:</b> ${ssrInterpolate(unref(money)(unref(registration).fee, unref(registration).currency))} (${ssrInterpolate(unref(registration).fee_type)})</p><p><b class="text-ink-900">Member verified:</b> ${ssrInterpolate(unref(registration).member_id ? "Yes" : "—")}</p><p><b class="text-ink-900">Registered:</b> ${ssrInterpolate(unref(formatDateTime)(unref(registration).created_at))}</p><p><b class="text-ink-900">Paid:</b> ${ssrInterpolate(unref(formatDateTime)(unref(registration).paid_at))}</p><p><b class="text-ink-900">Certificate:</b> ${ssrInterpolate(unref(registration).certificate?.code || "Not issued")}</p></div><div class="ui-card p-5 text-sm"><h3 class="mb-2 font-extrabold text-ink-900">Payments</h3>`);
				if (!unref(registration).payments.length) _push(`<p class="text-ink-500">No payment attempt yet.</p>`);
				else _push(`<!---->`);
				_push(`<!--[-->`);
				ssrRenderList(unref(registration).payments, (p) => {
					_push(`<div class="border-b border-ink-100 py-2 last:border-0"><div class="flex justify-between gap-2"><span class="font-bold text-ink-900">${ssrInterpolate(unref(money)(p.amount, p.currency))}</span><span class="${ssrRenderClass([p.status === "paid" ? "text-green-700" : "text-ink-500", "font-semibold capitalize"])}">${ssrInterpolate(p.status)}</span></div><p class="text-xs text-ink-600">${ssrInterpolate(p.method)}${ssrInterpolate(p.card_type ? ` · ${p.card_type}` : "")} · ${ssrInterpolate(unref(formatDateTime)(p.paid_at || p.created_at))}</p><p class="break-all font-mono text-xs text-ink-400">${ssrInterpolate(p.tran_id)}</p>`);
					if (p.note) _push(`<p class="text-xs text-ink-700">${ssrInterpolate(p.note)}</p>`);
					else _push(`<!---->`);
					_push(`</div>`);
				});
				_push(`<!--]--></div></div></div><!--]-->`);
			} else _push(ssrRenderComponent(common_default, null, null, _parent));
			_push(`</div>`);
		};
	}
});
// app/pages/conference-admin/[id]/registrations/[regId].vue
var _sfc_setup = _regId__vue_vue_type_script_setup_true_lang_default.setup;
_regId__vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/conference-admin/[id]/registrations/[regId].vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var _regId__default = _regId__vue_vue_type_script_setup_true_lang_default;

export { _regId__default as default };
//# sourceMappingURL=_regId_-DkudeSzM.mjs.map
