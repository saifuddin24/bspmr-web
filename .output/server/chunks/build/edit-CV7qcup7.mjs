import { b as useRoute, u as useNuxtApp } from '../virtual/entry.mjs';
import { u as useApplicationsStore } from './application-COvMLM6f.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { F as Form_default } from './Form-BMjQw8f3.mjs';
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
import './ec-committee-B0XTxBqr.mjs';
import './TextEditor-ZIA6xwm1.mjs';

// app/pages/my-activities/applications/[id]/edit.vue?vue&type=script&setup=true&lang.ts
var edit_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "edit",
	__ssrInlineRender: true,
	setup(__props) {
		const route = useRoute();
		const applicationsStore = useApplicationsStore();
		const { $swal, $router } = useNuxtApp();
		const formData = reactive({
			ec_committee_id: "",
			cc: "",
			subject: "",
			description: ""
		});
		const handleSubmit = async () => {
			try {
				const formDataToSend = new FormData();
				formDataToSend.append("ec_committee_id", formData.ec_committee_id || "");
				formDataToSend.append("cc", formData.cc || "");
				formDataToSend.append("subject", formData.subject || "");
				formDataToSend.append("description", formData.description || "");
				await applicationsStore.updateApplication(Number(route.params.id), formDataToSend);
				$swal.fire("✅ Success", "Application updated successfully", "success");
				$router.push("/my-activities/applications");
			} catch (err) {
				console.error("Update application error:", err);
				$swal.fire("❌ Error", "Failed to update application", "error");
			}
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Edit Application",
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
						label: "Applications",
						to: "/my-activities/applications"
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
// app/pages/my-activities/applications/[id]/edit.vue
var _sfc_setup = edit_vue_vue_type_script_setup_true_lang_default.setup;
edit_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/my-activities/applications/[id]/edit.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var edit_default = edit_vue_vue_type_script_setup_true_lang_default;

export { edit_default as default };
//# sourceMappingURL=edit-CV7qcup7.mjs.map
