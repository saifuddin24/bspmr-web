import { a as useRouter, b as useRoute, d as useAsyncData } from '../virtual/entry.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { u as useEventStore } from './event-BZ3ugBk3.mjs';
import { P as PropertyInputManager_default } from './PropertyInputManager-CXir22Fm.mjs';
import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, j as createVNode, u as unref, w as withAsyncContext, D as ref, _ as ssrInterpolate, O as isRef, $ as includeBooleanAttr, X as useSSRContext } from '../_/vue.mjs';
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
import './PropertiesEditor-Om-kIuqj.mjs';
import './LaravelErrors-DQXplzNm.mjs';

// app/components/admin-event/EditProperties.vue?vue&type=script&setup=true&lang.ts
var EditProperties_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "EditProperties",
	__ssrInlineRender: true,
	props: { onSuccess: {
		type: Function,
		required: true
	} },
	async setup(__props) {
		let __temp, __restore;
		const route = useRoute();
		const eventStore = useEventStore();
		[__temp, __restore] = withAsyncContext(async () => useAsyncData("event", async () => await eventStore.fetchEvent(Number(route.params.id)))), await __temp, __restore();
		const properties = ref(eventStore.event?.event_properties?.length > 0 ? eventStore.event?.event_properties : []);
		const errors = ref(null);
		const loading = ref(false);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "ui-card space-y-6 p-5 md:p-8" }, _attrs))}><div><h2 class="text-2xl font-extrabold leading-tight text-ink-900">${ssrInterpolate(unref(eventStore).event?.name)}</h2><p class="mt-2 text-sm font-semibold text-ink-600"><i class="far fa-calendar-alt mr-1"></i> Started: ${ssrInterpolate(unref(eventStore).event?.started_date ? new Date(unref(eventStore).event?.started_date).toLocaleDateString("en-GB") : "")}</p></div><div class="space-y-4 border-t border-ink-100 pt-6"><h3 class="text-lg font-extrabold text-ink-900">Event Registration Form Properties</h3><p class="text-sm text-ink-600">These standard fields are always part of the registration form.</p><div class="grid gap-4 md:grid-cols-2"><div><label for="user_name" class="ui-label">Full Name (as per official documents)</label><input id="user_name" type="text" disabled class="ui-input"></div><div><label for="user_email" class="ui-label">Email Address</label><input id="user_email" type="text" disabled class="ui-input"></div><div><label for="user_phone" class="ui-label">Phone Number</label><input id="user_phone" type="text" disabled class="ui-input"></div><div><label for="user_designation" class="ui-label">Designation</label><input id="user_designation" type="text" disabled class="ui-input"></div><div><label for="user_institute" class="ui-label">Institute</label><input id="user_institute" type="text" disabled class="ui-input"></div></div></div><div class="border-t border-ink-100 pt-6">`);
			_push(ssrRenderComponent(PropertyInputManager_default, {
				modelValue: unref(properties),
				"onUpdate:modelValue": ($event) => isRef(properties) ? properties.value = $event : null,
				errors: unref(errors)
			}, null, _parent));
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
// app/components/admin-event/EditProperties.vue
var _sfc_setup$1 = EditProperties_vue_vue_type_script_setup_true_lang_default.setup;
EditProperties_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin-event/EditProperties.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var EditProperties_default = Object.assign(EditProperties_vue_vue_type_script_setup_true_lang_default, { __name: "AdminEventEditProperties" });
// app/pages/event-list/[id]/edit-properties.vue?vue&type=script&setup=true&lang.ts
var edit_properties_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "edit-properties",
	__ssrInlineRender: true,
	setup(__props) {
		const router = useRouter();
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Edit Event Properties",
				crumbs: [
					{
						label: "Admin",
						to: "/admin"
					},
					{
						label: "Manage Events",
						to: "/event-list"
					},
					{ label: "Edit Properties" }
				]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(BackButton_default, null, null, _parent, _scopeId));
					else return [createVNode(BackButton_default)];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(EditProperties_default, { "on-success": (event) => unref(router).push(`/event-list/${event.id}/show`) }, null, _parent));
			_push(`</div>`);
		};
	}
});
// app/pages/event-list/[id]/edit-properties.vue
var _sfc_setup = edit_properties_vue_vue_type_script_setup_true_lang_default.setup;
edit_properties_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/event-list/[id]/edit-properties.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var edit_properties_default = edit_properties_vue_vue_type_script_setup_true_lang_default;

export { edit_properties_default as default };
//# sourceMappingURL=edit-properties-BgXJl_-_.mjs.map
