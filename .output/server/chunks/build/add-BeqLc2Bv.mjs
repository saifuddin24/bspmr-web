import { u as useNewsStore } from './news-CxskNVE9.mjs';
import { u as useNuxtApp } from '../virtual/entry.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { F as Form_default } from './Form-DOmGmy4E.mjs';
import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, j as createVNode, u as unref, r as reactive, X as useSSRContext } from '../_/vue.mjs';
import 'pinia';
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
import 'unhead/utils';
import 'axios';
import './nuxt-link-ssr-render-D8MenVSh.mjs';
import './render-list-T7RaFHiu.mjs';
import './TextEditor-ZIA6xwm1.mjs';
import './VideoLinks-D_zXabXn.mjs';

// app/pages/my-activities/news/add.vue?vue&type=script&setup=true&lang.ts
var add_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "add",
	__ssrInlineRender: true,
	setup(__props) {
		const newsStore = useNewsStore();
		const { $swal, $router } = useNuxtApp();
		const formData = reactive({
			title: "",
			body: "",
			images: [],
			videos: []
		});
		const handleSubmit = async () => {
			try {
				const formDataToSend = new FormData();
				formDataToSend.append("title", formData.title ?? "");
				formDataToSend.append("body", formData.body ?? "");
				const validVideos = formData.videos?.filter((v) => v.trim() !== "");
				if (Array.isArray(validVideos)) validVideos.forEach((v) => {
					formDataToSend.append("videos[]", v);
				});
				if (Array.isArray(formData.images)) formData.images.forEach((img) => {
					if (img instanceof File) formDataToSend.append("images[]", img);
				});
				await newsStore.createNewsByMember(formDataToSend);
				$swal.fire("Success", "News created successfully", "success");
				$router.push("/my-activities/news");
			} catch (err) {
				console.log({ err });
				$swal.fire("Error", "Failed to create news", "error");
			}
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Add News",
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
						label: "News",
						to: "/my-activities/news"
					},
					{ label: "Add" }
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
				"on-submit": handleSubmit
			}, null, _parent));
			_push(`</div>`);
		};
	}
});
// app/pages/my-activities/news/add.vue
var _sfc_setup = add_vue_vue_type_script_setup_true_lang_default.setup;
add_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/my-activities/news/add.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var add_default = add_vue_vue_type_script_setup_true_lang_default;

export { add_default as default };
//# sourceMappingURL=add-BeqLc2Bv.mjs.map
