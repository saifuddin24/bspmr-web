import { a as useRouter, b as useRoute, d as useAsyncData } from '../virtual/entry.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { u as useEventStore } from './event-BZ3ugBk3.mjs';
import { N as NameInput_default, S as StartDateInput_default, D as DurationInput_default, R as RegistrationCategoriesEditor_default } from './RegistrationCategoriesEditor-dPKWN0Xw.mjs';
import { P as PropertiesEditor_default } from './PropertiesEditor-Om-kIuqj.mjs';
import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, j as createVNode, u as unref, w as withAsyncContext, D as ref, O as isRef, Z as ssrRenderAttr, $ as includeBooleanAttr, _ as ssrInterpolate, I as watch, X as useSSRContext } from '../_/vue.mjs';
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

// app/components/admin-event/form/DescriptionInput.vue?vue&type=script&setup=true&lang.ts
var DescriptionInput_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "DescriptionInput",
	__ssrInlineRender: true,
	props: {
		modelValue: String,
		errors: Array
	},
	emits: ["update:modelValue"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emits = __emit;
		const description = ref(props?.modelValue || "");
		watch(description, (val) => emits("update:modelValue", val));
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(_attrs)}><label for="event-description" class="ui-label">Description</label><textarea id="event-description" rows="5" class="ui-input" placeholder="Enter event description">${ssrInterpolate(unref(description))}</textarea>`);
			if (__props.errors?.length) _push(`<p class="mt-1 text-sm text-red-600">${ssrInterpolate(__props.errors[0])}</p>`);
			else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
// app/components/admin-event/form/DescriptionInput.vue
var _sfc_setup$2 = DescriptionInput_vue_vue_type_script_setup_true_lang_default.setup;
DescriptionInput_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin-event/form/DescriptionInput.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var DescriptionInput_default = Object.assign(DescriptionInput_vue_vue_type_script_setup_true_lang_default, { __name: "AdminEventFormDescriptionInput" });
// app/components/admin-event/Duplicate.vue?vue&type=script&setup=true&lang.ts
var Duplicate_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Duplicate",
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
		const location = ref(eventStore.event?.location || "");
		const properties = ref(eventStore.event?.event_properties || []);
		const registration_categories = ref(eventStore.event?.registration_categories || []);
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
			_push(ssrRenderComponent(DescriptionInput_default, {
				modelValue: unref(description),
				"onUpdate:modelValue": ($event) => isRef(description) ? description.value = $event : null,
				errors: unref(errors)?.description || []
			}, null, _parent));
			_push(`<div class="grid gap-4 md:grid-cols-2">`);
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
			_push(`</div><div><label for="event-location" class="ui-label">Event Location</label><input id="event-location"${ssrRenderAttr("value", unref(location))} type="text" placeholder="Event Location" class="ui-input"></div><div class="border-t border-ink-100 pt-6"><h3 class="mb-4 text-lg font-extrabold text-ink-900">Registration Categories</h3>`);
			_push(ssrRenderComponent(RegistrationCategoriesEditor_default, {
				modelValue: unref(registration_categories),
				"onUpdate:modelValue": ($event) => isRef(registration_categories) ? registration_categories.value = $event : null,
				errors: unref(errors)
			}, null, _parent));
			_push(`</div><div class="border-t border-ink-100 pt-6"><h3 class="mb-4 text-lg font-extrabold text-ink-900">Form Properties</h3>`);
			_push(ssrRenderComponent(PropertiesEditor_default, {
				modelValue: unref(properties),
				"onUpdate:modelValue": ($event) => isRef(properties) ? properties.value = $event : null,
				errors: unref(errors)
			}, null, _parent));
			_push(`</div><div class="flex justify-end border-t border-ink-100 pt-5"><button type="button" class="ui-btn-primary"${includeBooleanAttr(unref(loading)) ? " disabled" : ""}>`);
			if (unref(loading)) _push(`<span>Duplicating...</span>`);
			else _push(`<span>Duplicate Event</span>`);
			_push(`</button></div>`);
			if (unref(errors) && typeof unref(errors) === "string") _push(`<p class="text-sm text-red-600">${ssrInterpolate(unref(errors))}</p>`);
			else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
// app/components/admin-event/Duplicate.vue
var _sfc_setup$1 = Duplicate_vue_vue_type_script_setup_true_lang_default.setup;
Duplicate_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin-event/Duplicate.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var Duplicate_default = Object.assign(Duplicate_vue_vue_type_script_setup_true_lang_default, { __name: "AdminEventDuplicate" });
// app/pages/event-list/[id]/duplicate.vue?vue&type=script&setup=true&lang.ts
var duplicate_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "duplicate",
	__ssrInlineRender: true,
	setup(__props) {
		const router = useRouter();
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Duplicate Event",
				crumbs: [
					{
						label: "Admin",
						to: "/admin"
					},
					{
						label: "Manage Events",
						to: "/event-list"
					},
					{ label: "Duplicate" }
				]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(BackButton_default, null, null, _parent, _scopeId));
					else return [createVNode(BackButton_default)];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Duplicate_default, { "on-success": () => unref(router).push("/event-list") }, null, _parent));
			_push(`</div>`);
		};
	}
});
// app/pages/event-list/[id]/duplicate.vue
var _sfc_setup = duplicate_vue_vue_type_script_setup_true_lang_default.setup;
duplicate_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/event-list/[id]/duplicate.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var duplicate_default = duplicate_vue_vue_type_script_setup_true_lang_default;

export { duplicate_default as default };
//# sourceMappingURL=duplicate-Bg-u4m6M.mjs.map
