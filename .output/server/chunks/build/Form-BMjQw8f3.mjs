import { u as useEcCommitteeStore } from './ec-committee-B0XTxBqr.mjs';
import { c as useAuthStore } from '../virtual/entry.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { _ as _sfc_main } from './TextEditor-ZIA6xwm1.mjs';
import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, $ as includeBooleanAttr, a0 as ssrLooseContain, a1 as ssrLooseEqual, Z as ssrRenderAttr, _ as ssrInterpolate, u as unref, g as ssrRenderComponent, D as ref, X as useSSRContext } from '../_/vue.mjs';

// app/components/application/Form.vue?vue&type=script&setup=true&lang.ts
var Form_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Form",
	__ssrInlineRender: true,
	props: {
		formData: {},
		isEdit: { type: Boolean },
		onSubmit: { type: Function }
	},
	setup(__props) {
		useEcCommitteeStore();
		const authStore = useAuthStore();
		const loading = ref(false);
		const error = ref(null);
		const committeeList = ref([]);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "ui-card space-y-6 p-5 md:p-8" }, _attrs))}><div><label for="app-to" class="ui-label">To</label><select id="app-to" class="ui-input"><option value=""${includeBooleanAttr(Array.isArray(__props.formData.ec_committee_id) ? ssrLooseContain(__props.formData.ec_committee_id, "") : ssrLooseEqual(__props.formData.ec_committee_id, "")) ? " selected" : ""}>-- Select To --</option><!--[-->`);
			ssrRenderList(unref(committeeList), (committee) => {
				_push(`<option${ssrRenderAttr("value", committee.id)}${includeBooleanAttr(Array.isArray(__props.formData.ec_committee_id) ? ssrLooseContain(__props.formData.ec_committee_id, committee.id) : ssrLooseEqual(__props.formData.ec_committee_id, committee.id)) ? " selected" : ""}>${ssrInterpolate(committee.post)}</option>`);
			});
			_push(`<!--]--></select>`);
			if (unref(loading)) _push(`<p class="mt-1 text-sm text-ink-500">Loading committees...</p>`);
			else _push(`<!---->`);
			if (unref(error)) _push(`<p class="mt-1 text-sm text-red-600">${ssrInterpolate(unref(error))}</p>`);
			else _push(`<!---->`);
			_push(`</div><div><label for="app-subject" class="ui-label">Subject</label><input id="app-subject"${ssrRenderAttr("value", __props.formData.subject)} class="ui-input" type="text"></div><div><div class="mb-1.5 flex items-center justify-between gap-3"><span class="text-sm font-semibold text-ink-900">CC</span><button type="button" class="inline-flex items-center gap-1.5 rounded-full border border-ink-200 px-3 py-1.5 text-xs font-bold text-ink-900 transition-colors hover:border-brand-500 hover:text-brand-700"><i class="far fa-plus"></i> Add CC </button></div><div class="space-y-2"><!--[-->`);
			ssrRenderList(__props.formData.cc, (email, index) => {
				_push(`<div class="flex items-center gap-2"><input${ssrRenderAttr("value", __props.formData.cc[index])} class="ui-input min-w-0 flex-1" type="email" placeholder="Email address"><button type="button" aria-label="Remove CC" class="flex size-11 shrink-0 items-center justify-center rounded-xl border border-ink-200 text-brand-600 transition-colors hover:border-brand-500 hover:bg-brand-50"><i class="far fa-trash"></i></button></div>`);
			});
			_push(`<!--]--></div></div><div><span class="ui-label">Description</span>`);
			_push(ssrRenderComponent(_sfc_main, {
				modelValue: __props.formData.description,
				"onUpdate:modelValue": ($event) => __props.formData.description = $event
			}, null, _parent));
			_push(`</div><div class="rounded-2xl bg-ink-50 p-5 text-left"><p class="mb-5 text-sm text-ink-600">Yours,</p><p class="font-bold text-ink-900">${ssrInterpolate(unref(authStore)?.user?.name)}</p><p class="text-sm text-ink-600">${ssrInterpolate(unref(authStore)?.user?.designation)}</p><p class="text-sm text-ink-600">${ssrInterpolate(unref(authStore)?.user?.institute?.name)}</p></div><div class="flex justify-end border-t border-ink-100 pt-5"><button type="button" class="ui-btn-primary">${ssrInterpolate(__props.isEdit ? "Update Application" : "Create Application")}</button></div></div>`);
		};
	}
});
// app/components/application/Form.vue
var _sfc_setup = Form_vue_vue_type_script_setup_true_lang_default.setup;
Form_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/application/Form.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var Form_default = Object.assign(Form_vue_vue_type_script_setup_true_lang_default, { __name: "ApplicationForm" });

export { Form_default as F };
//# sourceMappingURL=Form-BMjQw8f3.mjs.map
