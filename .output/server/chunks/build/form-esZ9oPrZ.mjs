import { a as useRouter, b as useRoute, u as useNuxtApp, c as useAuthStore } from '../virtual/entry.mjs';
import { u as useEventStore } from './event-BZ3ugBk3.mjs';
import { u as useEventRegistrationStore } from './event-registration-C-87FXuO.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { U as UiPageHero_default } from './UiPageHero-B6vsO87w.mjs';
import { u as useInstituteStore } from './institute-1eVug-oX.mjs';
import { P as PropertyInputView_default } from './PropertyInputView-DcL-DSvq.mjs';
import { v as defineComponent, g as ssrRenderComponent, u as unref, Z as ssrRenderAttr, y as withCtx, j as createVNode, $ as includeBooleanAttr, a0 as ssrLooseContain, a1 as ssrLooseEqual, _ as ssrInterpolate, ag as ssrRenderDynamicModel, D as ref, r as reactive, I as watch, x as ssrRenderAttrs, q as mergeProps, a7 as ssrRenderClass, af as ssrRenderTeleport, E as computed, X as useSSRContext } from '../_/vue.mjs';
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

// app/components/event/FormErrors.vue?vue&type=script&setup=true&lang.ts
var FormErrors_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "FormErrors",
	__ssrInlineRender: true,
	props: { errors: Array },
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[-->`);
			ssrRenderList(__props.errors, (err) => {
				_push(`<p class="mt-1.5 text-sm font-medium text-red-600">${ssrInterpolate(err)}</p>`);
			});
			_push(`<!--]-->`);
		};
	}
});
// app/components/event/FormErrors.vue
var _sfc_setup$2 = FormErrors_vue_vue_type_script_setup_true_lang_default.setup;
FormErrors_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/event/FormErrors.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var FormErrors_default = Object.assign(FormErrors_vue_vue_type_script_setup_true_lang_default, { __name: "EventFormErrors" });
// app/components/event/InstituteInput.vue?vue&type=script&setup=true&lang.ts
var InstituteInput_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "InstituteInput",
	__ssrInlineRender: true,
	props: {
		modelValue: {
			type: Number,
			default: null
		},
		canAddNew: {
			type: Boolean,
			default: true
		},
		clearable: {
			type: Boolean,
			default: false
		}
	},
	emits: ["update:modelValue"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const instituteStore = useInstituteStore();
		const selectedInstitute = ref(null);
		const query = ref("");
		const open = ref(false);
		const showAddModal = ref(false);
		const newInstituteName = ref("");
		const newInstituteType = ref("Govt");
		const root = ref(null);
		watch(() => props.modelValue, (val) => {
			if (typeof val === "number") selectedInstitute.value = val;
			else selectedInstitute.value = null;
		}, { immediate: true });
		const filteredInstitutes = computed(() => {
			const cleanList = JSON.parse(JSON.stringify(instituteStore.institutes));
			if (!query.value) return cleanList;
			return cleanList.filter((i) => i.name.toLowerCase().includes(query.value.toLowerCase()));
		});
		const selectedInstituteName = computed(() => {
			const institute = instituteStore.institutes.find((i) => i.id === selectedInstitute.value);
			return institute ? `${institute.name} (${institute.type})` : "";
		});
		const inputText = computed(() => open.value ? query.value : selectedInstituteName.value);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({
				ref_key: "root",
				ref: root
			}, _attrs))}><div class="${ssrRenderClass([{ "animate-pulse opacity-50": unref(instituteStore).loading }, "relative"])}"><input type="text" class="ui-input pr-10" placeholder="Search or Select an Institute" autocomplete="off"${ssrRenderAttr("value", unref(inputText))}><button type="button" aria-label="Clear institute" class="absolute inset-y-0 right-0 flex w-10 items-center justify-center text-ink-400 transition-colors hover:text-ink-900"><i class="far fa-times"></i></button>`);
			if (unref(open)) {
				_push(`<ul class="absolute z-20 mt-1 max-h-60 w-full overflow-auto rounded-xl border border-ink-100 bg-white py-1 shadow-xl shadow-ink-900/10"><li class="px-4 py-2 text-sm text-ink-400">Select an institute</li><!--[-->`);
				ssrRenderList(unref(filteredInstitutes), (institute) => {
					_push(`<li role="option" class="${ssrRenderClass([{ "bg-brand-50 font-semibold text-brand-700": institute.id === unref(selectedInstitute) }, "cursor-pointer px-4 py-2 text-sm text-ink-800 transition-colors hover:bg-brand-50"])}">${ssrInterpolate(institute.name)} (${ssrInterpolate(institute.type)}) </li>`);
				});
				_push(`<!--]-->`);
				if (unref(filteredInstitutes).length === 0) _push(`<li class="px-4 py-3 text-sm text-ink-500"> No match found. </li>`);
				else _push(`<!---->`);
				_push(`</ul>`);
			} else _push(`<!---->`);
			_push(`</div>`);
			if (__props.canAddNew === true) {
				_push(`<!--[--><button class="mt-2 text-sm font-semibold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800" type="button"> Can&#39;t find your institute? Add new </button>`);
				ssrRenderTeleport(_push, (_push) => {
					if (unref(showAddModal)) _push(`<div class="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/60 px-4 backdrop-blur-xs"><div class="w-full max-w-md space-y-4 rounded-2xl bg-white p-6 shadow-2xl"><h3 class="text-center text-xl font-bold text-ink-950">Add New Institute</h3><div><label class="ui-label">Name</label><input${ssrRenderAttr("value", unref(newInstituteName))} class="ui-input" type="text" placeholder="Institute Name"></div><div><label class="ui-label">Type</label><select class="ui-input"><option value="Govt"${includeBooleanAttr(Array.isArray(unref(newInstituteType)) ? ssrLooseContain(unref(newInstituteType), "Govt") : ssrLooseEqual(unref(newInstituteType), "Govt")) ? " selected" : ""}>Govt</option><option value="Private"${includeBooleanAttr(Array.isArray(unref(newInstituteType)) ? ssrLooseContain(unref(newInstituteType), "Private") : ssrLooseEqual(unref(newInstituteType), "Private")) ? " selected" : ""}>Private</option></select></div><div class="flex justify-center gap-3 pt-2"><button class="ui-btn-outline" type="button"> Cancel </button><button class="ui-btn-primary" type="button">Add</button></div></div></div>`);
					else _push(`<!---->`);
				}, "body", false, _parent);
				_push(`<!--]-->`);
			} else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
// app/components/event/InstituteInput.vue
var _sfc_setup$1 = InstituteInput_vue_vue_type_script_setup_true_lang_default.setup;
InstituteInput_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/event/InstituteInput.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var InstituteInput_default = Object.assign(InstituteInput_vue_vue_type_script_setup_true_lang_default, { __name: "EventInstituteInput" });
// app/pages/events/[eventId]/registrations/form.vue?vue&type=script&setup=true&lang.ts
var form_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "form",
	__ssrInlineRender: true,
	setup(__props) {
		const state = ref("loading");
		useRouter();
		const route = useRoute();
		const { $swal } = useNuxtApp();
		const eventStore = useEventStore();
		useEventRegistrationStore();
		useAuthStore();
		const form = reactive({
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
			_push(`<!--[-->`);
			_push(ssrRenderComponent(UiPageHero_default, {
				eyebrow: "Event registration",
				title: "Step 1: Registration Details",
				subtitle: unref(eventStore).event?.name,
				crumbs: [
					{
						label: "Events",
						to: "/events"
					},
					{
						label: unref(eventStore).event?.name || "Event",
						to: `/events/${unref(route).params.eventId}/show`
					},
					{ label: "Register" }
				]
			}, null, _parent));
			_push(`<section class="py-16"><div class="wrap max-w-4xl"><form class="ui-card relative space-y-8 overflow-hidden p-6 md:p-10">`);
			if (unref(state) == "loading" || unref(state) == "submitting") _push(`<!--[--><div class="absolute inset-x-0 top-0 h-[3px] animate-pulse bg-brand-500"></div><div class="absolute inset-0 z-10 bg-white/50"></div><!--]-->`);
			else _push(`<!---->`);
			_push(`<section class="space-y-5"><h2 class="border-b border-ink-100 pb-3 text-2xl font-bold text-ink-950"> Personal Information </h2><div class="grid grid-cols-1 gap-5 md:grid-cols-2"><div><label class="ui-label">Full Name (as per official documents)</label><input${ssrRenderAttr("value", unref(form).name)} type="text" class="ui-input">`);
			_push(ssrRenderComponent(FormErrors_default, { errors: unref(errors).name }, null, _parent));
			_push(`</div><div><label class="ui-label">Phone (Mobile)</label><input${ssrRenderAttr("value", unref(form).phone)} type="tel" class="ui-input">`);
			_push(ssrRenderComponent(FormErrors_default, { errors: unref(errors).phone }, null, _parent));
			_push(`</div><div><label class="ui-label">Email Address (Active)</label><input${ssrRenderAttr("value", unref(form).email)} type="email" class="ui-input">`);
			_push(ssrRenderComponent(FormErrors_default, { errors: unref(errors).email }, null, _parent));
			_push(`</div><div><label class="ui-label">Designation</label><input${ssrRenderAttr("value", unref(form).designation)} type="text" class="ui-input">`);
			_push(ssrRenderComponent(FormErrors_default, { errors: unref(errors).designation }, null, _parent));
			_push(`</div><div class="md:col-span-2"><label class="ui-label">Institute</label>`);
			_push(ssrRenderComponent(InstituteInput_default, {
				modelValue: unref(form).institute_id,
				"onUpdate:modelValue": ($event) => unref(form).institute_id = $event
			}, null, _parent));
			_push(ssrRenderComponent(FormErrors_default, { errors: unref(errors).institute_id }, null, _parent));
			_push(`</div></div></section><section class="space-y-5"><h2 class="border-b border-ink-100 pb-3 text-2xl font-bold text-ink-950"> Others Information </h2><div class="grid grid-cols-1 gap-5 md:grid-cols-2"><!--[-->`);
			ssrRenderList(unref(eventStore).event?.event_properties || [], (property) => {
				_push(ssrRenderComponent(PropertyInputView_default, {
					property,
					key: property.label,
					modelValue: unref(form).registration_data[property.id],
					"onUpdate:modelValue": ($event) => unref(form).registration_data[property.id] = $event,
					memberData: unref(memberData)
				}, {
					error: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(ssrRenderComponent(FormErrors_default, { errors: unref(errors)[`registration_data.${property.id}`] }, null, _parent, _scopeId));
						else return [createVNode(FormErrors_default, { errors: unref(errors)[`registration_data.${property.id}`] }, null, 8, ["errors"])];
					}),
					_: 2
				}, _parent));
			});
			_push(`<!--]--></div></section><section class="space-y-6 border-t border-ink-100 pt-8"><div><h2 class="mb-3 text-xl font-bold text-ink-950">Registration Category</h2><select class="ui-input"><option value="" disabled${includeBooleanAttr(Array.isArray(unref(form).event_registration_category_id) ? ssrLooseContain(unref(form).event_registration_category_id, "") : ssrLooseEqual(unref(form).event_registration_category_id, "")) ? " selected" : ""}> -- Select Registration Category -- </option><!--[-->`);
			ssrRenderList(unref(eventStore).event?.registration_categories || [], (category) => {
				_push(`<option${ssrRenderAttr("value", category.id)}${includeBooleanAttr(Array.isArray(unref(form).event_registration_category_id) ? ssrLooseContain(unref(form).event_registration_category_id, category.id) : ssrLooseEqual(unref(form).event_registration_category_id, category.id)) ? " selected" : ""}>${ssrInterpolate(category.name)}</option>`);
			});
			_push(`<!--]--></select>`);
			_push(ssrRenderComponent(FormErrors_default, { errors: unref(errors).event_registration_category_id }, null, _parent));
			_push(`</div><div><div class="flex items-start gap-3 rounded-xl bg-ink-50 p-4"><input id="dec" type="checkbox" class="mt-0.5 size-4 shrink-0 accent-brand-600"${ssrRenderDynamicModel("checkbox", unref(form).declaration_accepted, void 0)}><label for="dec" class="text-sm leading-relaxed text-ink-800"> I hereby declare that the above information is true and correct. I agree to abide by the rules and regulations of the BSPMR. </label></div>`);
			_push(ssrRenderComponent(FormErrors_default, { errors: unref(errors).declaration_accepted }, null, _parent));
			_push(`</div></section><div class="flex justify-center border-t border-ink-100 pt-6"><button type="submit" class="ui-btn-primary px-8 py-3.5"${includeBooleanAttr(unref(state) === "submitting") ? " disabled" : ""}>${ssrInterpolate(unref(state) == "submitting" ? "Please wait..." : "Continue to Payment")} `);
			if (unref(state) != "submitting") _push(`<i class="far fa-arrow-right"></i>`);
			else _push(`<!---->`);
			_push(`</button></div></form></div></section><!--]-->`);
		};
	}
});
// app/pages/events/[eventId]/registrations/form.vue
var _sfc_setup = form_vue_vue_type_script_setup_true_lang_default.setup;
form_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/events/[eventId]/registrations/form.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var form_default = form_vue_vue_type_script_setup_true_lang_default;

export { form_default as default };
//# sourceMappingURL=form-esZ9oPrZ.mjs.map
