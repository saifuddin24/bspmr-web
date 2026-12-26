import { a as useRouter, c as useAuthStore } from '../virtual/entry.mjs';
import { u as useMemberStore } from './member-C2pGtxNk.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { F as Form_default } from './Form-AYiiarAD.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { v as defineComponent, D as ref, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, u as unref, X as useSSRContext } from '../_/vue.mjs';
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
import './membership-fee-ByY3mGYS.mjs';
import './Input-C-OeTFsn.mjs';
import './institute-1eVug-oX.mjs';

// app/pages/my-membership/edit.vue?vue&type=script&setup=true&lang.ts
var edit_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "edit",
	__ssrInlineRender: true,
	setup(__props) {
		const router = useRouter();
		const memberStore = useMemberStore();
		const authStore = useAuthStore();
		const loading = ref(false);
		const formError = ref(null);
		const form = ref(null);
		const userForm = ref({
			name: authStore.user?.name || "",
			email: authStore.user?.email || "",
			designation: authStore.user?.designation || "",
			institute_id: authStore.user?.institute_id ? Number(authStore.user.institute_id) : null
		});
		const addEducation = () => {
			form.value.education_info.push({
				degree: "",
				year: (/* @__PURE__ */ new Date()).getFullYear(),
				institute: ""
			});
		};
		const removeEducation = (index) => {
			form.value.education_info.splice(index, 1);
		};
		const submitForm = async () => {
			try {
				loading.value = true;
				await memberStore.updateMyMembership(form.value);
				if (Object.values(userForm.value).some((v) => v)) {
					await authStore.updateProfile(userForm.value);
					await authStore.fetchUser();
				}
				router.push("/my-membership");
			} catch (error) {
				formError.value = error.response?.data?.message || "Failed to update membership.";
				console.error(error);
			} finally {
				loading.value = false;
			}
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Edit Member",
				subtitle: "Update your membership information",
				crumbs: [
					{
						label: "Dashboard",
						to: "/dashboard"
					},
					{
						label: "My Membership",
						to: "/my-membership"
					},
					{ label: "Edit" }
				]
			}, null, _parent));
			if (unref(form)) _push(ssrRenderComponent(Form_default, {
				form: unref(form),
				userForm: unref(userForm),
				loading: unref(loading),
				formError: unref(formError),
				onSubmit: submitForm,
				onAddEducation: addEducation,
				onRemoveEducation: removeEducation,
				class: "ui-card p-5 md:p-8"
			}, null, _parent));
			else _push(ssrRenderComponent(common_default, null, null, _parent));
			_push(`<div class="flex justify-center">`);
			_push(ssrRenderComponent(BackButton_default, null, null, _parent));
			_push(`</div></div>`);
		};
	}
});
// app/pages/my-membership/edit.vue
var _sfc_setup = edit_vue_vue_type_script_setup_true_lang_default.setup;
edit_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/my-membership/edit.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var edit_default = edit_vue_vue_type_script_setup_true_lang_default;

export { edit_default as default };
//# sourceMappingURL=edit-Ssqziwh8.mjs.map
