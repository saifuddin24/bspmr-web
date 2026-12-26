import { b as useRoute, u as useNuxtApp } from '../virtual/entry.mjs';
import { u as usePublicationStore } from './publication-Bw5iqHYh.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { P as PublicationForm_default } from './PublicationForm-m1FqQPmh.mjs';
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

// app/pages/settings/publications/[id]/edit.vue?vue&type=script&setup=true&lang.ts
var edit_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "edit",
	__ssrInlineRender: true,
	setup(__props) {
		const route = useRoute();
		const publicationStore = usePublicationStore();
		const { $swal, $router } = useNuxtApp();
		const formData = reactive({
			title: "",
			description: "",
			price: 0,
			thumbnail: null,
			thumbnailUrl: null,
			contents: [],
			existingContents: [],
			status: ""
		});
		const handleSubmit = async () => {
			try {
				const formDataToSend = new FormData();
				formDataToSend.append("title", formData.title);
				formDataToSend.append("description", formData.description);
				formDataToSend.append("price", `${formData.price ?? "0"}`);
				formDataToSend.append("status", formData.status);
				if (formData.thumbnail instanceof File) formDataToSend.append("thumbnail", formData.thumbnail);
				if (Array.isArray(formData.existingContents)) formData.existingContents.forEach((url) => {
					formDataToSend.append("existing_files[]", url);
				});
				if (Array.isArray(formData.contents)) formData.contents.forEach((file) => {
					if (file instanceof File) formDataToSend.append("contents[]", file);
				});
				await publicationStore.updatePublication(Number(route.params.id), formDataToSend);
				$swal.fire("Success", "Publication updated successfully", "success");
				$router.push("/settings/publications");
			} catch (err) {
				$swal.fire("Error", "Failed to update publication", "error");
			}
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Edit Publication",
				crumbs: [
					{
						label: "Admin",
						to: "/admin"
					},
					{
						label: "Settings",
						to: "/settings"
					},
					{
						label: "Publications",
						to: "/settings/publications"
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
			_push(ssrRenderComponent(PublicationForm_default, {
				"form-data": unref(formData),
				"is-edit": true,
				"on-submit": handleSubmit
			}, null, _parent));
			_push(`</div>`);
		};
	}
});
// app/pages/settings/publications/[id]/edit.vue
var _sfc_setup = edit_vue_vue_type_script_setup_true_lang_default.setup;
edit_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/settings/publications/[id]/edit.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var edit_default = edit_vue_vue_type_script_setup_true_lang_default;

export { edit_default as default };
//# sourceMappingURL=edit-BcQn942v.mjs.map
