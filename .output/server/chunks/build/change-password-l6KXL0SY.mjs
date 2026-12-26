import { c as useAuthStore, a as useRouter } from '../virtual/entry.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, Z as ssrRenderAttr, u as unref, r as reactive, X as useSSRContext } from '../_/vue.mjs';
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

// app/pages/my-profile/change-password.vue?vue&type=script&setup=true&lang.ts
var change_password_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "change-password",
	__ssrInlineRender: true,
	setup(__props) {
		useAuthStore();
		useRouter();
		const form = reactive({
			old_password: "",
			new_password: "",
			new_password_confirmation: ""
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Change Password",
				subtitle: "Choose a strong password you don't use elsewhere",
				crumbs: [
					{
						label: "Dashboard",
						to: "/dashboard"
					},
					{
						label: "My Profile",
						to: "/my-profile"
					},
					{ label: "Change Password" }
				]
			}, null, _parent));
			_push(`<form class="ui-card max-w-2xl space-y-5 p-5 md:p-8"><div><label class="ui-label">Old Password</label><input${ssrRenderAttr("value", unref(form).old_password)} type="password" required class="ui-input"></div><div><label class="ui-label">New Password</label><input${ssrRenderAttr("value", unref(form).new_password)} type="password" required class="ui-input"></div><div><label class="ui-label">Confirm New Password</label><input${ssrRenderAttr("value", unref(form).new_password_confirmation)} type="password" required class="ui-input"></div><div class="flex flex-wrap justify-center gap-3 pt-2">`);
			_push(ssrRenderComponent(BackButton_default, null, null, _parent));
			_push(`<button type="submit" class="ui-btn-primary">Change Password</button></div></form></div>`);
		};
	}
});
// app/pages/my-profile/change-password.vue
var _sfc_setup = change_password_vue_vue_type_script_setup_true_lang_default.setup;
change_password_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/my-profile/change-password.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var change_password_default = change_password_vue_vue_type_script_setup_true_lang_default;

export { change_password_default as default };
//# sourceMappingURL=change-password-l6KXL0SY.mjs.map
