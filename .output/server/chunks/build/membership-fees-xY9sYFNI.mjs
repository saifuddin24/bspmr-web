import { u as useNuxtApp, d as useAsyncData } from '../virtual/entry.mjs';
import { u as useMembershipFeeStore } from './membership-fee-ByY3mGYS.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { O as OverlyModal_default } from './OverlyModal-C_SYvKSQ.mjs';
import { v as defineComponent, w as withAsyncContext, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, j as createVNode, u as unref, _ as ssrInterpolate, a7 as ssrRenderClass, Z as ssrRenderAttr, $ as includeBooleanAttr, a9 as withModifiers, a2 as createTextVNode, ac as withDirectives, O as isRef, ae as vModelText, a3 as toDisplayString, D as ref, X as useSSRContext } from '../_/vue.mjs';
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

// app/pages/settings/membership-fees/index.vue?vue&type=script&setup=true&lang.ts
var iconBtn = "flex size-9 items-center justify-center rounded-full border border-ink-200 text-ink-700 transition-colors hover:border-brand-500 hover:text-brand-700";
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const { $swal } = useNuxtApp();
		const membershipFeeStore = useMembershipFeeStore();
		const { data: membershipFees, pending } = ([__temp, __restore] = withAsyncContext(() => useAsyncData("membership-fees", () => membershipFeeStore.fetchMembershipFees())), __temp = await __temp, __restore(), __temp);
		const showEditModal = ref(false);
		const editingFee = ref(null);
		const editFeeValue = ref(0);
		const saving = ref(false);
		const closeEditModal = () => {
			showEditModal.value = false;
			editingFee.value = null;
		};
		const handleUpdate = async () => {
			saving.value = true;
			try {
				await membershipFeeStore.updateMembershipFee(editingFee.value.id, editFeeValue.value);
				membershipFees.value = await membershipFeeStore.fetchMembershipFees();
				closeEditModal();
				$swal.fire("Updated!", "Membership fee updated successfully.", "success");
			} catch {
				$swal.fire("Error", "Failed to update membership fee.", "error");
			} finally {
				saving.value = false;
			}
		};
		const expandedHistoryId = ref(null);
		const formatDateTime = (dateStr) => {
			if (!dateStr) return "—";
			return new Date(dateStr).toLocaleString("en-GB", {
				day: "2-digit",
				month: "short",
				year: "numeric",
				hour: "2-digit",
				minute: "2-digit",
				hour12: true
			});
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Membership Fees",
				crumbs: [
					{
						label: "Admin",
						to: "/admin"
					},
					{
						label: "Settings",
						to: "/settings"
					},
					{ label: "Membership Fees" }
				]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(BackButton_default, null, null, _parent, _scopeId));
					else return [createVNode(BackButton_default)];
				}),
				_: 1
			}, _parent));
			if (unref(pending)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (!unref(membershipFees)?.length) _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-money-bill-wave",
				message: "No membership fees found."
			}, null, _parent));
			else {
				_push(`<!--[--><div class="ui-card hidden overflow-x-auto md:block"><table class="min-w-full text-left text-sm"><thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600"><tr><th class="px-4 py-3">#</th><th class="px-4 py-3">Member Type</th><th class="px-4 py-3">Fee (BDT)</th><th class="px-4 py-3">Last Updated</th><th class="px-4 py-3">Action</th></tr></thead><tbody><!--[-->`);
				ssrRenderList(unref(membershipFees), (fee, index) => {
					_push(`<!--[--><tr class="border-t border-ink-100 hover:bg-ink-50"><td class="px-4 py-3 text-ink-600">${ssrInterpolate(index + 1)}</td><td class="px-4 py-3 font-semibold text-ink-900">${ssrInterpolate(fee.member_type)}</td><td class="px-4 py-3 font-semibold text-ink-900">${ssrInterpolate(fee.fee.toLocaleString())} BDT</td><td class="px-4 py-3 text-xs text-ink-600">${ssrInterpolate(formatDateTime(fee.updated_at))}</td><td class="px-4 py-3"><div class="flex gap-2"><button type="button" aria-label="Edit Fee" title="Edit Fee" class="${ssrRenderClass(iconBtn)}"><i class="far fa-edit"></i></button>`);
					if (fee.edit_histories && fee.edit_histories.length > 0) _push(`<button type="button"${ssrRenderAttr("aria-label", unref(expandedHistoryId) === fee.id ? "Hide History" : "View Previous Fees")}${ssrRenderAttr("title", unref(expandedHistoryId) === fee.id ? "Hide History" : "View Previous Fees")}${ssrRenderAttr("aria-expanded", unref(expandedHistoryId) === fee.id)} class="${ssrRenderClass([iconBtn, unref(expandedHistoryId) === fee.id ? "border-brand-500! bg-brand-50 text-brand-700!" : ""])}"><i class="far fa-history"></i></button>`);
					else _push(`<!---->`);
					_push(`</div></td></tr>`);
					if (unref(expandedHistoryId) === fee.id) {
						_push(`<tr><td colspan="5" class="bg-brand-50/50 px-4 py-4 sm:px-8">`);
						if (!fee.edit_histories || fee.edit_histories.length === 0) _push(`<p class="text-sm italic text-ink-500"> No previous fee history. </p>`);
						else {
							_push(`<!--[--><h2 class="mb-2 text-xs font-bold uppercase tracking-wide text-ink-600">Previous Fees</h2><table class="w-full text-sm"><thead><tr class="border-b border-brand-100 text-xs font-bold text-ink-600"><th class="py-1.5 pr-6 text-left">#</th><th class="py-1.5 pr-6 text-center">Fee</th><th class="py-1.5 pr-6 text-center">Duration</th><th class="py-1.5 text-center">Updated By</th></tr></thead><tbody><!--[-->`);
							ssrRenderList([...fee.edit_histories].reverse(), (h, hi) => {
								_push(`<tr class="border-b border-brand-100 last:border-0"><td class="py-1.5 pr-6">${ssrInterpolate(hi + 1)}</td><td class="py-1.5 pr-6 text-center font-semibold text-red-600">${ssrInterpolate(h.previous_fee?.toLocaleString())} BDT </td><td class="whitespace-nowrap py-1.5 pr-6 text-center text-xs text-ink-600">${ssrInterpolate(formatDateTime(h.previous_fee_set_at))} — ${ssrInterpolate(formatDateTime(h.updated_at))}</td><td class="py-1.5 text-center">${ssrInterpolate(h.updated_by ?? "—")}</td></tr>`);
							});
							_push(`<!--]--></tbody></table><!--]-->`);
						}
						_push(`</td></tr>`);
					} else _push(`<!---->`);
					_push(`<!--]-->`);
				});
				_push(`<!--]--></tbody></table></div><div class="space-y-3 md:hidden"><!--[-->`);
				ssrRenderList(unref(membershipFees), (fee, index) => {
					_push(`<div class="ui-card space-y-3 p-4"><div class="flex items-start justify-between gap-3"><div class="min-w-0"><p class="text-xs font-semibold text-ink-500">#${ssrInterpolate(index + 1)}</p><h2 class="text-base font-bold text-ink-900">${ssrInterpolate(fee.member_type)}</h2><p class="mt-0.5 text-xs text-ink-600">Updated ${ssrInterpolate(formatDateTime(fee.updated_at))}</p></div><p class="shrink-0 text-lg font-extrabold text-ink-900">${ssrInterpolate(fee.fee.toLocaleString())} BDT</p></div><div class="flex gap-2 border-t border-ink-100 pt-3"><button type="button" class="ui-btn-outline flex-1"><i class="far fa-edit"></i> Edit Fee </button>`);
					if (fee.edit_histories && fee.edit_histories.length > 0) _push(`<button type="button" class="ui-btn-outline flex-1"${ssrRenderAttr("aria-expanded", unref(expandedHistoryId) === fee.id)}><i class="far fa-history"></i> ${ssrInterpolate(unref(expandedHistoryId) === fee.id ? "Hide History" : "History")}</button>`);
					else _push(`<!---->`);
					_push(`</div>`);
					if (unref(expandedHistoryId) === fee.id && fee.edit_histories?.length) {
						_push(`<div class="space-y-2 rounded-xl bg-ink-50 p-3"><h3 class="text-xs font-bold uppercase tracking-wide text-ink-600">Previous Fees</h3><!--[-->`);
						ssrRenderList([...fee.edit_histories].reverse(), (h, hi) => {
							_push(`<div class="border-t border-ink-100 pt-2 text-sm first:border-0 first:pt-0"><p class="font-semibold text-red-600">${ssrInterpolate(h.previous_fee?.toLocaleString())} BDT</p><p class="text-xs text-ink-600">${ssrInterpolate(formatDateTime(h.previous_fee_set_at))} — ${ssrInterpolate(formatDateTime(h.updated_at))}</p><p class="text-xs text-ink-600">By ${ssrInterpolate(h.updated_by ?? "—")}</p></div>`);
						});
						_push(`<!--]--></div>`);
					} else _push(`<!---->`);
					_push(`</div>`);
				});
				_push(`<!--]--></div><!--]-->`);
			}
			if (unref(showEditModal)) _push(ssrRenderComponent(OverlyModal_default, { onClick: closeEditModal }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<form class="space-y-4 p-6"${_scopeId}><div class="flex items-center justify-between gap-3"${_scopeId}><h2 class="text-lg font-extrabold text-ink-900"${_scopeId}>Edit Membership Fee</h2><button type="button" aria-label="Close" class="flex size-9 items-center justify-center rounded-full text-ink-500 transition-colors hover:bg-ink-50 hover:text-ink-900"${_scopeId}><i class="far fa-times text-lg"${_scopeId}></i></button></div><div class="space-y-3"${_scopeId}><div${_scopeId}><label class="ui-label"${_scopeId}>Member Type</label><input${ssrRenderAttr("value", unref(editingFee)?.member_type)} disabled class="ui-input"${_scopeId}></div><div${_scopeId}><label class="ui-label"${_scopeId}>Current Fee (BDT)</label><input${ssrRenderAttr("value", unref(editingFee)?.fee?.toLocaleString())} disabled class="ui-input"${_scopeId}></div><div${_scopeId}><label for="new-fee" class="ui-label"${_scopeId}>New Fee (BDT) <span class="text-red-600"${_scopeId}>*</span></label><input id="new-fee"${ssrRenderAttr("value", unref(editFeeValue))} type="number" min="0" class="ui-input" autofocus${_scopeId}></div></div><div class="flex justify-end gap-3 pt-2"${_scopeId}><button type="button" class="ui-btn-outline"${_scopeId}>Cancel</button><button type="submit" class="ui-btn-primary"${includeBooleanAttr(unref(saving)) ? " disabled" : ""}${_scopeId}><i class="far fa-save"${_scopeId}></i> ${ssrInterpolate(unref(saving) ? "Saving..." : "Save")}</button></div></form>`);
					else return [createVNode("form", {
						class: "space-y-4 p-6",
						onSubmit: withModifiers(handleUpdate, ["prevent"])
					}, [
						createVNode("div", { class: "flex items-center justify-between gap-3" }, [createVNode("h2", { class: "text-lg font-extrabold text-ink-900" }, "Edit Membership Fee"), createVNode("button", {
							type: "button",
							"aria-label": "Close",
							class: "flex size-9 items-center justify-center rounded-full text-ink-500 transition-colors hover:bg-ink-50 hover:text-ink-900",
							onClick: closeEditModal
						}, [createVNode("i", { class: "far fa-times text-lg" })])]),
						createVNode("div", { class: "space-y-3" }, [
							createVNode("div", null, [createVNode("label", { class: "ui-label" }, "Member Type"), createVNode("input", {
								value: unref(editingFee)?.member_type,
								disabled: "",
								class: "ui-input"
							}, null, 8, ["value"])]),
							createVNode("div", null, [createVNode("label", { class: "ui-label" }, "Current Fee (BDT)"), createVNode("input", {
								value: unref(editingFee)?.fee?.toLocaleString(),
								disabled: "",
								class: "ui-input"
							}, null, 8, ["value"])]),
							createVNode("div", null, [createVNode("label", {
								for: "new-fee",
								class: "ui-label"
							}, [createTextVNode("New Fee (BDT) "), createVNode("span", { class: "text-red-600" }, "*")]), withDirectives(createVNode("input", {
								id: "new-fee",
								"onUpdate:modelValue": ($event) => isRef(editFeeValue) ? editFeeValue.value = $event : null,
								type: "number",
								min: "0",
								class: "ui-input",
								autofocus: ""
							}, null, 8, ["onUpdate:modelValue"]), [[
								vModelText,
								unref(editFeeValue),
								void 0,
								{ number: true }
							]])])
						]),
						createVNode("div", { class: "flex justify-end gap-3 pt-2" }, [createVNode("button", {
							type: "button",
							class: "ui-btn-outline",
							onClick: closeEditModal
						}, "Cancel"), createVNode("button", {
							type: "submit",
							class: "ui-btn-primary",
							disabled: unref(saving)
						}, [createVNode("i", { class: "far fa-save" }), createTextVNode(" " + toDisplayString(unref(saving) ? "Saving..." : "Save"), 1)], 8, ["disabled"])])
					], 32)];
				}),
				_: 1
			}, _parent));
			else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
// app/pages/settings/membership-fees/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/settings/membership-fees/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var membership_fees_default = index_vue_vue_type_script_setup_true_lang_default;

export { membership_fees_default as default };
//# sourceMappingURL=membership-fees-xY9sYFNI.mjs.map
