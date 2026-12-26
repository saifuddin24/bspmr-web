import { b as useRoute } from '../virtual/entry.mjs';
import { u as useMembershipFeeStore } from './membership-fee-ByY3mGYS.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { I as Input_default } from './Input-C-OeTFsn.mjs';
import { v as defineComponent, I as watch, x as ssrRenderAttrs, q as mergeProps, _ as ssrInterpolate, u as unref, Z as ssrRenderAttr, g as ssrRenderComponent, $ as includeBooleanAttr, a0 as ssrLooseContain, a1 as ssrLooseEqual, ag as ssrRenderDynamicModel, E as computed, a7 as ssrRenderClass, D as ref, X as useSSRContext } from '../_/vue.mjs';

// app/components/DateInput.vue
var _sfc_main = {
	__name: "DateInput",
	__ssrInlineRender: true,
	props: { modelValue: {
		type: String,
		default: ""
	} },
	emits: ["update:modelValue"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const day = ref("");
		const month = ref("");
		const year = ref("");
		if (props.modelValue) {
			const parts = props.modelValue.split("-");
			if (parts.length === 3) {
				year.value = parts[0];
				month.value = parts[1];
				day.value = parts[2];
			}
		}
		const isDayValid = computed(() => /^\d{2}$/.test(day.value) && parseInt(day.value) >= 1 && parseInt(day.value) <= 31);
		const isMonthValid = computed(() => /^\d{2}$/.test(month.value) && parseInt(month.value) >= 1 && parseInt(month.value) <= 12);
		const isYearValid = computed(() => /^\d{4}$/.test(year.value));
		watch([
			day,
			month,
			year
		], () => {
			if (isDayValid.value && isMonthValid.value && isYearValid.value) {
				const formattedDate = `${year.value}-${month.value}-${day.value}`;
				emit("update:modelValue", formattedDate);
			} else emit("update:modelValue", "");
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "grid grid-cols-3 gap-2" }, _attrs))}><input type="text" name="day"${ssrRenderAttr("value", day.value)} maxlength="2" class="${ssrRenderClass([{ "border-green-500 bg-green-50/40": isDayValid.value }, "ui-input min-w-0 px-2 text-center"])}" placeholder="DD"><input type="text" name="month"${ssrRenderAttr("value", month.value)} maxlength="2" class="${ssrRenderClass([{ "border-green-500 bg-green-50/40": isMonthValid.value }, "ui-input min-w-0 px-2 text-center"])}" placeholder="MM"><input type="text" name="year"${ssrRenderAttr("value", year.value)} maxlength="4" class="${ssrRenderClass([{ "border-green-500 bg-green-50/40": isYearValid.value }, "ui-input min-w-0 px-2 text-center"])}" placeholder="YYYY"></div>`);
		};
	}
};
var _sfc_setup$1 = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/DateInput.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
// app/components/member/Form.vue?vue&type=script&setup=true&lang.ts
var Form_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Form",
	__ssrInlineRender: true,
	props: {
		form: { default: () => ({}) },
		userForm: { default: () => ({}) },
		loading: {
			type: Boolean,
			default: false
		},
		formError: { default: null }
	},
	emits: [
		"submit",
		"addEducation",
		"removeEducation"
	],
	setup(__props, { emit: __emit }) {
		const route = useRoute();
		const membershipFeeStore = useMembershipFeeStore();
		const props = __props;
		const isEditMode = computed(() => route.path.startsWith("/my-membership/edit"));
		const handleInstituteChange = (value) => {
			props.userForm.institute_id = value;
		};
		const hasAnyUserField = computed(() => {
			return Object.values(props.userForm).some((v) => v);
		});
		const membershipFees = computed(() => membershipFeeStore.membershipFees);
		const syncFeeIdFromMemberType = () => {
			if (props.form.member_type && !props.form.membership_fee_id) {
				const matched = membershipFeeStore.membershipFees.find((f) => f.member_type === props.form.member_type);
				if (matched) props.form.membership_fee_id = matched.id;
			}
		};
		watch(() => props.form.member_type, () => syncFeeIdFromMemberType());
		watch(() => props.form.already_member, (val) => {
			if (val?.is_member && val.type) {
				const matched = membershipFeeStore.membershipFees.find((f) => f.member_type === val.type);
				if (matched) props.form.membership_fee_id = matched.id;
			}
		}, { deep: true });
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<form${ssrRenderAttrs(mergeProps({ class: "space-y-6" }, _attrs))}>`);
			if (__props.formError) _push(`<div class="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">${ssrInterpolate(__props.formError)}</div>`);
			else _push(`<!---->`);
			_push(`<div class="grid grid-cols-1 gap-4 md:grid-cols-2">`);
			if (unref(hasAnyUserField)) {
				_push(`<!--[--><div><label class="ui-label">Name</label><input${ssrRenderAttr("value", __props.userForm.name)} type="text" class="ui-input" required></div><div><label class="ui-label">Email</label><input${ssrRenderAttr("value", __props.userForm.email)} type="email" class="ui-input"></div><div><label class="ui-label">Designation</label><input${ssrRenderAttr("value", __props.userForm.designation)} type="text" class="ui-input"></div><div><label for="institute_id" class="ui-label">Institute</label>`);
				_push(ssrRenderComponent(Input_default, {
					modelValue: __props.userForm.institute_id,
					"onUpdate:modelValue": [($event) => __props.userForm.institute_id = $event, handleInstituteChange]
				}, null, _parent));
				_push(`</div><!--]-->`);
			} else _push(`<!---->`);
			_push(`<div><label class="ui-label">Date of Birth</label>`);
			_push(ssrRenderComponent(_sfc_main, {
				modelValue: __props.form.date_of_birth,
				"onUpdate:modelValue": ($event) => __props.form.date_of_birth = $event
			}, null, _parent));
			_push(`</div><div><label class="ui-label">Gender<span class="text-brand-600">*</span></label><select class="ui-input" required><option value="" disabled${includeBooleanAttr(Array.isArray(__props.form.gender) ? ssrLooseContain(__props.form.gender, "") : ssrLooseEqual(__props.form.gender, "")) ? " selected" : ""}>Select</option><option value="Male"${includeBooleanAttr(Array.isArray(__props.form.gender) ? ssrLooseContain(__props.form.gender, "Male") : ssrLooseEqual(__props.form.gender, "Male")) ? " selected" : ""}>Male</option><option value="Female"${includeBooleanAttr(Array.isArray(__props.form.gender) ? ssrLooseContain(__props.form.gender, "Female") : ssrLooseEqual(__props.form.gender, "Female")) ? " selected" : ""}>Female</option><option value="Other"${includeBooleanAttr(Array.isArray(__props.form.gender) ? ssrLooseContain(__props.form.gender, "Other") : ssrLooseEqual(__props.form.gender, "Other")) ? " selected" : ""}>Other</option></select></div><div><label class="ui-label">National ID No</label><input${ssrRenderAttr("value", __props.form.national_id_no)} type="text" class="ui-input"></div><div><label class="ui-label">Father&#39;s Name</label><input${ssrRenderAttr("value", __props.form.father_name)} type="text" class="ui-input"></div><div><label class="ui-label">Mother&#39;s Name</label><input${ssrRenderAttr("value", __props.form.mother_name)} type="text" class="ui-input"></div><div><label class="ui-label">Marital Status</label><select class="ui-input"><option value="" disabled${includeBooleanAttr(Array.isArray(__props.form.marital_status) ? ssrLooseContain(__props.form.marital_status, "") : ssrLooseEqual(__props.form.marital_status, "")) ? " selected" : ""}>Select</option><option value="Married"${includeBooleanAttr(Array.isArray(__props.form.marital_status) ? ssrLooseContain(__props.form.marital_status, "Married") : ssrLooseEqual(__props.form.marital_status, "Married")) ? " selected" : ""}>Married</option><option value="Unmarried"${includeBooleanAttr(Array.isArray(__props.form.marital_status) ? ssrLooseContain(__props.form.marital_status, "Unmarried") : ssrLooseEqual(__props.form.marital_status, "Unmarried")) ? " selected" : ""}>Unmarried</option></select></div><div><label class="ui-label">Spouse Name</label><input${ssrRenderAttr("value", __props.form.spouse_name)} type="text" class="ui-input"></div><div><label class="ui-label">BMDC Reg No<span class="text-brand-600">*</span></label><input${ssrRenderAttr("value", __props.form.bmdc_reg_no)} type="text" class="ui-input"></div><div><label class="ui-label">Orchid ID</label><input${ssrRenderAttr("value", __props.form.orchid_id)} type="text" class="ui-input"></div><div><label class="ui-label">Specialty</label><input${ssrRenderAttr("value", __props.form.specialty)} type="text" class="ui-input"></div></div><div class="space-y-3"><label class="ui-label mb-0"> Educational Information<span class="text-brand-600">*</span></label><!--[-->`);
			ssrRenderList(__props.form.education_info, (edu, index) => {
				_push(`<div class="flex items-start gap-2"><div class="grid min-w-0 flex-1 grid-cols-1 gap-2 md:grid-cols-3"><input${ssrRenderAttr("value", edu.degree)} type="text" placeholder="Degree" class="ui-input"><input${ssrRenderAttr("value", edu.year)} type="number" placeholder="Year" class="ui-input"><input${ssrRenderAttr("value", edu.institute)} type="text" placeholder="Institute" class="ui-input"></div><button type="button" aria-label="Remove degree" class="flex size-11 shrink-0 items-center justify-center rounded-xl text-red-500 transition-colors hover:bg-red-50"><i class="far fa-trash"></i></button></div>`);
			});
			_push(`<!--]--><div class="flex justify-center"><button type="button" class="ui-btn-outline"><i class="far fa-plus"></i> Add Degree </button></div></div><div class="space-y-3 rounded-2xl border border-ink-100 bg-ink-50 p-4 md:p-5"><h3 class="text-sm font-bold text-ink-900"> If Any Ongoing Course (for PMR Students) </h3><div class="grid grid-cols-1 gap-2 md:grid-cols-3"><input${ssrRenderAttr("value", __props.form.ongoing_course.name)} type="text" placeholder="Course Name" class="ui-input bg-white"><input${ssrRenderAttr("value", __props.form.ongoing_course.institute)} type="text" placeholder="Institute" class="ui-input bg-white"><input${ssrRenderAttr("value", __props.form.ongoing_course.status)} type="text" placeholder="Status" class="ui-input bg-white"></div></div><div><label class="ui-label">Field of Special Interest</label><textarea rows="3" class="ui-input">${ssrInterpolate(__props.form.field_of_special_interest)}</textarea></div><div class="grid grid-cols-1 gap-4 md:grid-cols-2"><div><label class="ui-label">Member of Other Societies</label><input${ssrRenderAttr("value", __props.form.member_of_other_society)} type="text" class="ui-input"></div><div><label class="ui-label">Number of Publications</label><input${ssrRenderAttr("value", __props.form.number_of_publications)} type="number" class="ui-input"></div></div><div class="grid grid-cols-1 gap-4 md:grid-cols-2"><div><label class="ui-label">Mailing Address</label><textarea rows="3" class="ui-input">${ssrInterpolate(__props.form.mailing_address)}</textarea></div><div><label class="ui-label">Permanent Address</label><textarea rows="3" class="ui-input">${ssrInterpolate(__props.form.permanent_address)}</textarea></div></div>`);
			if (!unref(isEditMode) && __props.form.already_member) {
				_push(`<div class="grid gap-4 rounded-2xl border border-brand-100 bg-brand-50 p-4 md:p-5"><div><label class="ui-label">Already a Member?</label><div class="mt-2 flex items-center gap-2"><input type="checkbox" id="is_member"${ssrRenderDynamicModel("checkbox", __props.form.already_member.is_member, void 0)} class="size-4 rounded accent-brand-600"><label for="is_member" class="text-sm text-ink-800"> Check if you&#39;re already a member </label></div></div><div><label class="ui-label">Membership Type</label><select class="ui-input bg-white"${includeBooleanAttr(!__props.form.already_member.is_member) ? " disabled" : ""}${includeBooleanAttr(__props.form.already_member.is_member) ? " required" : ""}><option value="" disabled${includeBooleanAttr(Array.isArray(__props.form.already_member.type) ? ssrLooseContain(__props.form.already_member.type, "") : ssrLooseEqual(__props.form.already_member.type, "")) ? " selected" : ""}>Select Type</option><!--[-->`);
				ssrRenderList(unref(membershipFees), (fee) => {
					_push(`<option${ssrRenderAttr("value", fee.member_type)}${includeBooleanAttr(Array.isArray(__props.form.already_member.type) ? ssrLooseContain(__props.form.already_member.type, fee.member_type) : ssrLooseEqual(__props.form.already_member.type, fee.member_type)) ? " selected" : ""}>${ssrInterpolate(fee.member_type)}</option>`);
				});
				_push(`<!--]--></select></div><p class="text-sm font-medium text-brand-800"> If the current membership type and the desired type are the same, no payment will be needed. </p></div>`);
			} else _push(`<!---->`);
			if (!unref(isEditMode)) {
				_push(`<div><label class="ui-label"> Desired Membership Type<span class="text-brand-600">*</span></label>`);
				if (unref(membershipFees).length === 0) _push(`<div class="ui-input text-ink-400"> Loading... </div>`);
				else {
					_push(`<select class="ui-input" required${includeBooleanAttr(__props.form.already_member.is_member && __props.form.already_member.type === "Life Member") ? " disabled" : ""}><option${ssrRenderAttr("value", null)} disabled${includeBooleanAttr(Array.isArray(__props.form.membership_fee_id) ? ssrLooseContain(__props.form.membership_fee_id, null) : ssrLooseEqual(__props.form.membership_fee_id, null)) ? " selected" : ""}>Select</option><!--[-->`);
					ssrRenderList(unref(membershipFees), (fee) => {
						_push(`<option${ssrRenderAttr("value", fee.id)}${includeBooleanAttr(__props.form.already_member.is_member && __props.form.already_member.type === "Life Member" && fee.member_type !== "Life Member") ? " disabled" : ""}${includeBooleanAttr(Array.isArray(__props.form.membership_fee_id) ? ssrLooseContain(__props.form.membership_fee_id, fee.id) : ssrLooseEqual(__props.form.membership_fee_id, fee.id)) ? " selected" : ""}>${ssrInterpolate(fee.member_type)} (Fee ${ssrInterpolate(fee.fee.toLocaleString())} BDT) </option>`);
					});
					_push(`<!--]--></select>`);
				}
				_push(`</div>`);
			} else _push(`<!---->`);
			_push(`<div class="flex justify-center"><button type="submit" class="ui-btn-primary px-8"${includeBooleanAttr(__props.loading || !__props.form.user_id) ? " disabled" : ""}>${ssrInterpolate(__props.loading ? "Submitting..." : "Submit Application")}</button></div></form>`);
		};
	}
});
// app/components/member/Form.vue
var _sfc_setup = Form_vue_vue_type_script_setup_true_lang_default.setup;
Form_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/member/Form.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var Form_default = Object.assign(Form_vue_vue_type_script_setup_true_lang_default, { __name: "MemberForm" });

export { Form_default as F };
//# sourceMappingURL=Form-AYiiarAD.mjs.map
