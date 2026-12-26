import { b as useRoute, u as useNuxtApp } from '../virtual/entry.mjs';
import { u as useEcCommitteeStore } from './ec-committee-B0XTxBqr.mjs';
import { u as useMemberStore } from './member-C2pGtxNk.mjs';
import { c as composables_exports } from './composables-DlwI-nmj.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { E as EcCommitteeForm_default } from './EcCommitteeForm-CmOfH-Vh.mjs';
import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, j as createVNode, u as unref, D as ref, r as reactive, X as useSSRContext } from '../_/vue.mjs';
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

// app/pages/settings/ec-committees/[id]/edit.vue?vue&type=script&setup=true&lang.ts
var edit_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "edit",
	__ssrInlineRender: true,
	setup(__props) {
		const route = useRoute();
		const ecCommitteeStore = useEcCommitteeStore();
		const memberStore = useMemberStore();
		const { $swal, $router } = useNuxtApp();
		const { members } = (0, composables_exports.storeToRefs)(memberStore);
		const validationErrors = ref({});
		const formData = reactive({
			post: "",
			member_infos: [{
				id: "",
				prefix: "",
				priority: 0
			}],
			priority: 0
		});
		const handleSubmit = async () => {
			try {
				validationErrors.value = {};
				const payload = {
					post: formData.post,
					priority: formData.priority,
					member_infos: formData.member_infos.filter((m) => m.id)
				};
				await ecCommitteeStore.updateCommittee(Number(route.params.id), payload);
				$swal.fire("Success", "EC Committee updated successfully", "success");
				$router.push("/settings/ec-committees");
			} catch (err) {
				if (err.response?.status === 422) validationErrors.value = err.response.data.errors || {};
				else $swal.fire("Error", "Failed to update EC Committee", "error");
			}
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Edit EC Committee",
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
						label: "EC Committee",
						to: "/settings/ec-committees"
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
			_push(ssrRenderComponent(EcCommitteeForm_default, {
				"form-data": unref(formData),
				"on-submit": handleSubmit,
				members: unref(members),
				errors: unref(validationErrors),
				"is-edit": true
			}, null, _parent));
			_push(`</div>`);
		};
	}
});
// app/pages/settings/ec-committees/[id]/edit.vue
var _sfc_setup = edit_vue_vue_type_script_setup_true_lang_default.setup;
edit_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/settings/ec-committees/[id]/edit.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var edit_default = edit_vue_vue_type_script_setup_true_lang_default;

export { edit_default as default };
//# sourceMappingURL=edit-IIFZiQqu.mjs.map
