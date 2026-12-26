import { b as useRoute, a as useRouter, c as useAuthStore } from '../virtual/entry.mjs';
import { u as useUserStore } from './user-tYs5Neib.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { I as Input_default } from './Input-C-OeTFsn.mjs';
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
import './institute-1eVug-oX.mjs';

// app/pages/settings/user-list/[id].vue?vue&type=script&setup=true&lang.ts
var _id__vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "[id]",
	__ssrInlineRender: true,
	setup(__props) {
		const route = useRoute();
		useRouter();
		useUserStore();
		const authStore = useAuthStore();
		const isEditMode = computed(() => route.params.id !== "add");
		const loading = ref(false);
		const formError = ref(null);
		const form = ref({
			name: "",
			email: "",
			phone: "",
			designation: "",
			institute_id: null,
			password: "",
			password_confirmation: "",
			role: "User"
		});
		const roles = [
			"User",
			"Admin",
			"Super Admin"
		];
		const canAssignRole = (role) => {
			return role !== "Super Admin" || authStore.user?.role === "Super Admin";
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: unref(isEditMode) ? "Edit User" : "Add New User",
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
						label: "User List",
						to: "/settings/user-list"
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
			_push(`<form class="ui-card space-y-6 p-5 md:p-8">`);
			if (unref(formError)) _push(`<div role="alert" class="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">${ssrInterpolate(unref(formError))}</div>`);
			else _push(`<!---->`);
			_push(`<div class="grid gap-6 md:grid-cols-2"><div><label for="name" class="ui-label">Name</label><input id="name"${ssrRenderAttr("value", unref(form).name)} type="text" required class="ui-input"></div><div><label for="phone" class="ui-label">Phone</label><input id="phone"${ssrRenderAttr("value", unref(form).phone)} type="text" class="ui-input"${includeBooleanAttr(unref(isEditMode)) ? " disabled" : ""}></div><div><label for="email" class="ui-label">Email</label><input id="email"${ssrRenderAttr("value", unref(form).email)} type="email" class="ui-input"></div><div><label for="designation" class="ui-label">Designation</label><input id="designation"${ssrRenderAttr("value", unref(form).designation)} type="text" class="ui-input"></div></div><div><span class="ui-label">Institute</span>`);
			_push(ssrRenderComponent(Input_default, {
				modelValue: unref(form).institute_id,
				"onUpdate:modelValue": ($event) => unref(form).institute_id = $event
			}, null, _parent));
			_push(`</div><div class="grid gap-6 md:grid-cols-2"><div><label for="password" class="ui-label">${ssrInterpolate(unref(isEditMode) ? "New Password (Leave blank to keep current)" : "Password")}</label><input id="password"${ssrRenderAttr("value", unref(form).password)} type="password"${includeBooleanAttr(!unref(isEditMode)) ? " required" : ""} minlength="6" class="ui-input"></div>`);
			if (unref(form).password) _push(`<div><label for="password_confirmation" class="ui-label">Confirm Password</label><input id="password_confirmation"${ssrRenderAttr("value", unref(form).password_confirmation)} type="password"${includeBooleanAttr(!!unref(form).password) ? " required" : ""} class="ui-input"></div>`);
			else _push(`<!---->`);
			_push(`<div><label for="role" class="ui-label">Role</label><select id="role" required class="ui-input"><!--[-->`);
			ssrRenderList(roles, (role) => {
				_push(`<option${ssrRenderAttr("value", role)}${includeBooleanAttr(!canAssignRole(role)) ? " disabled" : ""}${includeBooleanAttr(Array.isArray(unref(form).role) ? ssrLooseContain(unref(form).role, role) : ssrLooseEqual(unref(form).role, role)) ? " selected" : ""}>${ssrInterpolate(role)}</option>`);
			});
			_push(`<!--]--></select></div></div><div class="flex justify-end border-t border-ink-100 pt-5"><button type="submit"${includeBooleanAttr(unref(loading)) ? " disabled" : ""} class="ui-btn-primary">${ssrInterpolate(unref(loading) ? "Saving..." : unref(isEditMode) ? "Update User" : "Create User")}</button></div></form></div>`);
		};
	}
});
// app/pages/settings/user-list/[id].vue
var _sfc_setup = _id__vue_vue_type_script_setup_true_lang_default.setup;
_id__vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/settings/user-list/[id].vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var _id__default = _id__vue_vue_type_script_setup_true_lang_default;

export { _id__default as default };
//# sourceMappingURL=_id_-BVBeGkG3.mjs.map
