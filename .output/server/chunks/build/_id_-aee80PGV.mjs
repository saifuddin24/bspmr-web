import { b as useRoute, a as useRouter } from '../virtual/entry.mjs';
import { u as useInstituteStore } from './institute-1eVug-oX.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, j as createVNode, u as unref, _ as ssrInterpolate, Z as ssrRenderAttr, $ as includeBooleanAttr, a0 as ssrLooseContain, a1 as ssrLooseEqual, E as computed, D as ref, X as useSSRContext } from '../_/vue.mjs';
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

// app/pages/settings/institutes/[id].vue?vue&type=script&setup=true&lang.ts
var _id__vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "[id]",
	__ssrInlineRender: true,
	setup(__props) {
		const route = useRoute();
		useRouter();
		useInstituteStore();
		const isEditMode = computed(() => route.params.id !== "add");
		const loading = ref(false);
		const formError = ref(null);
		const form = ref({
			name: "",
			type: "Govt",
			status: "Active"
		});
		const types = ref(["Govt", "Private"]);
		const statuses = ref(["Active", "Inactive"]);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-3xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: unref(isEditMode) ? "Edit Institute" : "Add New Institute",
				crumbs: [
					{
						label: "Admin",
						to: "/admin"
					},
					{
						label: "Settings",
						to: "/settings"
					},
					{
						label: "Institutes",
						to: "/settings/institutes"
					},
					{ label: unref(isEditMode) ? "Edit" : "Add" }
				]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(BackButton_default, null, null, _parent, _scopeId));
					else return [createVNode(BackButton_default)];
				}),
				_: 1
			}, _parent));
			_push(`<form class="ui-card space-y-5 p-5 md:p-8">`);
			if (unref(formError)) _push(`<div role="alert" class="rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">${ssrInterpolate(unref(formError))}</div>`);
			else _push(`<!---->`);
			_push(`<div><label for="name" class="ui-label">Institute Name <span class="text-red-600">*</span></label><input id="name"${ssrRenderAttr("value", unref(form).name)} type="text" required class="ui-input"${includeBooleanAttr(unref(loading)) ? " disabled" : ""}></div><div class="grid gap-5 sm:grid-cols-2"><div><label for="type" class="ui-label">Institute Type <span class="text-red-600">*</span></label><select id="type" required class="ui-input"${includeBooleanAttr(unref(loading)) ? " disabled" : ""}><!--[-->`);
			ssrRenderList(unref(types), (type) => {
				_push(`<option${ssrRenderAttr("value", type)}${includeBooleanAttr(Array.isArray(unref(form).type) ? ssrLooseContain(unref(form).type, type) : ssrLooseEqual(unref(form).type, type)) ? " selected" : ""}>${ssrInterpolate(type)}</option>`);
			});
			_push(`<!--]--></select></div><div><label for="status" class="ui-label">Status <span class="text-red-600">*</span></label><select id="status" required class="ui-input"${includeBooleanAttr(unref(loading)) ? " disabled" : ""}><!--[-->`);
			ssrRenderList(unref(statuses), (status) => {
				_push(`<option${ssrRenderAttr("value", status)}${includeBooleanAttr(Array.isArray(unref(form).status) ? ssrLooseContain(unref(form).status, status) : ssrLooseEqual(unref(form).status, status)) ? " selected" : ""}>${ssrInterpolate(status)}</option>`);
			});
			_push(`<!--]--></select></div></div><div class="flex justify-end border-t border-ink-100 pt-5"><button type="submit"${includeBooleanAttr(unref(loading)) ? " disabled" : ""} class="ui-btn-primary">`);
			if (unref(loading)) _push(`<span>Processing...</span>`);
			else _push(`<span>${ssrInterpolate(unref(isEditMode) ? "Update Institute" : "Create Institute")}</span>`);
			_push(`</button></div></form></div>`);
		};
	}
});
// app/pages/settings/institutes/[id].vue
var _sfc_setup = _id__vue_vue_type_script_setup_true_lang_default.setup;
_id__vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/settings/institutes/[id].vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var _id__default = _id__vue_vue_type_script_setup_true_lang_default;

export { _id__default as default };
//# sourceMappingURL=_id_-aee80PGV.mjs.map
