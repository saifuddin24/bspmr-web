import { c as useAuthStore } from '../virtual/entry.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { I as Input_default } from './Input-C-OeTFsn.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { v as defineComponent, D as ref, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, Z as ssrRenderAttr, u as unref, $ as includeBooleanAttr, _ as ssrInterpolate, X as useSSRContext } from '../_/vue.mjs';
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
import './institute-1eVug-oX.mjs';

// app/pages/my-profile/update.vue?vue&type=script&setup=true&lang.ts
var update_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "update",
	__ssrInlineRender: true,
	setup(__props) {
		const authStore = useAuthStore();
		const loading = ref(false);
		const form = ref({
			name: authStore.user?.name || "",
			email: authStore.user?.email || "",
			designation: authStore.user?.designation || "",
			institute_id: authStore.user?.institute_id ? Number(authStore.user.institute_id) : null
		});
		const handleInstituteChange = (value) => {
			form.value.institute_id = value;
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Update Profile",
				subtitle: "Keep your name, contact and institute details up to date",
				crumbs: [
					{
						label: "Dashboard",
						to: "/dashboard"
					},
					{
						label: "My Profile",
						to: "/my-profile"
					},
					{ label: "Update" }
				]
			}, null, _parent));
			_push(`<form class="ui-card max-w-2xl space-y-5 p-5 md:p-8"><div><label class="ui-label">Name</label><input${ssrRenderAttr("value", unref(form).name)} type="text" class="ui-input" required></div><div><label class="ui-label">Email</label><input${ssrRenderAttr("value", unref(form).email)} type="email" class="ui-input"></div><div><label class="ui-label">Designation</label><input${ssrRenderAttr("value", unref(form).designation)} type="text" class="ui-input"></div><div><label for="institute_id" class="ui-label">Institute</label>`);
			_push(ssrRenderComponent(Input_default, {
				modelValue: unref(form).institute_id,
				"onUpdate:modelValue": [($event) => unref(form).institute_id = $event, handleInstituteChange]
			}, null, _parent));
			_push(`</div><div class="flex flex-wrap justify-center gap-3 pt-2">`);
			_push(ssrRenderComponent(BackButton_default, null, null, _parent));
			_push(`<button type="submit" class="ui-btn-primary"${includeBooleanAttr(unref(loading)) ? " disabled" : ""}>${ssrInterpolate(unref(loading) ? "Updating..." : "Update Profile")}</button></div></form></div>`);
		};
	}
});
// app/pages/my-profile/update.vue
var _sfc_setup = update_vue_vue_type_script_setup_true_lang_default.setup;
update_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/my-profile/update.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var update_default = update_vue_vue_type_script_setup_true_lang_default;

export { update_default as default };
//# sourceMappingURL=update-DJPF4-fw.mjs.map
