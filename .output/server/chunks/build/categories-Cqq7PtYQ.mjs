import { u as useConferenceAdmin } from './useConferenceAdmin-CX2IG5gg.mjs';
import { u as useNuxtApp } from '../virtual/entry.mjs';
import { t as toast } from './toast-CyL3Wpg9.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { H as Head_default } from './Head-BFc3ch5a.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { O as OverlyModal_default } from './OverlyModal-C_SYvKSQ.mjs';
import { F as Field_default } from './Field-B5UEEx2S.mjs';
import { v as defineComponent, n as inject, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, j as createVNode, a2 as createTextVNode, u as unref, _ as ssrInterpolate, a7 as ssrRenderClass, Z as ssrRenderAttr, ac as withDirectives, ae as vModelText, $ as includeBooleanAttr, a0 as ssrLooseContain, a1 as ssrLooseEqual, ad as vModelSelect, ag as ssrRenderDynamicModel, a9 as withModifiers, a3 as toDisplayString, ai as vModelCheckbox, aa as openBlock, ab as createBlock, N as createCommentVNode, D as ref, E as computed, X as useSSRContext } from '../_/vue.mjs';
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
import './nuxt-link-ssr-render-D8MenVSh.mjs';
import './LaravelErrors-DQXplzNm.mjs';

// app/pages/conference-admin/[id]/categories.vue?vue&type=script&setup=true&lang.ts
var categories_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "categories",
	__ssrInlineRender: true,
	setup(__props) {
		const conference = inject("conference");
		const { api, base, errorMessage, fieldErrors, money } = useConferenceAdmin();
		const { $swal } = useNuxtApp();
		const url = computed(() => `${base}/conferences/${conference.value.id}/categories`);
		const categories = ref([]);
		const loading = ref(true);
		async function load() {
			loading.value = true;
			try {
				categories.value = (await api.get(url.value)).data;
			} catch (error) {
				$swal.fire("Error", errorMessage(error), "error");
			} finally {
				loading.value = false;
			}
		}
		const editing = ref(null);
		const errors = ref({});
		const saving = ref(false);
		function openForm(category) {
			errors.value = {};
			editing.value = {
				name: "",
				description: "",
				currency: "BDT",
				regular_fee: null,
				early_bird_fee: null,
				requires_member_verification: false,
				required_member_type: null,
				is_active: true,
				sort_order: categories.value.length
			};
		}
		async function save() {
			saving.value = true;
			errors.value = {};
			const payload = {
				...editing.value,
				early_bird_fee: editing.value.early_bird_fee === "" ? null : editing.value.early_bird_fee
			};
			try {
				if (payload.id) await api.put(`${url.value}/${payload.id}`, payload);
				else await api.post(url.value, payload);
				editing.value = null;
				toast.success("Saved");
				await load();
			} catch (error) {
				errors.value = fieldErrors(error);
				if (!Object.keys(errors.value).length) $swal.fire("Error", errorMessage(error), "error");
			} finally {
				saving.value = false;
			}
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(Head_default, {
				title: "Fees & categories",
				subtitle: "Early-bird fee applies until the early-bird deadline set in Settings."
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<button type="button" class="ui-btn-primary"${_scopeId}><i class="far fa-plus"${_scopeId}></i> Add category</button>`);
					else return [createVNode("button", {
						type: "button",
						class: "ui-btn-primary",
						onClick: ($event) => openForm()
					}, [createVNode("i", { class: "far fa-plus" }), createTextVNode(" Add category")], 8, ["onClick"])];
				}),
				_: 1
			}, _parent));
			if (unref(loading)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (!unref(categories).length) _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-tags",
				message: "No category yet."
			}, null, _parent));
			else {
				_push(`<!--[--><div class="ui-card hidden overflow-x-auto md:block"><table class="min-w-full text-sm"><thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600"><tr><th class="px-4 py-3 text-left">Category</th><th class="px-4 py-3 text-right">Early-bird</th><th class="px-4 py-3 text-right">Regular</th><th class="px-4 py-3 text-center">Member check</th><th class="px-4 py-3 text-center">Registrations</th><th class="px-4 py-3 text-center">Active</th><th class="px-4 py-3"></th></tr></thead><tbody><!--[-->`);
				ssrRenderList(unref(categories), (cat) => {
					_push(`<tr class="border-t border-ink-100 hover:bg-ink-50"><td class="px-4 py-3"><p class="font-bold text-ink-900">${ssrInterpolate(cat.name)}</p><p class="text-xs text-ink-600">${ssrInterpolate(cat.description)}</p></td><td class="px-4 py-3 text-right">${ssrInterpolate(cat.early_bird_fee !== null ? unref(money)(cat.early_bird_fee, cat.currency) : "—")}</td><td class="px-4 py-3 text-right font-semibold text-ink-900">${ssrInterpolate(unref(money)(cat.regular_fee, cat.currency))}</td><td class="px-4 py-3 text-center">${ssrInterpolate(cat.requires_member_verification ? cat.required_member_type || "Any member" : "—")}</td><td class="px-4 py-3 text-center">${ssrInterpolate(cat.registrations_count)}</td><td class="px-4 py-3 text-center"><i class="${ssrRenderClass([cat.is_active ? "fa-check text-green-600" : "fa-times text-ink-400", "far"])}"></i></td><td class="px-4 py-3"><div class="flex justify-end gap-1"><button type="button" class="flex size-9 items-center justify-center rounded-full text-ink-600 hover:bg-brand-50 hover:text-brand-700" aria-label="Edit"><i class="far fa-edit"></i></button><button type="button" class="flex size-9 items-center justify-center rounded-full text-red-600 hover:bg-red-50" aria-label="Delete"><i class="far fa-trash"></i></button></div></td></tr>`);
				});
				_push(`<!--]--></tbody></table></div><div class="space-y-3 md:hidden"><!--[-->`);
				ssrRenderList(unref(categories), (cat) => {
					_push(`<div class="ui-card space-y-3 p-4"><div class="flex items-start justify-between gap-3"><div class="min-w-0"><p class="font-bold text-ink-900">${ssrInterpolate(cat.name)}</p>`);
					if (cat.description) _push(`<p class="text-xs text-ink-600">${ssrInterpolate(cat.description)}</p>`);
					else _push(`<!---->`);
					_push(`</div><span class="${ssrRenderClass([cat.is_active ? "bg-green-50 text-green-700" : "bg-ink-100 text-ink-600", "shrink-0 rounded-full px-2.5 py-1 text-xs font-bold"])}">${ssrInterpolate(cat.is_active ? "Active" : "Inactive")}</span></div><dl class="grid grid-cols-2 gap-2 text-sm"><div><dt class="text-xs text-ink-500">Early-bird</dt><dd class="font-semibold">${ssrInterpolate(cat.early_bird_fee !== null ? unref(money)(cat.early_bird_fee, cat.currency) : "—")}</dd></div><div><dt class="text-xs text-ink-500">Regular</dt><dd class="font-semibold">${ssrInterpolate(unref(money)(cat.regular_fee, cat.currency))}</dd></div><div><dt class="text-xs text-ink-500">Member check</dt><dd class="font-semibold">${ssrInterpolate(cat.requires_member_verification ? cat.required_member_type || "Any member" : "—")}</dd></div><div><dt class="text-xs text-ink-500">Registrations</dt><dd class="font-semibold">${ssrInterpolate(cat.registrations_count)}</dd></div></dl><div class="flex gap-2"><button type="button" class="ui-btn-outline flex-1 !py-2"><i class="far fa-edit"></i> Edit</button><button type="button" class="ui-btn-outline !py-2 !text-red-600" aria-label="Delete"><i class="far fa-trash"></i></button></div></div>`);
				});
				_push(`<!--]--></div><!--]-->`);
			}
			if (unref(editing)) _push(ssrRenderComponent(OverlyModal_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<form class="space-y-5 p-5 md:p-6"${_scopeId}><h3 class="text-lg font-extrabold text-ink-900"${_scopeId}>${ssrInterpolate(unref(editing).id ? "Edit category" : "Add category")}</h3><div class="grid gap-4 md:grid-cols-2"${_scopeId}>`);
						_push(ssrRenderComponent(Field_default, {
							label: "Name",
							required: "",
							errors: unref(errors).name,
							class: "md:col-span-2"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`<input${ssrRenderAttr("value", unref(editing).name)} class="ui-input" placeholder="BSPMR Member"${_scopeId}>`);
								else return [withDirectives(createVNode("input", {
									"onUpdate:modelValue": ($event) => unref(editing).name = $event,
									class: "ui-input",
									placeholder: "BSPMR Member"
								}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(editing).name]])];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(Field_default, {
							label: "Description",
							errors: unref(errors).description,
							class: "md:col-span-2",
							hint: "Optional short note"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`<input${ssrRenderAttr("value", unref(editing).description)} class="ui-input"${_scopeId}>`);
								else return [withDirectives(createVNode("input", {
									"onUpdate:modelValue": ($event) => unref(editing).description = $event,
									class: "ui-input"
								}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(editing).description]])];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(Field_default, {
							label: "Currency",
							required: "",
							errors: unref(errors).currency
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`<select class="ui-input"${_scopeId}><option value="BDT"${includeBooleanAttr(Array.isArray(unref(editing).currency) ? ssrLooseContain(unref(editing).currency, "BDT") : ssrLooseEqual(unref(editing).currency, "BDT")) ? " selected" : ""}${_scopeId}>BDT (৳)</option><option value="USD"${includeBooleanAttr(Array.isArray(unref(editing).currency) ? ssrLooseContain(unref(editing).currency, "USD") : ssrLooseEqual(unref(editing).currency, "USD")) ? " selected" : ""}${_scopeId}>USD (\$)</option></select>`);
								else return [withDirectives(createVNode("select", {
									"onUpdate:modelValue": ($event) => unref(editing).currency = $event,
									class: "ui-input"
								}, [createVNode("option", { value: "BDT" }, "BDT (৳)"), createVNode("option", { value: "USD" }, "USD ($)")], 8, ["onUpdate:modelValue"]), [[vModelSelect, unref(editing).currency]])];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(Field_default, {
							label: "Sort order",
							errors: unref(errors).sort_order
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`<input${ssrRenderAttr("value", unref(editing).sort_order)} type="number" min="0" class="ui-input"${_scopeId}>`);
								else return [withDirectives(createVNode("input", {
									"onUpdate:modelValue": ($event) => unref(editing).sort_order = $event,
									type: "number",
									min: "0",
									class: "ui-input"
								}, null, 8, ["onUpdate:modelValue"]), [[
									vModelText,
									unref(editing).sort_order,
									void 0,
									{ number: true }
								]])];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(Field_default, {
							label: "Early-bird fee",
							errors: unref(errors).early_bird_fee,
							hint: "Empty = no early-bird price"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`<input${ssrRenderAttr("value", unref(editing).early_bird_fee)} type="number" min="0" step="0.01" class="ui-input"${_scopeId}>`);
								else return [withDirectives(createVNode("input", {
									"onUpdate:modelValue": ($event) => unref(editing).early_bird_fee = $event,
									type: "number",
									min: "0",
									step: "0.01",
									class: "ui-input"
								}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(editing).early_bird_fee]])];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(Field_default, {
							label: "Regular fee",
							required: "",
							errors: unref(errors).regular_fee
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`<input${ssrRenderAttr("value", unref(editing).regular_fee)} type="number" min="0" step="0.01" class="ui-input"${_scopeId}>`);
								else return [withDirectives(createVNode("input", {
									"onUpdate:modelValue": ($event) => unref(editing).regular_fee = $event,
									type: "number",
									min: "0",
									step: "0.01",
									class: "ui-input"
								}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(editing).regular_fee]])];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</div><label class="flex items-center gap-2 text-sm font-semibold text-ink-900"${_scopeId}><input${ssrRenderDynamicModel("checkbox", unref(editing).requires_member_verification, void 0)} type="checkbox" class="size-4 accent-brand-600"${_scopeId}> Verify BMDC number against active BSPMR members </label>`);
						if (unref(editing).requires_member_verification) _push(ssrRenderComponent(Field_default, {
							label: "Required membership",
							errors: unref(errors).required_member_type
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`<select class="ui-input md:!w-72"${_scopeId}><option${ssrRenderAttr("value", null)}${includeBooleanAttr(Array.isArray(unref(editing).required_member_type) ? ssrLooseContain(unref(editing).required_member_type, null) : ssrLooseEqual(unref(editing).required_member_type, null)) ? " selected" : ""}${_scopeId}>Any active member</option><option value="Life Member"${includeBooleanAttr(Array.isArray(unref(editing).required_member_type) ? ssrLooseContain(unref(editing).required_member_type, "Life Member") : ssrLooseEqual(unref(editing).required_member_type, "Life Member")) ? " selected" : ""}${_scopeId}>Life Member only</option><option value="General Member"${includeBooleanAttr(Array.isArray(unref(editing).required_member_type) ? ssrLooseContain(unref(editing).required_member_type, "General Member") : ssrLooseEqual(unref(editing).required_member_type, "General Member")) ? " selected" : ""}${_scopeId}>General Member only</option></select>`);
								else return [withDirectives(createVNode("select", {
									"onUpdate:modelValue": ($event) => unref(editing).required_member_type = $event,
									class: "ui-input md:!w-72"
								}, [
									createVNode("option", { value: null }, "Any active member"),
									createVNode("option", { value: "Life Member" }, "Life Member only"),
									createVNode("option", { value: "General Member" }, "General Member only")
								], 8, ["onUpdate:modelValue"]), [[vModelSelect, unref(editing).required_member_type]])];
							}),
							_: 1
						}, _parent, _scopeId));
						else _push(`<!---->`);
						_push(`<label class="flex items-center gap-2 text-sm font-semibold text-ink-900"${_scopeId}><input${ssrRenderDynamicModel("checkbox", unref(editing).is_active, void 0)} type="checkbox" class="size-4 accent-brand-600"${_scopeId}> Active (shown on the registration form) </label><div class="flex justify-end gap-2 border-t border-ink-100 pt-4"${_scopeId}><button type="button" class="ui-btn-outline"${_scopeId}>Cancel</button><button type="submit" class="ui-btn-primary"${includeBooleanAttr(unref(saving)) ? " disabled" : ""}${_scopeId}>Save</button></div></form>`);
					} else return [createVNode("form", {
						class: "space-y-5 p-5 md:p-6",
						onSubmit: withModifiers(save, ["prevent"])
					}, [
						createVNode("h3", { class: "text-lg font-extrabold text-ink-900" }, toDisplayString(unref(editing).id ? "Edit category" : "Add category"), 1),
						createVNode("div", { class: "grid gap-4 md:grid-cols-2" }, [
							createVNode(Field_default, {
								label: "Name",
								required: "",
								errors: unref(errors).name,
								class: "md:col-span-2"
							}, {
								default: withCtx(() => [withDirectives(createVNode("input", {
									"onUpdate:modelValue": ($event) => unref(editing).name = $event,
									class: "ui-input",
									placeholder: "BSPMR Member"
								}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(editing).name]])]),
								_: 1
							}, 8, ["errors"]),
							createVNode(Field_default, {
								label: "Description",
								errors: unref(errors).description,
								class: "md:col-span-2",
								hint: "Optional short note"
							}, {
								default: withCtx(() => [withDirectives(createVNode("input", {
									"onUpdate:modelValue": ($event) => unref(editing).description = $event,
									class: "ui-input"
								}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(editing).description]])]),
								_: 1
							}, 8, ["errors"]),
							createVNode(Field_default, {
								label: "Currency",
								required: "",
								errors: unref(errors).currency
							}, {
								default: withCtx(() => [withDirectives(createVNode("select", {
									"onUpdate:modelValue": ($event) => unref(editing).currency = $event,
									class: "ui-input"
								}, [createVNode("option", { value: "BDT" }, "BDT (৳)"), createVNode("option", { value: "USD" }, "USD ($)")], 8, ["onUpdate:modelValue"]), [[vModelSelect, unref(editing).currency]])]),
								_: 1
							}, 8, ["errors"]),
							createVNode(Field_default, {
								label: "Sort order",
								errors: unref(errors).sort_order
							}, {
								default: withCtx(() => [withDirectives(createVNode("input", {
									"onUpdate:modelValue": ($event) => unref(editing).sort_order = $event,
									type: "number",
									min: "0",
									class: "ui-input"
								}, null, 8, ["onUpdate:modelValue"]), [[
									vModelText,
									unref(editing).sort_order,
									void 0,
									{ number: true }
								]])]),
								_: 1
							}, 8, ["errors"]),
							createVNode(Field_default, {
								label: "Early-bird fee",
								errors: unref(errors).early_bird_fee,
								hint: "Empty = no early-bird price"
							}, {
								default: withCtx(() => [withDirectives(createVNode("input", {
									"onUpdate:modelValue": ($event) => unref(editing).early_bird_fee = $event,
									type: "number",
									min: "0",
									step: "0.01",
									class: "ui-input"
								}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(editing).early_bird_fee]])]),
								_: 1
							}, 8, ["errors"]),
							createVNode(Field_default, {
								label: "Regular fee",
								required: "",
								errors: unref(errors).regular_fee
							}, {
								default: withCtx(() => [withDirectives(createVNode("input", {
									"onUpdate:modelValue": ($event) => unref(editing).regular_fee = $event,
									type: "number",
									min: "0",
									step: "0.01",
									class: "ui-input"
								}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(editing).regular_fee]])]),
								_: 1
							}, 8, ["errors"])
						]),
						createVNode("label", { class: "flex items-center gap-2 text-sm font-semibold text-ink-900" }, [withDirectives(createVNode("input", {
							"onUpdate:modelValue": ($event) => unref(editing).requires_member_verification = $event,
							type: "checkbox",
							class: "size-4 accent-brand-600"
						}, null, 8, ["onUpdate:modelValue"]), [[vModelCheckbox, unref(editing).requires_member_verification]]), createTextVNode(" Verify BMDC number against active BSPMR members ")]),
						unref(editing).requires_member_verification ? (openBlock(), createBlock(Field_default, {
							key: 0,
							label: "Required membership",
							errors: unref(errors).required_member_type
						}, {
							default: withCtx(() => [withDirectives(createVNode("select", {
								"onUpdate:modelValue": ($event) => unref(editing).required_member_type = $event,
								class: "ui-input md:!w-72"
							}, [
								createVNode("option", { value: null }, "Any active member"),
								createVNode("option", { value: "Life Member" }, "Life Member only"),
								createVNode("option", { value: "General Member" }, "General Member only")
							], 8, ["onUpdate:modelValue"]), [[vModelSelect, unref(editing).required_member_type]])]),
							_: 1
						}, 8, ["errors"])) : createCommentVNode("", true),
						createVNode("label", { class: "flex items-center gap-2 text-sm font-semibold text-ink-900" }, [withDirectives(createVNode("input", {
							"onUpdate:modelValue": ($event) => unref(editing).is_active = $event,
							type: "checkbox",
							class: "size-4 accent-brand-600"
						}, null, 8, ["onUpdate:modelValue"]), [[vModelCheckbox, unref(editing).is_active]]), createTextVNode(" Active (shown on the registration form) ")]),
						createVNode("div", { class: "flex justify-end gap-2 border-t border-ink-100 pt-4" }, [createVNode("button", {
							type: "button",
							class: "ui-btn-outline",
							onClick: ($event) => editing.value = null
						}, "Cancel", 8, ["onClick"]), createVNode("button", {
							type: "submit",
							class: "ui-btn-primary",
							disabled: unref(saving)
						}, "Save", 8, ["disabled"])])
					], 32)];
				}),
				_: 1
			}, _parent));
			else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
// app/pages/conference-admin/[id]/categories.vue
var _sfc_setup = categories_vue_vue_type_script_setup_true_lang_default.setup;
categories_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/conference-admin/[id]/categories.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var categories_default = categories_vue_vue_type_script_setup_true_lang_default;

export { categories_default as default };
//# sourceMappingURL=categories-Cqq7PtYQ.mjs.map
