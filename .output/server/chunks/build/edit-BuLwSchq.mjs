import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { u as useEventStore } from './event-BZ3ugBk3.mjs';
import { u as useEventRegistrationStore } from './event-registration-C-87FXuO.mjs';
import { c as useAuthStore, a as useRouter, N as NuxtLink } from '../virtual/entry.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { L as LaravelErrors_default } from './LaravelErrors-DQXplzNm.mjs';
import { I as Input_default } from './Input-C-OeTFsn.mjs';
import { P as PropertyInputView_default } from './PropertyInputView-DcL-DSvq.mjs';
import { F as FieldValue_default } from './FieldValue-CczuOXiH.mjs';
import { useRoute } from 'vue-router';
import { v as defineComponent, I as watch, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, j as createVNode, a2 as createTextVNode, u as unref, Z as ssrRenderAttr, $ as includeBooleanAttr, a0 as ssrLooseContain, a1 as ssrLooseEqual, _ as ssrInterpolate, ag as ssrRenderDynamicModel, D as ref, r as reactive, E as computed, X as useSSRContext } from '../_/vue.mjs';
import 'pinia';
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
import 'unhead/utils';
import 'axios';
import './institute-1eVug-oX.mjs';

// app/pages/event-list/[id]/registrations/[editId]/edit.vue?vue&type=script&setup=true&lang.ts
var edit_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "edit",
	__ssrInlineRender: true,
	setup(__props) {
		const eventStore = useEventStore();
		const registrationStore = useEventRegistrationStore();
		useAuthStore();
		const route = useRoute();
		useRouter();
		const eventId = Number(route.params.id);
		const editId = Number(route.params.editId);
		const state = ref("loading");
		const errors = ref({});
		const form = reactive({
			user_id: 0,
			name: "",
			phone: "",
			email: "",
			designation: "",
			institute_id: null,
			institute_name: null,
			registration_data: {},
			event_registration_category_id: null,
			declaration_accepted: false,
			registration_fee: null,
			registration_currency: null
		});
		const categories = computed(() => registrationStore.registrationCategories ?? []);
		const dynamicFormData = reactive({});
		watch(() => form.event_registration_category_id, (val) => {
			if (val == null) return;
			const selected = categories.value.find((c) => Number(c.id) === Number(val));
			if (selected) {
				form.registration_fee = selected.registration_fee ?? form.registration_fee;
				form.registration_currency = selected.registration_currency ?? form.registration_currency;
			}
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Edit Registration",
				subtitle: "Update the registrant's details, category and fee.",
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
					{
						label: "Registration",
						to: `/event-list/${unref(eventId)}/registrations/${unref(editId)}`
					},
					{ label: "Edit" }
				]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(BackButton_default, null, null, _parent, _scopeId));
						_push(ssrRenderNuxtLink(NuxtLink, {
							to: `/event-list/${_ctx.$route.params.id}/registrations/${_ctx.$route.params.editId}`,
							class: "ui-btn-outline"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`<i class="far fa-eye"${_scopeId}></i> View Details `);
								else return [createVNode("i", { class: "far fa-eye" }), createTextVNode(" View Details ")];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(BackButton_default), createVNode(NuxtLink, {
						to: `/event-list/${_ctx.$route.params.id}/registrations/${_ctx.$route.params.editId}`,
						class: "ui-btn-outline"
					}, {
						default: withCtx(() => [createVNode("i", { class: "far fa-eye" }), createTextVNode(" View Details ")]),
						_: 1
					}, 8, ["to"])];
				}),
				_: 1
			}, _parent));
			if (state.value == "loading" || state.value == "submitting") _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (state.value == "error") _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-exclamation-triangle",
				tone: "error",
				message: "Failed to load the registration."
			}, null, _parent));
			else {
				_push(`<form class="ui-card space-y-8 p-5 md:p-8"><section class="space-y-4"><h2 class="border-b border-ink-100 pb-2 text-lg font-extrabold text-ink-900">Personal Information</h2><div class="grid grid-cols-1 gap-5 md:grid-cols-2"><div><label class="ui-label" for="reg-name">Full Name</label><input id="reg-name"${ssrRenderAttr("value", form.name)} type="text" class="ui-input">`);
				_push(ssrRenderComponent(LaravelErrors_default, { errors: errors.value.name }, null, _parent));
				_push(`</div><div><label class="ui-label" for="reg-phone">Phone</label><input id="reg-phone"${ssrRenderAttr("value", form.phone)} type="tel" class="ui-input">`);
				_push(ssrRenderComponent(LaravelErrors_default, { errors: errors.value.phone }, null, _parent));
				_push(`</div><div><label class="ui-label" for="reg-email">Email</label><input id="reg-email"${ssrRenderAttr("value", form.email)} type="email" class="ui-input">`);
				_push(ssrRenderComponent(LaravelErrors_default, { errors: errors.value.email }, null, _parent));
				_push(`</div><div><label class="ui-label" for="reg-designation">Designation</label><input id="reg-designation"${ssrRenderAttr("value", form.designation)} type="text" class="ui-input">`);
				_push(ssrRenderComponent(LaravelErrors_default, { errors: errors.value.designation }, null, _parent));
				_push(`</div><div class="md:col-span-2"><label class="ui-label">Institute</label>`);
				_push(ssrRenderComponent(Input_default, {
					modelValue: form.institute_id,
					"onUpdate:modelValue": ($event) => form.institute_id = $event
				}, null, _parent));
				_push(ssrRenderComponent(LaravelErrors_default, { errors: errors.value.institute_id }, null, _parent));
				_push(`</div></div></section><section class="space-y-4"><h2 class="border-b border-ink-100 pb-2 text-lg font-extrabold text-ink-900">Registration Category</h2><div class="grid grid-cols-1 gap-5 md:grid-cols-3"><div><label class="ui-label" for="reg-category">Category</label><select id="reg-category" class="ui-input"><option${ssrRenderAttr("value", null)} disabled${includeBooleanAttr(Array.isArray(form.event_registration_category_id) ? ssrLooseContain(form.event_registration_category_id, null) : ssrLooseEqual(form.event_registration_category_id, null)) ? " selected" : ""}>-- Select Registration Category --</option><!--[-->`);
				ssrRenderList(categories.value, (category) => {
					_push(`<option${ssrRenderAttr("value", Number(category.id))}${includeBooleanAttr(Array.isArray(form.event_registration_category_id) ? ssrLooseContain(form.event_registration_category_id, Number(category.id)) : ssrLooseEqual(form.event_registration_category_id, Number(category.id))) ? " selected" : ""}>${ssrInterpolate(category.name)}</option>`);
				});
				_push(`<!--]--></select>`);
				_push(ssrRenderComponent(LaravelErrors_default, { errors: errors.value.event_registration_category_id }, null, _parent));
				_push(`</div><div><label class="ui-label" for="reg-fee">Registration Fee</label><input id="reg-fee"${ssrRenderAttr("value", form.registration_fee)} type="number" step="0.01" class="ui-input">`);
				_push(ssrRenderComponent(LaravelErrors_default, { errors: errors.value.registration_fee }, null, _parent));
				_push(`</div><div><label class="ui-label" for="reg-currency">Currency</label><input id="reg-currency"${ssrRenderAttr("value", form.registration_currency)} type="text" class="ui-input" placeholder="e.g., BDT, USD">`);
				_push(ssrRenderComponent(LaravelErrors_default, { errors: errors.value.registration_currency }, null, _parent));
				_push(`</div></div></section>`);
				if (form.registration_data && Object.keys(form.registration_data).length) {
					_push(`<section class="space-y-4"><h2 class="border-b border-ink-100 pb-2 text-lg font-extrabold text-ink-900">Other Information</h2><div class="grid grid-cols-1 gap-x-6 gap-y-8 md:grid-cols-2"><!--[-->`);
					ssrRenderList(unref(eventStore).event?.event_properties || [], (property) => {
						_push(`<div>`);
						_push(ssrRenderComponent(PropertyInputView_default, {
							property,
							modelValue: dynamicFormData[property.id],
							"onUpdate:modelValue": ($event) => dynamicFormData[property.id] = $event
						}, {
							error: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(LaravelErrors_default, { errors: errors.value[`registration_data.${property.id}.value`] }, null, _parent, _scopeId));
								else return [createVNode(LaravelErrors_default, { errors: errors.value[`registration_data.${property.id}.value`] }, null, 8, ["errors"])];
							}),
							_: 2
						}, _parent));
						if (property.input_type == "file") _push(ssrRenderComponent(FieldValue_default, {
							class: "mt-2 font-semibold",
							regData: form.registration_data?.[property.id] || {}
						}, null, _parent));
						else _push(`<!---->`);
						_push(`</div>`);
					});
					_push(`<!--]--></div></section>`);
				} else _push(`<!---->`);
				_push(`<section class="space-y-2"><label for="dec" class="flex items-start gap-3 text-sm text-ink-800"><input id="dec" type="checkbox" class="mt-0.5 size-4 shrink-0 accent-brand-600"${ssrRenderDynamicModel("checkbox", form.declaration_accepted, void 0)}><span> I hereby declare that the above information is true and correct. I agree to abide by the rules and regulations of the BSPMR. </span></label>`);
				_push(ssrRenderComponent(LaravelErrors_default, { errors: errors.value.declaration_accepted }, null, _parent));
				_push(`</section><div class="flex items-center justify-end gap-3 border-t border-ink-100 pt-5"><button type="submit" class="ui-btn-primary"${includeBooleanAttr(state.value === "submitting") ? " disabled" : ""}><i class="fas fa-save"></i> ${ssrInterpolate(state.value == "submitting" ? "Saving..." : "Save Changes")}</button></div></form>`);
			}
			_push(`</div>`);
		};
	}
});
// app/pages/event-list/[id]/registrations/[editId]/edit.vue
var _sfc_setup = edit_vue_vue_type_script_setup_true_lang_default.setup;
edit_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/event-list/[id]/registrations/[editId]/edit.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var edit_default = edit_vue_vue_type_script_setup_true_lang_default;

export { edit_default as default };
//# sourceMappingURL=edit-BuLwSchq.mjs.map
