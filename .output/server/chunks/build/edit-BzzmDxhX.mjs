import { b as useRoute, n as navigateTo, u as useNuxtApp } from '../virtual/entry.mjs';
import { u as useEventRegistrationStore } from './event-registration-C-87FXuO.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { P as PropertyInputView_default } from './PropertyInputView-DcL-DSvq.mjs';
import { L as LaravelErrors_default } from './LaravelErrors-DQXplzNm.mjs';
import { F as FieldValue_default } from './FieldValue-CczuOXiH.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, j as createVNode, u as unref, D as ref, r as reactive, I as watch, Z as ssrRenderAttr, _ as ssrInterpolate, $ as includeBooleanAttr, X as useSSRContext } from '../_/vue.mjs';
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

// app/components/my-registration/Form.vue?vue&type=script&setup=true&lang.ts
var Form_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Form",
	__ssrInlineRender: true,
	props: { registration: {
		type: Object,
		required: true
	} },
	emits: ["updated"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const { $swal } = useNuxtApp();
		useEventRegistrationStore();
		const dynamicFormData = reactive({});
		const form = reactive({
			name: props.registration.name || "",
			phone: props.registration.phone || "",
			email: props.registration.email || "",
			designation: props.registration.designation || "",
			institute_name: props.registration.institute_name || "",
			event_registration_category_id: props.registration.registration_category.id || "",
			declaration_accepted: props.registration.declaration_accepted ? 1 : 0,
			registration_category_data: {
				id: props.registration.registration_category?.id || "",
				name: props.registration.registration_category?.name || ""
			},
			registration_fee: props.registration.registration_fee || "",
			registration_currency: props.registration.registration_currency || "",
			payment_info: {
				method: props.registration.payment_info?.method || "",
				reference: props.registration.payment_info?.reference || "",
				amount: props.registration.payment_info?.amount || "",
				paid_at: props.registration.payment_info?.paid_at || ""
			}
		});
		const errors = ref({});
		const submitting = ref(false);
		watch(() => {
			return { ...props.registration.registration_data };
		}, (regData) => {
			Object.keys(regData || {}).forEach((propId) => {
				dynamicFormData[propId] = regData[propId]?.value;
			});
		}, { immediate: true });
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<form${ssrRenderAttrs(mergeProps({ class: "ui-card max-w-5xl space-y-5 p-5 md:p-8" }, _attrs))}><div class="grid gap-5 md:grid-cols-2"><div><label class="ui-label">Full Name</label><input${ssrRenderAttr("value", unref(form).name)} type="text" class="ui-input">`);
			if (unref(errors).name) _push(`<p class="mt-1.5 text-sm font-medium text-red-600">${ssrInterpolate(unref(errors).name[0])}</p>`);
			else _push(`<!---->`);
			_push(`</div><div><label class="ui-label">Phone (not editable)</label><input${ssrRenderAttr("value", unref(form).phone)} type="text" class="ui-input" readonly></div><div><label class="ui-label">Email</label><input${ssrRenderAttr("value", unref(form).email)} type="email" class="ui-input">`);
			if (unref(errors).email) _push(`<p class="mt-1.5 text-sm font-medium text-red-600">${ssrInterpolate(unref(errors).email[0])}</p>`);
			else _push(`<!---->`);
			_push(`</div><div><label class="ui-label">Designation</label><input${ssrRenderAttr("value", unref(form).designation)} type="text" class="ui-input"></div><div class="md:col-span-2"><label class="ui-label">Institute</label><input${ssrRenderAttr("value", unref(form).institute_name)} type="text" class="ui-input"></div></div><hr class="border-ink-100">`);
			if (__props.registration.registration_data && Object.keys(__props.registration.registration_data).length) {
				_push(`<div><h2 class="mb-4 text-base font-extrabold text-ink-900">Other Information</h2><!--[-->`);
				ssrRenderList(__props.registration.event?.event_properties || [], (property) => {
					_push(`<div class="mb-6">`);
					_push(ssrRenderComponent(PropertyInputView_default, {
						property,
						modelValue: unref(dynamicFormData)[property.id],
						"onUpdate:modelValue": ($event) => unref(dynamicFormData)[property.id] = $event
					}, {
						error: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(ssrRenderComponent(LaravelErrors_default, { errors: unref(errors)[`registration_data.${property.id}`] }, null, _parent, _scopeId));
							else return [createVNode(LaravelErrors_default, { errors: unref(errors)[`registration_data.${property.id}`] }, null, 8, ["errors"])];
						}),
						_: 2
					}, _parent));
					if (property.input_type == "file") _push(ssrRenderComponent(FieldValue_default, {
						class: "mt-2 w-full font-semibold",
						regData: props.registration?.registration_data?.[property.id] || {}
					}, {
						image: withCtx(({ src }, _push, _parent, _scopeId) => {
							if (_push) _push(`<div class="sm:w-2/4 lg:w-1/4"${_scopeId}><img${ssrRenderAttr("src", src)} alt="" class="rounded-xl border border-ink-100"${_scopeId}></div>`);
							else return [createVNode("div", { class: "sm:w-2/4 lg:w-1/4" }, [createVNode("img", {
								src,
								alt: "",
								class: "rounded-xl border border-ink-100"
							}, null, 8, ["src"])])];
						}),
						_: 2
					}, _parent));
					else _push(`<!---->`);
					_push(`</div>`);
				});
				_push(`<!--]--></div>`);
			} else _push(`<!---->`);
			_push(`<div class="flex justify-end"><button type="submit" class="ui-btn-primary"${includeBooleanAttr(unref(submitting)) ? " disabled" : ""}><i class="fas fa-save"></i>`);
			if (!unref(submitting)) _push(`<span>Save Changes</span>`);
			else _push(`<span>Saving...</span>`);
			_push(`</button></div></form>`);
		};
	}
});
// app/components/my-registration/Form.vue
var _sfc_setup$1 = Form_vue_vue_type_script_setup_true_lang_default.setup;
Form_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/my-registration/Form.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var Form_default = Object.assign(Form_vue_vue_type_script_setup_true_lang_default, { __name: "MyRegistrationForm" });
// app/pages/my-registrations/[regId]/edit.vue?vue&type=script&setup=true&lang.ts
var edit_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "edit",
	__ssrInlineRender: true,
	setup(__props) {
		const route = useRoute();
		const id = Number(route.params.regId);
		useEventRegistrationStore();
		const loading = ref(true);
		const registration = ref(null);
		const handleUpdated = async () => {
			await navigateTo(`/my-registrations/${id}/show`);
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Edit Registration",
				subtitle: "Update your registration details.",
				crumbs: [
					{
						label: "Dashboard",
						to: "/dashboard"
					},
					{
						label: "My Event Activities",
						to: "/my-registrations"
					},
					{ label: "Edit" }
				]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(BackButton_default, null, null, _parent, _scopeId));
					else return [createVNode(BackButton_default)];
				}),
				_: 1
			}, _parent));
			if (unref(loading)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (unref(registration)) _push(ssrRenderComponent(Form_default, {
				registration: unref(registration),
				onUpdated: handleUpdated
			}, null, _parent));
			else _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-exclamation-triangle",
				tone: "error",
				message: "No registration found"
			}, null, _parent));
			_push(`</div>`);
		};
	}
});
// app/pages/my-registrations/[regId]/edit.vue
var _sfc_setup = edit_vue_vue_type_script_setup_true_lang_default.setup;
edit_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/my-registrations/[regId]/edit.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var edit_default = edit_vue_vue_type_script_setup_true_lang_default;

export { edit_default as default };
//# sourceMappingURL=edit-BzzmDxhX.mjs.map
