import { b as useRoute, a as useRouter, u as useNuxtApp } from '../virtual/entry.mjs';
import { u as useEventStore } from './event-BZ3ugBk3.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, j as createVNode, u as unref, D as ref, _ as ssrInterpolate, O as isRef, $ as includeBooleanAttr, I as watch, Z as ssrRenderAttr, X as useSSRContext } from '../_/vue.mjs';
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

// app/components/admin-event/form/PublishDateInput.vue?vue&type=script&setup=true&lang.ts
var PublishDateInput_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "PublishDateInput",
	__ssrInlineRender: true,
	props: {
		modelValue: String,
		errors: Array
	},
	emits: ["update:modelValue"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emits = __emit;
		const publish_date = ref(props?.modelValue || "");
		watch(publish_date, (val) => emits("update:modelValue", val));
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(_attrs)}><label for="event-publish-date" class="ui-label">Publish Date</label><input id="event-publish-date"${ssrRenderAttr("value", unref(publish_date))} type="date" class="ui-input">`);
			if (__props.errors?.length) _push(`<p class="mt-1 text-sm text-red-600">${ssrInterpolate(__props.errors[0])}</p>`);
			else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
// app/components/admin-event/form/PublishDateInput.vue
var _sfc_setup$2 = PublishDateInput_vue_vue_type_script_setup_true_lang_default.setup;
PublishDateInput_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin-event/form/PublishDateInput.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var PublishDateInput_default = Object.assign(PublishDateInput_vue_vue_type_script_setup_true_lang_default, { __name: "AdminEventFormPublishDateInput" });
// app/components/admin-event/PublishOnDate.vue?vue&type=script&setup=true&lang.ts
var PublishOnDate_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "PublishOnDate",
	__ssrInlineRender: true,
	props: {
		event: {},
		loading: { type: Boolean },
		error: {}
	},
	emits: ["success"],
	setup(__props, { emit: __emit }) {
		const { $swal } = useNuxtApp();
		useEventStore();
		const formLoading = ref(false);
		const publish_date = ref();
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "ui-card mx-auto max-w-3xl p-5 md:p-8" }, _attrs))}>`);
			if (__props.loading) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (__props.error) _push(ssrRenderComponent(UiEmpty_default, {
				tone: "error",
				icon: "fa-exclamation-triangle",
				message: __props.error
			}, null, _parent));
			else if (__props.event) {
				_push(`<div class="space-y-6"><div class="border-b border-ink-100 pb-5"><h2 class="text-2xl font-extrabold leading-tight text-ink-900">${ssrInterpolate(__props.event.name)}</h2><p class="mt-2 text-sm font-semibold text-ink-600"><i class="far fa-calendar-alt mr-1"></i> ${ssrInterpolate(new Date(__props.event.started_date).toLocaleDateString("en-GB"))}</p></div><div class="prose-bspmr">${__props.event.description ?? ""}</div>`);
				if (__props.event.location) _push(`<div class="rounded-xl border border-amber-200 bg-amber-50 p-4"><h3 class="mb-1 flex items-center gap-2 text-sm font-extrabold uppercase tracking-wide text-amber-800"><i class="far fa-map-marker-alt"></i> Location </h3><p class="italic text-ink-700">${ssrInterpolate(__props.event.location)}</p></div>`);
				else _push(`<!---->`);
				_push(`<form class="space-y-5 border-t border-ink-100 pt-6"><div class="mx-auto w-full max-w-sm">`);
				_push(ssrRenderComponent(PublishDateInput_default, {
					modelValue: unref(publish_date),
					"onUpdate:modelValue": ($event) => isRef(publish_date) ? publish_date.value = $event : null
				}, null, _parent));
				_push(`</div><div class="flex justify-center"><button type="submit" class="ui-btn-primary"${includeBooleanAttr(unref(formLoading)) ? " disabled" : ""}>${ssrInterpolate(unref(formLoading) ? "Publishing..." : "Publish")}</button></div></form></div>`);
			} else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
// app/components/admin-event/PublishOnDate.vue
var _sfc_setup$1 = PublishOnDate_vue_vue_type_script_setup_true_lang_default.setup;
PublishOnDate_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin-event/PublishOnDate.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var PublishOnDate_default = Object.assign(PublishOnDate_vue_vue_type_script_setup_true_lang_default, { __name: "AdminEventPublishOnDate" });
// app/pages/event-list/[id]/publish-on-date.vue?vue&type=script&setup=true&lang.ts
var publish_on_date_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "publish-on-date",
	__ssrInlineRender: true,
	setup(__props) {
		useRoute();
		const router = useRouter();
		useEventStore();
		const loading = ref(true);
		const error = ref(null);
		const event = ref(null);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Publish Event",
				crumbs: [
					{
						label: "Admin",
						to: "/admin"
					},
					{
						label: "Manage Events",
						to: "/event-list"
					},
					{ label: "Publish" }
				]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(BackButton_default, null, null, _parent, _scopeId));
					else return [createVNode(BackButton_default)];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(PublishOnDate_default, {
				event: unref(event),
				loading: unref(loading),
				error: unref(error),
				onSuccess: () => unref(router).push("/event-list")
			}, null, _parent));
			_push(`</div>`);
		};
	}
});
// app/pages/event-list/[id]/publish-on-date.vue
var _sfc_setup = publish_on_date_vue_vue_type_script_setup_true_lang_default.setup;
publish_on_date_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/event-list/[id]/publish-on-date.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var publish_on_date_default = publish_on_date_vue_vue_type_script_setup_true_lang_default;

export { publish_on_date_default as default };
//# sourceMappingURL=publish-on-date-CNrmp4Mg.mjs.map
