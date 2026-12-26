import { c as useAuthStore, a as useRouter } from '../virtual/entry.mjs';
import { ah as useId, x as ssrRenderAttrs, q as mergeProps, Z as ssrRenderAttr, u as unref, a7 as ssrRenderClass, $ as includeBooleanAttr, _ as ssrInterpolate, v as defineComponent, D as ref, X as useSSRContext } from '../_/vue.mjs';

// app/components/auth/Step1.vue?vue&type=script&setup=true&lang.ts
var Step1_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Step1",
	__ssrInlineRender: true,
	props: ["modelValue", "target"],
	emits: ["update:modelValue", "close"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		useAuthStore();
		const phoneId = `auth-phone-${useId()}`;
		const isLoading = ref(false);
		const phoneError = ref("");
		const phone = ref(props.modelValue.phone || "");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<form${ssrRenderAttrs(mergeProps({ class: "space-y-5" }, _attrs))}><div class="text-center"><span class="mx-auto mb-3 flex size-12 items-center justify-center rounded-full bg-brand-50 text-brand-600"><i class="far fa-phone" aria-hidden="true"></i></span><h3 class="text-2xl font-extrabold text-ink-900">Enter Your Phone</h3></div><div><label${ssrRenderAttr("for", phoneId)} class="ui-label">Phone Number</label><input${ssrRenderAttr("id", phoneId)}${ssrRenderAttr("value", unref(phone))} type="text" placeholder="Phone Number" class="${ssrRenderClass([unref(phoneError) ? "border-red-500 focus:border-red-500 focus:ring-red-100" : "", "ui-input"])}"${ssrRenderAttr("aria-invalid", unref(phoneError) ? "true" : "false")}${includeBooleanAttr(unref(isLoading)) ? " disabled" : ""}>`);
			if (unref(phoneError)) _push(`<p class="mt-1.5 text-sm font-medium text-red-600" role="alert">${ssrInterpolate(unref(phoneError))}</p>`);
			else _push(`<!---->`);
			_push(`</div><button type="submit" class="ui-btn-primary w-full py-3"${includeBooleanAttr(unref(isLoading)) ? " disabled" : ""}>`);
			if (unref(isLoading)) _push(`<span>Checking...</span>`);
			else _push(`<span>Continue</span>`);
			_push(`</button></form>`);
		};
	}
});
// app/components/auth/Step1.vue
var _sfc_setup$3 = Step1_vue_vue_type_script_setup_true_lang_default.setup;
Step1_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/auth/Step1.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var Step1_default = Object.assign(Step1_vue_vue_type_script_setup_true_lang_default, { __name: "AuthStep1" });
// app/components/auth/Step2.vue?vue&type=script&setup=true&lang.ts
var Step2_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Step2",
	__ssrInlineRender: true,
	props: ["modelValue", "target"],
	emits: ["update:modelValue", "close"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		useAuthStore();
		useRouter();
		const uid = `auth-login-${useId()}`;
		const isLoading = ref(false);
		const password = ref("");
		const error = ref("");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<form${ssrRenderAttrs(mergeProps({ class: "space-y-5" }, _attrs))}><div class="text-center"><span class="mx-auto mb-3 flex size-12 items-center justify-center rounded-full bg-brand-50 text-brand-600"><i class="far fa-lock" aria-hidden="true"></i></span><h3 class="text-2xl font-extrabold text-ink-900">Login</h3></div><div><label${ssrRenderAttr("for", `${uid}-phone`)} class="ui-label">Phone Number</label><input${ssrRenderAttr("id", `${uid}-phone`)} type="text" placeholder="Phone Number" class="ui-input"${ssrRenderAttr("value", props.modelValue.phone)} disabled></div><div><label${ssrRenderAttr("for", `${uid}-password`)} class="ui-label">Password</label><input${ssrRenderAttr("id", `${uid}-password`)}${ssrRenderAttr("value", unref(password))} type="password" placeholder="Password" class="${ssrRenderClass([unref(error) ? "border-red-500 focus:border-red-500 focus:ring-red-100" : "", "ui-input"])}"${ssrRenderAttr("aria-invalid", unref(error) ? "true" : "false")}${includeBooleanAttr(unref(isLoading)) ? " disabled" : ""}>`);
			if (unref(error)) _push(`<p class="mt-1.5 text-sm font-medium text-red-600" role="alert">${ssrInterpolate(unref(error))}</p>`);
			else _push(`<!---->`);
			_push(`<button type="button" class="mt-2 rounded text-xs font-bold text-brand-700 transition-colors hover:text-brand-600 focus-visible:outline-hidden focus-visible:ring-4 focus-visible:ring-brand-100"${includeBooleanAttr(unref(isLoading)) ? " disabled" : ""}> Forgot Password? </button></div><div class="flex flex-col items-center justify-center gap-3"><button type="submit" class="ui-btn-primary w-full py-3"${includeBooleanAttr(unref(isLoading)) ? " disabled" : ""}>`);
			if (unref(isLoading)) _push(`<span>Logging in...</span>`);
			else _push(`<span>Login</span>`);
			_push(`</button><button type="button" class="rounded px-2 py-1 text-sm font-semibold text-ink-600 transition-colors hover:text-ink-900 focus-visible:outline-hidden focus-visible:ring-4 focus-visible:ring-brand-100"${includeBooleanAttr(unref(isLoading)) ? " disabled" : ""}><i class="far fa-arrow-left mr-1" aria-hidden="true"></i> Back </button></div></form>`);
		};
	}
});
// app/components/auth/Step2.vue
var _sfc_setup$2 = Step2_vue_vue_type_script_setup_true_lang_default.setup;
Step2_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/auth/Step2.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var Step2_default = Object.assign(Step2_vue_vue_type_script_setup_true_lang_default, { __name: "AuthStep2" });
// app/components/auth/Step3.vue
var _sfc_main$1 = {
	__name: "AuthStep3",
	__ssrInlineRender: true,
	props: ["modelValue", "target"],
	emits: ["update:modelValue", "close"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		useAuthStore();
		useRouter();
		const uid = `auth-reg-${useId()}`;
		const isLoading = ref(false);
		const name = ref("");
		const password = ref("");
		const nameError = ref("");
		const passwordError = ref("");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-5" }, _attrs))}><div class="text-center"><span class="mx-auto mb-3 flex size-12 items-center justify-center rounded-full bg-brand-50 text-brand-600"><i class="far fa-user-plus" aria-hidden="true"></i></span><h3 class="text-2xl font-extrabold text-ink-900">Register</h3><p class="mt-2 text-sm text-ink-600"> Create a new user account for BSPMR account </p></div><div><label${ssrRenderAttr("for", `${uid}-name`)} class="ui-label">Name</label><input${ssrRenderAttr("id", `${uid}-name`)}${ssrRenderAttr("value", unref(name))} type="text" placeholder="Type Your Name here" class="${ssrRenderClass([unref(nameError) ? "border-red-500 focus:border-red-500 focus:ring-red-100" : "", "ui-input"])}"${ssrRenderAttr("aria-invalid", unref(nameError) ? "true" : "false")}${includeBooleanAttr(unref(isLoading)) ? " disabled" : ""}>`);
			if (unref(nameError)) _push(`<p class="mt-1.5 text-sm font-medium text-red-600" role="alert">${ssrInterpolate(unref(nameError))}</p>`);
			else _push(`<!---->`);
			_push(`</div><div><label${ssrRenderAttr("for", `${uid}-phone`)} class="ui-label">Phone Number</label><input${ssrRenderAttr("id", `${uid}-phone`)}${ssrRenderAttr("value", props.modelValue.phone)} type="text" placeholder="Phone Number" class="ui-input" disabled></div><div><label${ssrRenderAttr("for", `${uid}-password`)} class="ui-label">Password</label><input${ssrRenderAttr("id", `${uid}-password`)}${ssrRenderAttr("value", unref(password))} type="password" placeholder="Set a password for your BSPMR account" class="${ssrRenderClass([unref(passwordError) ? "border-red-500 focus:border-red-500 focus:ring-red-100" : "", "ui-input"])}"${ssrRenderAttr("aria-invalid", unref(passwordError) ? "true" : "false")}${includeBooleanAttr(unref(isLoading)) ? " disabled" : ""}>`);
			if (unref(passwordError)) _push(`<p class="mt-1.5 text-sm font-medium text-red-600" role="alert">${ssrInterpolate(unref(passwordError))}</p>`);
			else _push(`<!---->`);
			_push(`</div><div class="flex flex-col items-center justify-center gap-3"><button type="button" class="ui-btn-primary w-full py-3"${includeBooleanAttr(unref(isLoading)) ? " disabled" : ""}>`);
			if (unref(isLoading)) _push(`<span>Registering...</span>`);
			else _push(`<span>Register</span>`);
			_push(`</button><button type="button" class="rounded px-2 py-1 text-sm font-semibold text-ink-600 transition-colors hover:text-ink-900 focus-visible:outline-hidden focus-visible:ring-4 focus-visible:ring-brand-100"${includeBooleanAttr(unref(isLoading)) ? " disabled" : ""}><i class="far fa-arrow-left mr-1" aria-hidden="true"></i> Back </button></div></div>`);
		};
	}
};
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/auth/Step3.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
// app/components/auth/Step4.vue
var _sfc_main = {
	__name: "AuthStep4",
	__ssrInlineRender: true,
	props: ["modelValue", "target"],
	emits: ["update:modelValue", "close"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		useAuthStore();
		const uid = `auth-reset-${useId()}`;
		const isLoading = ref(false);
		const otp = ref("");
		const newPassword = ref("");
		const newPasswordConfirm = ref("");
		const otpError = ref("");
		const newPasswordError = ref("");
		const successMessage = ref("");
		const countdown = ref(0);
		const formatTime = (seconds) => {
			const mins = Math.floor(seconds / 60);
			const secs = seconds % 60;
			return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-5" }, _attrs))}><div class="text-center"><span class="mx-auto mb-3 flex size-12 items-center justify-center rounded-full bg-brand-50 text-brand-600"><i class="far fa-key" aria-hidden="true"></i></span><h3 class="text-2xl font-extrabold text-ink-900">Reset Password</h3></div><div><label${ssrRenderAttr("for", `${uid}-phone`)} class="ui-label">Phone Number</label><div class="flex items-center gap-3"><input${ssrRenderAttr("id", `${uid}-phone`)}${ssrRenderAttr("value", props.modelValue.phone)} type="text" placeholder="Phone Number" class="ui-input min-w-0 flex-1" disabled><button type="button" class="ui-btn-outline shrink-0 whitespace-nowrap"${includeBooleanAttr(unref(isLoading) || unref(countdown) > 0) ? " disabled" : ""}>`);
			if (unref(countdown) > 0) _push(`<span> আবার পাঠান (${ssrInterpolate(formatTime(unref(countdown)))}) </span>`);
			else _push(`<span>Send OTP</span>`);
			_push(`</button></div><p class="mt-2 text-xs leading-relaxed text-ink-600"> আপনার ফোন নাম্বারটি সঠিক হলে <strong class="font-bold text-brand-700">Send OTP</strong> বাটনে ক্লিক করুন। </p>`);
			if (unref(successMessage)) _push(`<p class="mt-3 rounded-xl border border-green-200 bg-green-50 px-3 py-2 text-sm font-medium text-green-700" role="status">${ssrInterpolate(unref(successMessage))}</p>`);
			else _push(`<!---->`);
			_push(`</div><div><label${ssrRenderAttr("for", `${uid}-otp`)} class="ui-label">OTP</label><input${ssrRenderAttr("id", `${uid}-otp`)}${ssrRenderAttr("value", unref(otp))} type="text" placeholder="Enter OTP" class="${ssrRenderClass([unref(otpError) ? "border-red-500 focus:border-red-500 focus:ring-red-100" : "", "ui-input"])}"${ssrRenderAttr("aria-invalid", unref(otpError) ? "true" : "false")}${includeBooleanAttr(unref(isLoading)) ? " disabled" : ""}>`);
			if (unref(otpError)) _push(`<p class="mt-1.5 text-sm font-medium text-red-600" role="alert">${ssrInterpolate(unref(otpError))}</p>`);
			else _push(`<!---->`);
			_push(`</div><div><label${ssrRenderAttr("for", `${uid}-new`)} class="ui-label">New Password</label><input${ssrRenderAttr("id", `${uid}-new`)}${ssrRenderAttr("value", unref(newPassword))} type="password" placeholder="New Password " class="ui-input"${includeBooleanAttr(unref(isLoading)) ? " disabled" : ""}></div><div><label${ssrRenderAttr("for", `${uid}-confirm`)} class="ui-label">Confirm Password</label><input${ssrRenderAttr("id", `${uid}-confirm`)}${ssrRenderAttr("value", unref(newPasswordConfirm))} type="password" placeholder="Confirm Password" class="${ssrRenderClass([unref(newPasswordError) ? "border-red-500 focus:border-red-500 focus:ring-red-100" : "", "ui-input"])}"${ssrRenderAttr("aria-invalid", unref(newPasswordError) ? "true" : "false")}${includeBooleanAttr(unref(isLoading)) ? " disabled" : ""}>`);
			if (unref(newPasswordError)) _push(`<p class="mt-1.5 text-sm font-medium text-red-600" role="alert">${ssrInterpolate(unref(newPasswordError))}</p>`);
			else _push(`<!---->`);
			_push(`</div><div class="flex flex-col items-center justify-center gap-3"><button type="button" class="ui-btn-primary w-full py-3"${includeBooleanAttr(unref(isLoading)) ? " disabled" : ""}>`);
			if (unref(isLoading)) _push(`<span>Resetting...</span>`);
			else _push(`<span>Reset Password</span>`);
			_push(`</button><button type="button" class="rounded px-2 py-1 text-sm font-semibold text-ink-600 transition-colors hover:text-ink-900 focus-visible:outline-hidden focus-visible:ring-4 focus-visible:ring-brand-100"${includeBooleanAttr(unref(isLoading)) ? " disabled" : ""}><i class="far fa-arrow-left mr-1" aria-hidden="true"></i> Back to Login </button></div></div>`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/auth/Step4.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { Step1_default as S, _sfc_main$1 as _, Step2_default as a, _sfc_main as b };
//# sourceMappingURL=Step4-CpN-P89z.mjs.map
