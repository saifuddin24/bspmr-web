import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { a as useRouter, c as useAuthStore, d as useAsyncData, N as NuxtLink } from '../virtual/entry.mjs';
import { u as useMemberStore } from './member-C2pGtxNk.mjs';
import { t as toast } from './toast-CyL3Wpg9.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { I as Input_default } from './Input-C-OeTFsn.mjs';
import { F as Form_default } from './Form-AYiiarAD.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { v as defineComponent, w as withAsyncContext, D as ref, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, u as unref, y as withCtx, a2 as createTextVNode, Z as ssrRenderAttr, E as computed, X as useSSRContext } from '../_/vue.mjs';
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
import './render-list-T7RaFHiu.mjs';
import './institute-1eVug-oX.mjs';
import './membership-fee-ByY3mGYS.mjs';

// app/pages/my-membership/register.vue?vue&type=script&setup=true&lang.ts
var register_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "register",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const router = useRouter();
		const authStore = useAuthStore();
		const memberStore = useMemberStore();
		const { data: existingMember, pending: checkingMember } = ([__temp, __restore] = withAsyncContext(() => useAsyncData("check-membership", () => memberStore.fetchMyMembership())), __temp = await __temp, __restore(), __temp);
		const loading = ref(false);
		const formError = ref(null);
		const user = computed(() => authStore.user);
		const form = ref({
			user_id: null,
			father_name: "",
			mother_name: "",
			spouse_name: "",
			date_of_birth: "",
			gender: "",
			marital_status: "",
			mailing_address: "",
			permanent_address: "",
			bmdc_reg_no: "",
			national_id_no: "",
			orchid_id: "",
			specialty: "",
			field_of_special_interest: "",
			member_of_other_society: "",
			number_of_publications: null,
			education_info: [{
				degree: "",
				year: null,
				institute: ""
			}],
			ongoing_course: {
				name: "",
				institute: "",
				status: ""
			},
			membership_fee_id: null,
			already_member: {
				is_member: false,
				type: ""
			}
		});
		const profileForm = ref({
			email: user.value?.email || "",
			designation: user.value?.designation || "",
			institute_id: user.value?.institute_id || null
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
				const profileUpdatePayload = {};
				if (profileForm.value.email !== user.value?.email) profileUpdatePayload.email = profileForm.value.email;
				if (profileForm.value.designation !== user.value?.designation) profileUpdatePayload.designation = profileForm.value.designation;
				if (profileForm.value.institute_id !== user.value?.institute_id) profileUpdatePayload.institute_id = profileForm.value.institute_id;
				if (Object.keys(profileUpdatePayload).length > 0) {
					await authStore.updateProfile(profileUpdatePayload);
					await authStore.fetchUser();
				}
				await memberStore.createMember(form.value);
				toast.success("Membership application submitted successfully");
				router.push("/my-membership/attachments");
			} catch (error) {
				formError.value = "Failed to create member.";
				toast.error("Submission failed. Please try again.");
				console.error(error);
			} finally {
				loading.value = false;
			}
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Apply for Membership",
				subtitle: "Fill in your details to join BSPMR",
				crumbs: [
					{
						label: "Dashboard",
						to: "/dashboard"
					},
					{
						label: "My Membership",
						to: "/my-membership"
					},
					{ label: "Register" }
				]
			}, null, _parent));
			if (unref(checkingMember)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (unref(existingMember)) {
				_push(`<div class="ui-card flex flex-col items-center gap-4 p-8 text-center md:p-12"><span class="flex size-14 items-center justify-center rounded-2xl bg-brand-50 text-2xl text-brand-600"><i class="far fa-check-circle"></i></span><p class="text-lg font-semibold text-ink-800"> You have already submitted your membership application. </p>`);
				_push(ssrRenderNuxtLink(NuxtLink, {
					to: "/my-membership",
					class: "ui-btn-primary"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`View Membership`);
						else return [createTextVNode("View Membership")];
					}),
					_: 1
				}, _parent));
				_push(`</div>`);
			} else {
				_push(`<div class="ui-card space-y-6 p-5 md:p-8"><div class="grid grid-cols-1 gap-4 md:grid-cols-2"><div><label class="ui-label">Full Name</label><input type="text"${ssrRenderAttr("value", unref(user)?.name)} disabled class="ui-input"></div><div><label class="ui-label">Phone</label><input type="text"${ssrRenderAttr("value", unref(user)?.phone)} disabled class="ui-input"></div><div><label class="ui-label">Email</label><input${ssrRenderAttr("value", unref(profileForm).email)} type="email" class="ui-input"></div><div><label class="ui-label">Designation</label><input${ssrRenderAttr("value", unref(profileForm).designation)} type="text" class="ui-input"></div><div><label class="ui-label">Institute</label>`);
				_push(ssrRenderComponent(Input_default, {
					modelValue: unref(profileForm).institute_id,
					"onUpdate:modelValue": ($event) => unref(profileForm).institute_id = $event,
					disabled: !!unref(user)?.institute_id
				}, null, _parent));
				_push(`</div></div>`);
				_push(ssrRenderComponent(Form_default, {
					form: unref(form),
					userForm: {},
					loading: unref(loading),
					formError: unref(formError),
					onSubmit: submitForm,
					onAddEducation: addEducation,
					onRemoveEducation: removeEducation
				}, null, _parent));
				_push(`<p class="text-sm text-ink-600"><b class="text-ink-900">N.B.</b> Fields marked with a red star (<span class="text-brand-600">*</span>) are required. </p></div>`);
			}
			_push(`<div class="flex justify-center">`);
			_push(ssrRenderComponent(BackButton_default, null, null, _parent));
			_push(`</div></div>`);
		};
	}
});
// app/pages/my-membership/register.vue
var _sfc_setup = register_vue_vue_type_script_setup_true_lang_default.setup;
register_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/my-membership/register.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var register_default = register_vue_vue_type_script_setup_true_lang_default;

export { register_default as default };
//# sourceMappingURL=register-BNAzhtys.mjs.map
