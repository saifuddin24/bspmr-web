import { u as useNuxtApp } from '../virtual/entry.mjs';
import { u as useAcademicActivitiesStore } from './academic-activities-DlwDL4iK.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { _ as _sfc_main } from './TextEditor-ZIA6xwm1.mjs';
import { I as ImageDrop_default, V as VideoLinks_default } from './VideoLinks-D_zXabXn.mjs';
import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, Z as ssrRenderAttr, g as ssrRenderComponent, u as unref, _ as ssrInterpolate, X as useSSRContext } from '../_/vue.mjs';

// app/components/my-academic/Form.vue?vue&type=script&setup=true&lang.ts
var Form_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Form",
	__ssrInlineRender: true,
	props: {
		formData: {},
		isEdit: { type: Boolean },
		onSubmit: { type: Function }
	},
	setup(__props) {
		const { $swal } = useNuxtApp();
		const academicActivitiesStore = useAcademicActivitiesStore();
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<form${ssrRenderAttrs(mergeProps({ class: "ui-card space-y-6 p-5 md:p-8" }, _attrs))}><div><label for="activity-title" class="ui-label">Title</label><input id="activity-title"${ssrRenderAttr("value", __props.formData.title)} class="ui-input" type="text"></div><div><span class="ui-label">Body</span>`);
			_push(ssrRenderComponent(_sfc_main, {
				modelValue: __props.formData.body,
				"onUpdate:modelValue": ($event) => __props.formData.body = $event
			}, null, _parent));
			_push(`</div><div><label for="category" class="ui-label">Category</label><input id="category"${ssrRenderAttr("value", __props.formData.category)} list="categories" class="ui-input" type="text" placeholder="Category" required>`);
			if (unref(academicActivitiesStore).activityCategories?.length > 0) {
				_push(`<datalist id="categories"><!--[-->`);
				ssrRenderList(unref(academicActivitiesStore).activityCategories, (category) => {
					_push(`<option${ssrRenderAttr("value", category)}></option>`);
				});
				_push(`<!--]--></datalist>`);
			} else _push(`<!---->`);
			_push(`</div>`);
			_push(ssrRenderComponent(ImageDrop_default, { "form-data": __props.formData }, null, _parent));
			_push(ssrRenderComponent(VideoLinks_default, { "form-data": __props.formData }, null, _parent));
			_push(`<div class="flex justify-end border-t border-ink-100 pt-5"><button type="submit" class="ui-btn-primary">${ssrInterpolate(__props.isEdit ? "Update Academic Activity" : "Create Academic Activity")}</button></div></form>`);
		};
	}
});
// app/components/my-academic/Form.vue
var _sfc_setup = Form_vue_vue_type_script_setup_true_lang_default.setup;
Form_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/my-academic/Form.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var Form_default = Object.assign(Form_vue_vue_type_script_setup_true_lang_default, { __name: "MyAcademicForm" });

export { Form_default as F };
//# sourceMappingURL=Form-DUPFjcS9.mjs.map
