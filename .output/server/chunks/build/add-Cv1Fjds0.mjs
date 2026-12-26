import { a as useRouter } from '../virtual/entry.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { u as useEventStore } from './event-BZ3ugBk3.mjs';
import { N as NameInput_default, S as StartDateInput_default, D as DurationInput_default, R as RegistrationCategoriesEditor_default } from './RegistrationCategoriesEditor-dPKWN0Xw.mjs';
import { _ as _sfc_main } from './TextEditor-ZIA6xwm1.mjs';
import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, j as createVNode, u as unref, D as ref, O as isRef, _ as ssrInterpolate, Z as ssrRenderAttr, ag as ssrRenderDynamicModel, $ as includeBooleanAttr, X as useSSRContext } from '../_/vue.mjs';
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
import './render-list-T7RaFHiu.mjs';
import './LaravelErrors-DQXplzNm.mjs';

// app/components/admin-event/Add.vue?vue&type=script&setup=true&lang.ts
var Add_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Add",
	__ssrInlineRender: true,
	props: { onSuccess: {
		type: Function,
		required: true
	} },
	setup(__props) {
		useEventStore();
		const title = ref("");
		const description = ref("");
		const location = ref("");
		const started_date = ref("");
		const start_time = ref("");
		const google_map_link = ref("");
		const capacity = ref(null);
		const has_abstract_submission = ref(false);
		const abstract_submission_instruction = ref("");
		const registration_categories = ref([{
			uuid: crypto.randomUUID(),
			name: "",
			registration_fee: 0,
			registration_currency: "BDT"
		}]);
		const duration = ref(0);
		const errors = ref(null);
		const loading = ref(false);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "ui-card space-y-6 p-5 md:p-8" }, _attrs))}><h2 class="text-lg font-extrabold text-ink-900">Event Properties</h2>`);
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
			_push(`</div><div class="flex justify-end border-t border-ink-100 pt-5"><button type="button" class="ui-btn-primary"${includeBooleanAttr(unref(loading)) ? " disabled" : ""}>`);
			if (unref(loading)) _push(`<span>Saving...</span>`);
			else _push(`<span>Save &amp; Next</span>`);
			_push(`<i class="far fa-arrow-right"></i></button></div>`);
			if (unref(errors) && typeof unref(errors) === "string") _push(`<p class="text-sm text-red-600">${ssrInterpolate(unref(errors))}</p>`);
			else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
// app/components/admin-event/Add.vue
var _sfc_setup$1 = Add_vue_vue_type_script_setup_true_lang_default.setup;
Add_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin-event/Add.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var Add_default = Object.assign(Add_vue_vue_type_script_setup_true_lang_default, { __name: "AdminEventAdd" });
// app/pages/event-list/add.vue?vue&type=script&setup=true&lang.ts
var add_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "add",
	__ssrInlineRender: true,
	setup(__props) {
		const router = useRouter();
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Create New Event",
				crumbs: [
					{
						label: "Admin",
						to: "/admin"
					},
					{
						label: "Manage Events",
						to: "/event-list"
					},
					{ label: "Add" }
				]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(BackButton_default, null, null, _parent, _scopeId));
					else return [createVNode(BackButton_default)];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Add_default, { "on-success": (event) => unref(router).push(`/event-list/${event.id}/edit-properties`) }, null, _parent));
			_push(`</div>`);
		};
	}
});
// app/pages/event-list/add.vue
var _sfc_setup = add_vue_vue_type_script_setup_true_lang_default.setup;
add_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/event-list/add.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var add_default = add_vue_vue_type_script_setup_true_lang_default;

export { add_default as default };
//# sourceMappingURL=add-Cv1Fjds0.mjs.map
