import { a as useRouter } from '../virtual/entry.mjs';
import { u as useMemberStore } from './member-C2pGtxNk.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, _ as ssrInterpolate, Z as ssrRenderAttr, u as unref, g as ssrRenderComponent, $ as includeBooleanAttr, D as ref, X as useSSRContext } from '../_/vue.mjs';

// app/components/member/Attachment.vue?vue&type=script&setup=true&lang.ts
var Attachment_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Attachment",
	__ssrInlineRender: true,
	props: {
		member: {},
		redirectPath: {}
	},
	setup(__props) {
		useRouter();
		useMemberStore();
		const loading = ref(false);
		const formError = ref(null);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-6" }, _attrs))}><div class="ui-card p-5 md:p-8"><h3 class="mb-4 text-lg font-extrabold text-ink-900">Member Information</h3><dl class="grid grid-cols-1 gap-x-6 gap-y-3 text-sm md:grid-cols-2"><div><dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Name</dt><dd class="font-semibold text-ink-900">${ssrInterpolate(__props.member.user?.name || "N/A")}</dd></div><div><dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Phone</dt><dd class="font-semibold text-ink-900">${ssrInterpolate(__props.member.user?.phone || "N/A")}</dd></div><div><dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Member Type</dt><dd class="font-semibold text-ink-900">${ssrInterpolate(__props.member.member_type)}</dd></div><div><dt class="text-xs font-bold uppercase tracking-wide text-ink-600">BMDC Reg No</dt><dd class="font-semibold text-ink-900">${ssrInterpolate(__props.member.bmdc_reg_no || "N/A")}</dd></div></dl>`);
			if (__props.member.attachments?.bmdc_certificate || __props.member.attachments?.fcps_or_md_certificate || __props.member.attachments?.fcps_or_md_letter) {
				_push(`<div class="mt-5 space-y-3 rounded-2xl border border-green-200 bg-green-50 p-4 md:p-5"><p class="flex items-center justify-center gap-2 text-center font-bold text-green-700"><i class="far fa-check-circle"></i> Documents already uploaded </p>`);
				if (__props.member.attachments?.bmdc_certificate) _push(`<div><p class="text-sm text-ink-600">BMDC Certificate:</p><a${ssrRenderAttr("href", __props.member.attachments.bmdc_certificate)} target="_blank" class="text-sm font-bold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800"> View BMDC </a></div>`);
				else _push(`<!---->`);
				if (__props.member.member_type === "Life Member" && __props.member.attachments?.fcps_or_md_certificate) _push(`<div><p class="text-sm text-ink-600">FCPS/MD Certificate:</p><a${ssrRenderAttr("href", __props.member.attachments.fcps_or_md_certificate)} target="_blank" class="text-sm font-bold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800"> View FCPS/MD </a></div>`);
				else if (__props.member.member_type === "General Member" && __props.member.attachments?.fcps_or_md_letter) _push(`<div><p class="text-sm text-ink-600">FCPS Part 1 Letter / MD Joining Letter:</p><a${ssrRenderAttr("href", __props.member.attachments.fcps_or_md_letter)} target="_blank" class="text-sm font-bold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800"> View Letter </a></div>`);
				else _push(`<!---->`);
				_push(`</div>`);
			} else _push(`<!---->`);
			_push(`</div>`);
			if (unref(loading)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else {
				_push(`<form class="ui-card space-y-5 p-5 md:p-8"><h4 class="text-lg font-extrabold text-ink-900">Upload the required documents</h4>`);
				if (unref(formError)) _push(`<div class="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">${ssrInterpolate(unref(formError))}</div>`);
				else _push(`<!---->`);
				_push(`<div><label class="ui-label"> BMDC Certificate<span class="text-brand-600">*</span></label><input type="file" accept=".jpg,.jpeg,.png,.webp,.pdf" class="ui-input">`);
				if (__props.member.attachments?.bmdc_certificate) _push(`<div class="mt-1.5 text-sm"><p class="text-ink-600">Already uploaded:</p><a${ssrRenderAttr("href", __props.member.attachments.bmdc_certificate)} target="_blank" class="font-bold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800"> View Existing </a></div>`);
				else _push(`<!---->`);
				_push(`</div><div><label class="ui-label">${ssrInterpolate(__props.member.member_type === "Life Member" ? "FCPS/MD Certificate" : "FCPS Part 1 Congratulations Letter / MD Joining Letter")}<span class="text-brand-600">*</span></label><input type="file" accept=".jpg,.jpeg,.png,.webp,.pdf" class="ui-input">`);
				if (__props.member.member_type === "Life Member" && __props.member.attachments?.fcps_or_md_certificate) _push(`<div class="mt-1.5 text-sm"><p class="text-ink-600">Already uploaded:</p><a${ssrRenderAttr("href", __props.member.attachments.fcps_or_md_certificate)} target="_blank" class="font-bold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800"> View Existing </a></div>`);
				else if (__props.member.member_type === "General Member" && __props.member.attachments?.fcps_or_md_letter) _push(`<div class="mt-1.5 text-sm"><p class="text-ink-600">Already uploaded:</p><a${ssrRenderAttr("href", __props.member.attachments.fcps_or_md_letter)} target="_blank" class="font-bold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800"> View Existing </a></div>`);
				else _push(`<!---->`);
				_push(`</div><div class="flex justify-center"><button type="submit" class="ui-btn-primary px-8"${includeBooleanAttr(unref(loading)) ? " disabled" : ""}>${ssrInterpolate(unref(loading) ? "Uploading..." : "Submit Attachments")}</button></div></form>`);
			}
			_push(`</div>`);
		};
	}
});
// app/components/member/Attachment.vue
var _sfc_setup = Attachment_vue_vue_type_script_setup_true_lang_default.setup;
Attachment_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/member/Attachment.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var Attachment_default = Object.assign(Attachment_vue_vue_type_script_setup_true_lang_default, { __name: "MemberAttachment" });

export { Attachment_default as A };
//# sourceMappingURL=Attachment-Dbu1ioJj.mjs.map
