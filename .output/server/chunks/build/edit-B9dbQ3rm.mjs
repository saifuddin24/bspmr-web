import { b as useRoute, u as useNuxtApp } from '../virtual/entry.mjs';
import { u as useAcademicActivitiesStore } from './academic-activities-DlwDL4iK.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { F as Form_default } from './Form-DUPFjcS9.mjs';
import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, j as createVNode, u as unref, r as reactive, X as useSSRContext } from '../_/vue.mjs';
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
import './TextEditor-ZIA6xwm1.mjs';
import './VideoLinks-D_zXabXn.mjs';

// app/pages/my-activities/academic-activity/[id]/edit.vue?vue&type=script&setup=true&lang.ts
var edit_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "edit",
	__ssrInlineRender: true,
	setup(__props) {
		const route = useRoute();
		const academicActivitiesStore = useAcademicActivitiesStore();
		const { $swal, $router } = useNuxtApp();
		const formData = reactive({
			title: "",
			body: "",
			category: "",
			images: [],
			existingImages: [],
			videos: []
		});
		const handleSubmit = async () => {
			try {
				const formDataToSend = new FormData();
				formDataToSend.append("title", formData.title);
				formDataToSend.append("body", formData.body);
				formDataToSend.append("category", formData.category);
				if (Array.isArray(formData.videos)) formData.videos.forEach((v) => {
					formDataToSend.append("videos[]", v);
				});
				if (Array.isArray(formData.images)) formData.images.forEach((img) => {
					if (img instanceof File) formDataToSend.append("images[]", img);
				});
				if (Array.isArray(formData.existingImages)) formData.existingImages.forEach((url) => {
					formDataToSend.append("existing_images[]", url);
				});
				await academicActivitiesStore.updateAcademicActivitiesByMember(Number(route.params.id), formDataToSend);
				$swal.fire("Success", "Academic Activities updated successfully", "success");
				$router.push("/my-activities/academic-activity");
			} catch (err) {
				$swal.fire("Error", "Failed to update news", "error");
			}
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Edit Academic Activity",
				crumbs: [
					{
						label: "Dashboard",
						to: "/dashboard"
					},
					{
						label: "My Activities",
						to: "/my-activities"
					},
					{
						label: "Academic Activity",
						to: "/my-activities/academic-activity"
					},
					{ label: "Edit" }
				]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(BackButton_default, null, null, _parent, _scopeId));
					else return [createVNode(BackButton_default)];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Form_default, {
				"form-data": unref(formData),
				"is-edit": true,
				"on-submit": handleSubmit
			}, null, _parent));
			_push(`</div>`);
		};
	}
});
// app/pages/my-activities/academic-activity/[id]/edit.vue
var _sfc_setup = edit_vue_vue_type_script_setup_true_lang_default.setup;
edit_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/my-activities/academic-activity/[id]/edit.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var edit_default = edit_vue_vue_type_script_setup_true_lang_default;

export { edit_default as default };
//# sourceMappingURL=edit-B9dbQ3rm.mjs.map
