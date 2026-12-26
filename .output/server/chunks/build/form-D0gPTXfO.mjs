import { u as useNuxtApp, c as useAuthStore, a as useRouter, b as useRoute } from '../virtual/entry.mjs';
import { u as useUserStore } from './user-tYs5Neib.mjs';
import { u as useEventStore } from './event-BZ3ugBk3.mjs';
import { u as useEventRegistrationStore } from './event-registration-C-87FXuO.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { L as LaravelErrors_default } from './LaravelErrors-DQXplzNm.mjs';
import { I as Input_default } from './Input-C-OeTFsn.mjs';
import { P as PropertyInputView_default } from './PropertyInputView-DcL-DSvq.mjs';
import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, j as createVNode, u as unref, Z as ssrRenderAttr, $ as includeBooleanAttr, _ as ssrInterpolate, a7 as ssrRenderClass, a0 as ssrLooseContain, a1 as ssrLooseEqual, ag as ssrRenderDynamicModel, D as ref, E as computed, r as reactive, X as useSSRContext } from '../_/vue.mjs';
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
import './institute-1eVug-oX.mjs';

// app/pages/event-list/[id]/form.vue?vue&type=script&setup=true&lang.ts
var form_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "form",
	__ssrInlineRender: true,
	setup(__props) {
		const { $swal } = useNuxtApp();
		useUserStore();
		const eventStore = useEventStore();
		useEventRegistrationStore();
		useAuthStore();
		useRouter();
		useRoute();
		const state = ref("loading");
		const phoneQuery = ref("");
		const selectedUser = ref(null);
		const searching = ref(false);
		const searchError = ref(null);
		const notFound = ref(false);
		const userFieldsDisabled = computed(() => !!selectedUser.value);
		const form = reactive({
			user_id: 0,
			name: "",
			phone: "",
			email: "",
			designation: "",
			institute_id: null,
			registration_data: {},
			event_registration_category_id: "",
			declaration_accepted: 0
		});
		const errors = reactive({});
		const memberData = ref({});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Register a Participant",
				subtitle: unref(eventStore).event?.name,
				crumbs: [
					{
						label: "Admin",
						to: "/admin"
					},
					{
						label: "Manage Events",
						to: "/event-list"
					},
					{ label: "Registration Form" }
				]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(BackButton_default, null, null, _parent, _scopeId));
					else return [createVNode(BackButton_default)];
				}),
				_: 1
			}, _parent));
			_push(`<div class="ui-card p-5 md:p-8"><h2 class="mb-4 text-lg font-extrabold text-ink-900">User Lookup</h2><div class="grid grid-cols-1 items-end gap-3 md:grid-cols-[1fr_auto_auto]"><div><label for="phone-search" class="ui-label">Search by Phone</label><input id="phone-search"${ssrRenderAttr("value", unref(phoneQuery))} type="tel" class="ui-input" placeholder="01XXXXXXXXX"></div><button type="button" class="ui-btn-primary"${includeBooleanAttr(unref(searching) || !unref(phoneQuery)) ? " disabled" : ""}><i class="far fa-search"></i> ${ssrInterpolate(unref(searching) ? "Searching..." : "Search")}</button>`);
			if (unref(selectedUser)) _push(`<button type="button" class="ui-btn-outline"> Change User </button>`);
			else _push(`<!---->`);
			_push(`</div>`);
			if (unref(searchError)) _push(`<p class="mt-3 text-sm text-red-600">${ssrInterpolate(unref(searchError))}</p>`);
			else _push(`<!---->`);
			if (unref(selectedUser)) _push(`<div class="mt-5 rounded-xl border border-ink-100 bg-ink-50 p-4"><div class="mb-2 text-xs font-bold uppercase tracking-wide text-ink-500">Selected User</div><div class="grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2"><div class="min-w-0 break-words"><b class="text-ink-900">Name:</b> ${ssrInterpolate(unref(selectedUser).name)}</div><div class="min-w-0 break-words"><b class="text-ink-900">Phone:</b> ${ssrInterpolate(unref(selectedUser).phone)}</div><div class="min-w-0 break-words"><b class="text-ink-900">Email:</b> ${ssrInterpolate(unref(selectedUser).email)}</div><div class="min-w-0 break-words"><b class="text-ink-900">Designation:</b> ${ssrInterpolate(unref(selectedUser).designation)}</div><div class="min-w-0 break-words"><b class="text-ink-900">Institute ID:</b> ${ssrInterpolate(unref(selectedUser).institute_id)}</div></div></div>`);
			else if (!unref(notFound)) _push(`<p class="mt-4 text-sm text-ink-600"> Not found? Fill the fields below to create a new user automatically on submit. </p>`);
			else _push(`<!---->`);
			_push(`</div><div class="ui-card relative space-y-6 overflow-hidden p-5 md:p-8">`);
			if (unref(notFound)) _push(`<div class="rounded-xl border border-amber-200 bg-amber-50 p-4 text-amber-800"><div class="font-bold">No user found for ${ssrInterpolate(unref(phoneQuery))}.</div><div class="mt-1 text-sm"> Fill the fields below to create a new user. The user can set the password later via OTP. </div><div class="mt-3 flex flex-wrap items-center gap-2"><button type="button" class="ui-btn-primary px-4 py-2">Create user now</button><button type="button" class="ui-btn-outline px-4 py-2">Cancel</button></div></div>`);
			else _push(`<!---->`);
			_push(`<form class="space-y-8">`);
			if (unref(state) == "loading" || unref(state) == "submitting") _push(`<!--[--><div class="absolute inset-x-0 top-0 h-[3px] animate-pulse bg-brand-500"></div><div class="absolute inset-0 z-10 bg-white/50"></div><!--]-->`);
			else _push(`<!---->`);
			_push(`<section class="space-y-5"><h2 class="border-b border-ink-100 pb-3 text-xl font-extrabold text-ink-900">Personal Information</h2><div class="grid grid-cols-1 gap-5 md:grid-cols-2"><div class="min-w-0"><label class="ui-label">Full Name (as per official documents)</label><input${ssrRenderAttr("value", unref(form).name)} type="text" class="ui-input"${includeBooleanAttr(unref(userFieldsDisabled)) ? " disabled" : ""}>`);
			_push(ssrRenderComponent(LaravelErrors_default, { errors: unref(errors).name }, null, _parent));
			_push(`</div><div class="min-w-0"><label class="ui-label">Phone (Mobile)</label><input${ssrRenderAttr("value", unref(form).phone)} type="tel" class="ui-input"${includeBooleanAttr(unref(userFieldsDisabled)) ? " disabled" : ""}>`);
			_push(ssrRenderComponent(LaravelErrors_default, { errors: unref(errors).phone }, null, _parent));
			_push(`</div><div class="min-w-0"><label class="ui-label">Email Address (Active)</label><input${ssrRenderAttr("value", unref(form).email)} type="email" class="ui-input"${includeBooleanAttr(unref(userFieldsDisabled)) ? " disabled" : ""}>`);
			_push(ssrRenderComponent(LaravelErrors_default, { errors: unref(errors).email }, null, _parent));
			_push(`</div><div class="min-w-0"><label class="ui-label">Designation</label><input${ssrRenderAttr("value", unref(form).designation)} type="text" class="ui-input"${includeBooleanAttr(unref(userFieldsDisabled)) ? " disabled" : ""}>`);
			_push(ssrRenderComponent(LaravelErrors_default, { errors: unref(errors).designation }, null, _parent));
			_push(`</div><div class="min-w-0 md:col-span-2"><label class="ui-label">Institute</label><div class="${ssrRenderClass(unref(userFieldsDisabled) ? "pointer-events-none opacity-60" : "")}">`);
			_push(ssrRenderComponent(Input_default, {
				modelValue: unref(form).institute_id,
				"onUpdate:modelValue": ($event) => unref(form).institute_id = $event,
				disabled: unref(userFieldsDisabled)
			}, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(LaravelErrors_default, { errors: unref(errors).institute_id }, null, _parent));
			_push(`</div></div></section><section class="space-y-5"><h2 class="border-b border-ink-100 pb-3 text-xl font-extrabold text-ink-900">Others Information</h2><div class="grid grid-cols-1 gap-5 md:grid-cols-2"><!--[-->`);
			ssrRenderList(unref(eventStore).event?.event_properties || [], (property) => {
				_push(ssrRenderComponent(PropertyInputView_default, {
					key: property.label,
					modelValue: unref(form).registration_data[property.id],
					"onUpdate:modelValue": ($event) => unref(form).registration_data[property.id] = $event,
					property,
					"member-data": unref(memberData)
				}, {
					error: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(ssrRenderComponent(LaravelErrors_default, { errors: unref(errors)[`registration_data.${property.id}`] }, null, _parent, _scopeId));
						else return [createVNode(LaravelErrors_default, { errors: unref(errors)[`registration_data.${property.id}`] }, null, 8, ["errors"])];
					}),
					_: 2
				}, _parent));
			});
			_push(`<!--]--></div></section><section class="space-y-6 border-t border-ink-100 pt-8"><div><h2 class="mb-3 text-lg font-extrabold text-ink-900">Registration Category</h2><select class="ui-input"><option value="" disabled${includeBooleanAttr(Array.isArray(unref(form).event_registration_category_id) ? ssrLooseContain(unref(form).event_registration_category_id, "") : ssrLooseEqual(unref(form).event_registration_category_id, "")) ? " selected" : ""}>-- Select Registration Category --</option><!--[-->`);
			ssrRenderList(unref(eventStore).event?.registration_categories || [], (category) => {
				_push(`<option${ssrRenderAttr("value", category.id)}${includeBooleanAttr(Array.isArray(unref(form).event_registration_category_id) ? ssrLooseContain(unref(form).event_registration_category_id, category.id) : ssrLooseEqual(unref(form).event_registration_category_id, category.id)) ? " selected" : ""}>${ssrInterpolate(category.name)}</option>`);
			});
			_push(`<!--]--></select>`);
			_push(ssrRenderComponent(LaravelErrors_default, { errors: unref(errors).event_registration_category_id }, null, _parent));
			_push(`</div><div><div class="flex items-start gap-3 rounded-xl bg-ink-50 p-4"><input id="dec"${ssrRenderDynamicModel("checkbox", unref(form).declaration_accepted, void 0)} type="checkbox" class="mt-0.5 size-4 shrink-0 accent-brand-600"><label for="dec" class="text-sm leading-relaxed text-ink-800"> I hereby declare that the above information is true and correct. I agree to abide by the rules and regulations of the BSPMR. </label></div>`);
			_push(ssrRenderComponent(LaravelErrors_default, { errors: unref(errors).declaration_accepted }, null, _parent));
			_push(`</div></section><div class="flex justify-center border-t border-ink-100 pt-6"><button type="submit" class="ui-btn-primary px-8 py-3.5"${includeBooleanAttr(unref(state) === "submitting") ? " disabled" : ""}>${ssrInterpolate(unref(state) == "submitting" ? "Please wait..." : "Continue to Payment")} `);
			if (unref(state) != "submitting") _push(`<i class="far fa-arrow-right"></i>`);
			else _push(`<!---->`);
			_push(`</button></div></form></div></div>`);
		};
	}
});
// app/pages/event-list/[id]/form.vue
var _sfc_setup = form_vue_vue_type_script_setup_true_lang_default.setup;
form_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/event-list/[id]/form.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var form_default = form_vue_vue_type_script_setup_true_lang_default;

export { form_default as default };
//# sourceMappingURL=form-D0gPTXfO.mjs.map
