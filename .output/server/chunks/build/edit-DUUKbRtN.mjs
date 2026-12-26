import { a as useRouter, b as useRoute, d as useAsyncData } from '../virtual/entry.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { u as useEventStore } from './event-BZ3ugBk3.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { N as NameInput_default, S as StartDateInput_default, D as DurationInput_default, R as RegistrationCategoriesEditor_default } from './RegistrationCategoriesEditor-dPKWN0Xw.mjs';
import { _ as _sfc_main } from './TextEditor-ZIA6xwm1.mjs';
import { P as PropertyInputManager_default } from './PropertyInputManager-CXir22Fm.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, j as createVNode, u as unref, w as withAsyncContext, D as ref, r as reactive, O as isRef, _ as ssrInterpolate, Z as ssrRenderAttr, ag as ssrRenderDynamicModel, $ as includeBooleanAttr, X as useSSRContext } from '../_/vue.mjs';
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
import './LaravelErrors-DQXplzNm.mjs';
import './PropertiesEditor-Om-kIuqj.mjs';

// app/components/admin-event/Edit.vue?vue&type=script&setup=true&lang.ts
var Edit_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Edit",
	__ssrInlineRender: true,
	props: { onSuccess: {
		type: Function,
		required: true
	} },
	async setup(__props) {
		let __temp, __restore;
		const route = useRoute();
		const eventStore = useEventStore();
		[__temp, __restore] = withAsyncContext(async () => useAsyncData("event", async () => await eventStore.fetchEvent(route.params.id))), await __temp, __restore();
		const title = ref(eventStore.event?.name || "");
		const description = ref(eventStore.event?.description || "");
		const started_date = ref(eventStore.event?.started_date || "");
		const start_time = ref(eventStore.event?.start_time || "");
		const location = ref(eventStore.event?.location || "");
		const google_map_link = ref(eventStore.event?.google_map_link || "");
		const properties = ref(eventStore.event?.event_properties || []);
		const capacity = ref(eventStore.event?.capacity || null);
		const has_abstract_submission = ref(eventStore.event?.has_abstract_submission || false);
		const abstract_submission_instruction = ref(eventStore.event?.abstract_submission_instruction || "");
		const registration_categories = ref(eventStore.event?.registration_categories || []);
		const signers = reactive(eventStore.event?.signers_with_url || []);
		const duration = ref(eventStore.event?.duration || 0);
		const errors = ref(null);
		const loading = ref(false);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "ui-card space-y-6 p-5 md:p-8" }, _attrs))}>`);
			_push(ssrRenderComponent(NameInput_default, {
				modelValue: unref(title),
				"onUpdate:modelValue": ($event) => isRef(title) ? title.value = $event : null,
				errors: unref(errors)?.name || []
			}, null, _parent));
			_push(`<div><span class="ui-label">Description</span>`);
			_push(ssrRenderComponent(_sfc_main, {
				modelValue: unref(description),
				"onUpdate:modelValue": ($event) => isRef(description) ? description.value = $event : null
			}, null, _parent));
			if (unref(errors)?.description) _push(`<p class="mt-1 text-sm text-red-600">${ssrInterpolate(unref(errors).description[0])}</p>`);
			else _push(`<!---->`);
			_push(`</div><div class="grid gap-4 md:grid-cols-2">`);
			_push(ssrRenderComponent(StartDateInput_default, {
				modelValue: unref(started_date),
				"onUpdate:modelValue": ($event) => isRef(started_date) ? started_date.value = $event : null,
				errors: unref(errors)?.started_date || []
			}, null, _parent));
			_push(ssrRenderComponent(DurationInput_default, {
				modelValue: unref(duration),
				"onUpdate:modelValue": ($event) => isRef(duration) ? duration.value = $event : null,
				errors: unref(errors)?.duration || []
			}, null, _parent));
			_push(`</div><div class="grid gap-4 md:grid-cols-2"><div><label for="event-start-time" class="ui-label">Start Time</label><input id="event-start-time"${ssrRenderAttr("value", unref(start_time))} type="time" class="ui-input" placeholder="HH:MM">`);
			if (unref(errors)?.start_time) _push(`<p class="mt-1 text-sm text-red-600">${ssrInterpolate(unref(errors).start_time[0])}</p>`);
			else _push(`<!---->`);
			_push(`</div><div><label for="event-capacity" class="ui-label">Seat Capacity</label><input id="event-capacity"${ssrRenderAttr("value", unref(capacity))} type="number" placeholder="Enter seat capacity" class="ui-input">`);
			if (unref(errors)?.capacity) _push(`<p class="mt-1 text-sm text-red-600">${ssrInterpolate(unref(errors).capacity[0])}</p>`);
			else _push(`<!---->`);
			_push(`</div></div><div><label for="event-location" class="ui-label">Event Location</label><input id="event-location"${ssrRenderAttr("value", unref(location))} type="text" placeholder="Event Location" class="ui-input"></div><div><label for="event-map" class="ui-label">Google Map Link</label><input id="event-map"${ssrRenderAttr("value", unref(google_map_link))} type="url" placeholder="https://maps.google.com/..." class="ui-input">`);
			if (unref(errors)?.google_map_link) _push(`<p class="mt-1 text-sm text-red-600">${ssrInterpolate(unref(errors).google_map_link[0])}</p>`);
			else _push(`<!---->`);
			_push(`</div><div class="border-t border-ink-100 pt-6"><label class="flex items-center gap-2 text-base font-extrabold text-ink-900"><input${ssrRenderDynamicModel("checkbox", unref(has_abstract_submission), void 0)} type="checkbox" class="size-4 accent-brand-600"> Has Abstract Submission? </label>`);
			if (unref(has_abstract_submission)) {
				_push(`<div class="mt-4"><span class="ui-label">Abstract Submission Instructions</span>`);
				_push(ssrRenderComponent(_sfc_main, {
					modelValue: unref(abstract_submission_instruction),
					"onUpdate:modelValue": ($event) => isRef(abstract_submission_instruction) ? abstract_submission_instruction.value = $event : null
				}, null, _parent));
				_push(`</div>`);
			} else _push(`<!---->`);
			_push(`</div><div class="border-t border-ink-100 pt-6"><h3 class="mb-4 text-lg font-extrabold text-ink-900">Registration Categories</h3>`);
			_push(ssrRenderComponent(RegistrationCategoriesEditor_default, {
				modelValue: unref(registration_categories),
				"onUpdate:modelValue": ($event) => isRef(registration_categories) ? registration_categories.value = $event : null,
				errors: unref(errors)
			}, null, _parent));
			_push(`</div><div class="border-t border-ink-100 pt-6"><h3 class="mb-4 text-lg font-extrabold text-ink-900">Form Properties</h3>`);
			_push(ssrRenderComponent(PropertyInputManager_default, {
				modelValue: unref(properties),
				"onUpdate:modelValue": ($event) => isRef(properties) ? properties.value = $event : null,
				errors: unref(errors)
			}, null, _parent));
			_push(`</div><div class="border-t border-ink-100 pt-6"><div class="mb-4 flex flex-wrap items-center justify-between gap-3"><h3 class="text-lg font-extrabold text-ink-900">Signers</h3><button type="button" class="ui-btn-outline px-4 py-2"><i class="far fa-plus"></i> Add signer </button></div>`);
			if (unref(signers).length === 0) _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-signature",
				message: "No signers yet. Click “Add signer”."
			}, null, _parent));
			else {
				_push(`<div class="space-y-4"><!--[-->`);
				ssrRenderList(unref(signers), (s, i) => {
					_push(`<div class="grid gap-4 rounded-xl border border-ink-100 bg-ink-50 p-4 sm:grid-cols-2 lg:grid-cols-[160px_1fr_1fr_120px_auto]"><div class="flex min-w-0 flex-col items-center justify-center gap-2 sm:col-span-2 lg:col-span-1"><div class="flex h-24 w-full items-center justify-center overflow-hidden rounded-lg border border-ink-200 bg-white">`);
					if (s.signature_image_url) _push(`<img${ssrRenderAttr("src", s.signature_image_url)} alt="Signature" class="max-h-24 object-contain">`);
					else _push(`<span class="text-xs text-ink-400">No signature</span>`);
					_push(`</div><input type="file" accept="image/*" class="block w-full text-xs text-ink-600 file:mr-2 file:rounded-full file:border-0 file:bg-ink-900 file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-white"></div><div class="min-w-0"><label class="ui-label">Name</label><input${ssrRenderAttr("value", s.name)} type="text" class="ui-input bg-white" placeholder="e.g., Dr. Jane Doe"></div><div class="min-w-0"><label class="ui-label">Designation</label><input${ssrRenderAttr("value", s.designation)} type="text" class="ui-input bg-white" placeholder="e.g., Convener"></div><div class="min-w-0"><label class="ui-label">Sort order</label><input${ssrRenderAttr("value", s.sort_order)} type="number" min="0" class="ui-input bg-white"></div><div class="flex items-end justify-end sm:col-span-2 lg:col-span-1"><button type="button" class="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-bold text-red-600 transition-colors hover:bg-red-100"><i class="far fa-trash-alt"></i> Remove </button></div></div>`);
				});
				_push(`<!--]--></div>`);
			}
			_push(`</div><div class="flex justify-end border-t border-ink-100 pt-5"><button type="button" class="ui-btn-primary"${includeBooleanAttr(unref(loading)) ? " disabled" : ""}>`);
			if (unref(loading)) _push(`<span>Saving...</span>`);
			else _push(`<span>Save Event</span>`);
			_push(`</button></div>`);
			if (unref(errors) && typeof unref(errors) === "string") _push(`<p class="text-sm text-red-600">${ssrInterpolate(unref(errors))}</p>`);
			else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
// app/components/admin-event/Edit.vue
var _sfc_setup$1 = Edit_vue_vue_type_script_setup_true_lang_default.setup;
Edit_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin-event/Edit.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var Edit_default = Object.assign(Edit_vue_vue_type_script_setup_true_lang_default, { __name: "AdminEventEdit" });
// app/pages/event-list/[id]/edit.vue?vue&type=script&setup=true&lang.ts
var edit_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "edit",
	__ssrInlineRender: true,
	setup(__props) {
		const router = useRouter();
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Edit Event",
				crumbs: [
					{
						label: "Admin",
						to: "/admin"
					},
					{
						label: "Manage Events",
						to: "/event-list"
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
			_push(ssrRenderComponent(Edit_default, { "on-success": () => unref(router).push("/event-list") }, null, _parent));
			_push(`</div>`);
		};
	}
});
// app/pages/event-list/[id]/edit.vue
var _sfc_setup = edit_vue_vue_type_script_setup_true_lang_default.setup;
edit_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/event-list/[id]/edit.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var edit_default = edit_vue_vue_type_script_setup_true_lang_default;

export { edit_default as default };
//# sourceMappingURL=edit-DUUKbRtN.mjs.map
