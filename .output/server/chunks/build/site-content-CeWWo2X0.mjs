import { u as useSiteContentStore } from './site-content-DkZdwGcQ.mjs';
import { u as useNuxtApp, d as useAsyncData } from '../virtual/entry.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { _ as _sfc_main } from './TextEditor-ZIA6xwm1.mjs';
import { v as defineComponent, w as withAsyncContext, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, j as createVNode, _ as ssrInterpolate, u as unref, $ as includeBooleanAttr, r as reactive, D as ref, X as useSSRContext } from '../_/vue.mjs';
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
import 'vue-router';
import 'unhead/utils';
import 'axios';
import './nuxt-link-ssr-render-D8MenVSh.mjs';

// app/pages/settings/site-content.vue?vue&type=script&setup=true&lang.ts
var site_content_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "site-content",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const siteContentStore = useSiteContentStore();
		const { $swal } = useNuxtApp();
		const form = reactive({
			company_name: "",
			company_address: "",
			registered_address: "",
			phone_number: "",
			alt_phone: "",
			email: "",
			fb_link: "",
			yt_link: "",
			about: "",
			management_details: "",
			terms_conditions: "",
			privacy_policy: "",
			return_refund_policy: "Refunds will be processed within 7 to 10 working days after approval.",
			delivery_time: "Inside Dhaka: 5 days\nOutside Dhaka: 10 days"
		});
		const fields = [
			{
				key: "terms_conditions",
				label: "Terms and Conditions"
			},
			{
				key: "privacy_policy",
				label: "Privacy Policy"
			},
			{
				key: "return_refund_policy",
				label: "Return and Refund Policy"
			}
		];
		const { data } = ([__temp, __restore] = withAsyncContext(() => useAsyncData("site-content-admin", () => siteContentStore.fetchAdminContent())), __temp = await __temp, __restore(), __temp);
		if (data.value) Object.assign(form, Object.fromEntries(Object.entries(form).map(([key, fallback]) => [key, data.value?.[key] ?? fallback])));
		const saving = ref(false);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Site Content",
				subtitle: "Terms, privacy and refund policy shown across the website.",
				crumbs: [
					{
						label: "Admin",
						to: "/admin"
					},
					{
						label: "Settings",
						to: "/settings"
					},
					{ label: "Site Content" }
				]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(BackButton_default, null, null, _parent, _scopeId));
					else return [createVNode(BackButton_default)];
				}),
				_: 1
			}, _parent));
			_push(`<form class="ui-card space-y-6 p-5 md:p-8"><!--[-->`);
			ssrRenderList(fields, (field) => {
				_push(`<div><span class="ui-label">${ssrInterpolate(field.label)}</span>`);
				_push(ssrRenderComponent(_sfc_main, {
					modelValue: unref(form)[field.key],
					"onUpdate:modelValue": ($event) => unref(form)[field.key] = $event
				}, null, _parent));
				_push(`</div>`);
			});
			_push(`<!--]--><div class="flex justify-end border-t border-ink-100 pt-5"><button type="submit" class="ui-btn-primary"${includeBooleanAttr(unref(saving)) ? " disabled" : ""}>${ssrInterpolate(unref(saving) ? "Saving..." : "Save Changes")}</button></div></form></div>`);
		};
	}
});
// app/pages/settings/site-content.vue
var _sfc_setup = site_content_vue_vue_type_script_setup_true_lang_default.setup;
site_content_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/settings/site-content.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var site_content_default = site_content_vue_vue_type_script_setup_true_lang_default;

export { site_content_default as default };
//# sourceMappingURL=site-content-CeWWo2X0.mjs.map
