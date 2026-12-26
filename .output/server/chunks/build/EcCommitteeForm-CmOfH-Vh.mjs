import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, Z as ssrRenderAttr, _ as ssrInterpolate, a7 as ssrRenderClass, u as unref, $ as includeBooleanAttr, a0 as ssrLooseContain, a1 as ssrLooseEqual, D as ref, X as useSSRContext } from '../_/vue.mjs';

// app/components/admin-setting/EcCommitteeForm.vue?vue&type=script&setup=true&lang.ts
var EcCommitteeForm_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "EcCommitteeForm",
	__ssrInlineRender: true,
	props: {
		formData: {},
		isEdit: { type: Boolean },
		members: {},
		errors: {},
		onSubmit: { type: Function }
	},
	setup(__props) {
		const dragIndex = ref(null);
		const overIndex = ref(null);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<form${ssrRenderAttrs(mergeProps({ class: "ui-card space-y-6 p-5 md:p-8" }, _attrs))}><div><label for="ec-post" class="ui-label">Post</label><input id="ec-post"${ssrRenderAttr("value", __props.formData.post)} class="ui-input" type="text">`);
			if (__props.errors?.post) {
				_push(`<ul class="mt-1.5 list-disc space-y-0.5 pl-5 text-sm font-medium text-red-600"><!--[-->`);
				ssrRenderList(__props.errors.post, (err, i) => {
					_push(`<li>${ssrInterpolate(err)}</li>`);
				});
				_push(`<!--]--></ul>`);
			} else _push(`<!---->`);
			_push(`</div><div><div class="mb-1.5 flex items-center justify-between gap-3"><span class="text-sm font-semibold text-ink-900">Members</span><button type="button" class="inline-flex items-center gap-1.5 rounded-full border border-ink-200 px-3 py-1.5 text-xs font-bold text-ink-900 transition-colors hover:border-brand-500 hover:text-brand-700"><i class="far fa-plus"></i> Add member </button></div><div class="space-y-2"><!--[-->`);
			ssrRenderList(__props.formData.member_infos, (element, index) => {
				_push(`<div data-drag-row class="${ssrRenderClass([
					"flex flex-wrap items-center gap-2 rounded-xl border p-2 transition-colors sm:flex-nowrap",
					unref(overIndex) === index && unref(dragIndex) !== index ? "border-brand-500 bg-brand-50" : "border-ink-100 bg-white",
					unref(dragIndex) === index ? "opacity-50" : ""
				])}"><span draggable="true" role="img" aria-label="Drag to reorder" class="flex size-9 shrink-0 cursor-grab items-center justify-center rounded-lg text-ink-400 hover:bg-ink-50 hover:text-ink-700 active:cursor-grabbing"><i class="far fa-grip-vertical"></i></span><input${ssrRenderAttr("value", element.prefix)} class="ui-input min-w-0 flex-1 sm:w-44 sm:flex-none" type="text" placeholder="Prefix" aria-label="Prefix"><select class="ui-input min-w-0 flex-[2_1_12rem]" aria-label="Member"><option value=""${includeBooleanAttr(Array.isArray(element.id) ? ssrLooseContain(element.id, "") : ssrLooseEqual(element.id, "")) ? " selected" : ""}>Select Member</option><!--[-->`);
				ssrRenderList(__props.members, (member) => {
					_push(`<option${ssrRenderAttr("value", member.id)}${includeBooleanAttr(Array.isArray(element.id) ? ssrLooseContain(element.id, member.id) : ssrLooseEqual(element.id, member.id)) ? " selected" : ""}>${ssrInterpolate(member.name)}</option>`);
				});
				_push(`<!--]--></select><div class="ml-auto flex shrink-0 items-center gap-1"><button type="button"${includeBooleanAttr(index === 0) ? " disabled" : ""} aria-label="Move up" class="flex size-9 items-center justify-center rounded-lg text-ink-600 transition-colors hover:bg-ink-50 hover:text-brand-700 disabled:opacity-30"><i class="far fa-arrow-up"></i></button><button type="button"${includeBooleanAttr(index === __props.formData.member_infos.length - 1) ? " disabled" : ""} aria-label="Move down" class="flex size-9 items-center justify-center rounded-lg text-ink-600 transition-colors hover:bg-ink-50 hover:text-brand-700 disabled:opacity-30"><i class="far fa-arrow-down"></i></button><button type="button" aria-label="Remove member" class="flex size-9 items-center justify-center rounded-lg text-red-600 transition-colors hover:bg-red-50"><i class="far fa-trash"></i></button></div></div>`);
			});
			_push(`<!--]--></div></div><div class="flex justify-end border-t border-ink-100 pt-5"><button type="submit" class="ui-btn-primary">${ssrInterpolate(__props.isEdit ? "Update EC Committee" : "Create EC Committee")}</button></div></form>`);
		};
	}
});
// app/components/admin-setting/EcCommitteeForm.vue
var _sfc_setup = EcCommitteeForm_vue_vue_type_script_setup_true_lang_default.setup;
EcCommitteeForm_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin-setting/EcCommitteeForm.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var EcCommitteeForm_default = Object.assign(EcCommitteeForm_vue_vue_type_script_setup_true_lang_default, { __name: "AdminSettingEcCommitteeForm" });

export { EcCommitteeForm_default as E };
//# sourceMappingURL=EcCommitteeForm-CmOfH-Vh.mjs.map
