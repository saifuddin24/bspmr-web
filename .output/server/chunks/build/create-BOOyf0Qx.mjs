import { a as useRouter } from '../virtual/entry.mjs';
import { u as useMemberStore } from './member-C2pGtxNk.mjs';
import { u as useUserStore } from './user-tYs5Neib.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { I as Input_default } from './Input-C-OeTFsn.mjs';
import { F as Form_default } from './Form-AYiiarAD.mjs';
import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, j as createVNode, Z as ssrRenderAttr, u as unref, $ as includeBooleanAttr, _ as ssrInterpolate, D as ref, X as useSSRContext } from '../_/vue.mjs';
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
import './membership-fee-ByY3mGYS.mjs';

// app/pages/members/create.vue?vue&type=script&setup=true&lang.ts
var create_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "create",
	__ssrInlineRender: true,
	setup(__props) {
		const router = useRouter();
		const memberStore = useMemberStore();
		useUserStore();
		const loading = ref(false);
		const formError = ref(null);
		const phone = ref("");
		const foundUser = ref(null);
		const searching = ref(false);
		const userNotFound = ref(false);
		const newUserForm = ref({
			name: "",
			email: "",
			phone: "",
			designation: "",
			institute_id: ""
		});
		const editableUser = ref({});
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
				const newMember = await memberStore.createMember(form.value);
				if (!newMember?.id) throw new Error("Member creation failed or ID missing");
				router.push(`/members/${newMember.id}/attachments`);
			} catch (error) {
				formError.value = "Failed to create member.";
				console.error(error);
			} finally {
				loading.value = false;
			}
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Add New Member",
				subtitle: "Find an existing user by phone number or create a new one, then fill in the membership details",
				crumbs: [
					{
						label: "Admin",
						to: "/admin"
					},
					{
						label: "Manage Members",
						to: "/members"
					},
					{ label: "Create" }
				]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(BackButton_default, null, null, _parent, _scopeId));
					else return [createVNode(BackButton_default)];
				}),
				_: 1
			}, _parent));
			_push(`<div class="ui-card space-y-6 p-5 md:p-8"><div><label for="member-phone" class="ui-label">Enter Phone Number</label><div class="flex flex-col gap-3 sm:flex-row"><input id="member-phone"${ssrRenderAttr("value", unref(phone))} type="text" class="ui-input flex-1" placeholder="Phone number"><button type="button" class="ui-btn-primary"${includeBooleanAttr(unref(searching)) ? " disabled" : ""}><i class="far fa-search"></i> ${ssrInterpolate(unref(searching) ? "Searching..." : "Search")}</button></div></div>`);
			if (unref(userNotFound)) {
				_push(`<div class="space-y-4 rounded-2xl border border-red-200 bg-red-50/50 p-4 md:p-6"><h3 class="text-center text-base font-extrabold text-red-600">Existing Data Not Found! Create New</h3><div class="grid gap-4 md:grid-cols-2"><input${ssrRenderAttr("value", unref(newUserForm).name)} type="text" class="ui-input" placeholder="Full Name" aria-label="Full Name"><input${ssrRenderAttr("value", unref(phone))} type="text" class="ui-input" disabled aria-label="Phone"><input${ssrRenderAttr("value", unref(newUserForm).email)} type="email" class="ui-input" placeholder="Email" aria-label="Email"><input${ssrRenderAttr("value", unref(newUserForm).designation)} type="text" class="ui-input" placeholder="Designation" aria-label="Designation"><div class="md:col-span-2">`);
				_push(ssrRenderComponent(Input_default, {
					modelValue: unref(newUserForm).institute_id,
					"onUpdate:modelValue": ($event) => unref(newUserForm).institute_id = $event
				}, null, _parent));
				_push(`</div></div><div class="flex justify-center"><button type="button" class="ui-btn-primary"${includeBooleanAttr(unref(loading)) ? " disabled" : ""}>${ssrInterpolate(unref(loading) ? "Creating..." : "Create User")}</button></div></div>`);
			} else _push(`<!---->`);
			if (unref(foundUser)) {
				_push(`<div class="space-y-4 rounded-2xl border border-green-200 bg-green-50/50 p-4 md:p-6"><h3 class="text-center text-base font-extrabold text-green-700">Existing Data Found</h3><div class="grid gap-4 md:grid-cols-2"><input${ssrRenderAttr("value", unref(editableUser).name)} type="text" class="ui-input" placeholder="Name" aria-label="Name"><input${ssrRenderAttr("value", unref(editableUser).email)} type="email" class="ui-input" placeholder="Email" aria-label="Email"><input${ssrRenderAttr("value", unref(editableUser).designation)} type="text" class="ui-input" placeholder="Designation" aria-label="Designation">`);
				_push(ssrRenderComponent(Input_default, {
					modelValue: unref(editableUser).institute_id,
					"onUpdate:modelValue": ($event) => unref(editableUser).institute_id = $event
				}, null, _parent));
				_push(`</div><div class="flex justify-center"><button type="button" class="ui-btn-primary"${includeBooleanAttr(unref(loading)) ? " disabled" : ""}>${ssrInterpolate(unref(loading) ? "Updating..." : "Update User Info")}</button></div></div>`);
			} else _push(`<!---->`);
			_push(ssrRenderComponent(Form_default, {
				form: unref(form),
				userForm: {},
				loading: unref(loading),
				formError: unref(formError),
				onSubmit: submitForm,
				onAddEducation: addEducation,
				onRemoveEducation: removeEducation
			}, null, _parent));
			_push(`</div></div>`);
		};
	}
});
// app/pages/members/create.vue
var _sfc_setup = create_vue_vue_type_script_setup_true_lang_default.setup;
create_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/members/create.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var create_default = create_vue_vue_type_script_setup_true_lang_default;

export { create_default as default };
//# sourceMappingURL=create-BOOyf0Qx.mjs.map
