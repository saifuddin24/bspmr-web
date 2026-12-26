import { H as Head_default } from './Head-BFc3ch5a.mjs';
import { I as ItemManager_default } from './ItemManager-CTGA4MVK.mjs';
import { v as defineComponent, n as inject, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, u as unref, X as useSSRContext } from '../_/vue.mjs';
import './UiPanelHead-DC94gYEF.mjs';
import './nuxt-link-ssr-render-D8MenVSh.mjs';
import './render-list-T7RaFHiu.mjs';
import '../virtual/entry.mjs';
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
import './useConferenceAdmin-CX2IG5gg.mjs';
import './toast-CyL3Wpg9.mjs';
import './common-Dax6_jlC.mjs';
import './UiEmpty-CuVakKzJ.mjs';
import './OverlyModal-C_SYvKSQ.mjs';
import './Field-B5UEEx2S.mjs';
import './LaravelErrors-DQXplzNm.mjs';
import './ImageUpload-Dx9DGjDp.mjs';

// app/pages/conference-admin/[id]/committee.vue?vue&type=script&setup=true&lang.ts
var committee_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "committee",
	__ssrInlineRender: true,
	setup(__props) {
		const conference = inject("conference");
		const fields = [
			{
				key: "section",
				label: "Tab on the About page",
				type: "select",
				options: [{
					value: "executive",
					label: "Executive Committee (BSPMR)"
				}, {
					value: "conference",
					label: "Conference Committees"
				}],
				required: true
			},
			{
				key: "committee",
				label: "Committee name",
				required: true,
				hint: "e.g. Executive Committee, Scientific Committee, Finance Committee"
			},
			{
				key: "name",
				label: "Name",
				required: true
			},
			{
				key: "role",
				label: "Role",
				hint: "e.g. Convenor, Member Secretary, Member"
			},
			{
				key: "designation",
				label: "Designation"
			},
			{
				key: "photo",
				label: "Photo",
				type: "image",
				folder: "committee"
			}
		];
		const summary = (m) => ({
			title: m.name,
			subtitle: m.designation,
			image: m.photo
		});
		const groupBy = (m) => `${m.section === "executive" ? "Executive" : "Conference"} · ${m.committee}`;
		const subGroupBy = (m) => m.role || "Member";
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(Head_default, { title: "Committees" }, null, _parent));
			_push(`<div class="ui-card p-5 md:p-8">`);
			_push(ssrRenderComponent(ItemManager_default, {
				"conference-id": unref(conference).id,
				type: "committee",
				title: "Committees",
				fields,
				summary,
				"group-by": groupBy,
				"sub-group-by": subGroupBy,
				defaults: {
					section: "conference",
					committee: "Conference Organizing Committee"
				}
			}, null, _parent));
			_push(`</div></div>`);
		};
	}
});
// app/pages/conference-admin/[id]/committee.vue
var _sfc_setup = committee_vue_vue_type_script_setup_true_lang_default.setup;
committee_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/conference-admin/[id]/committee.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var committee_default = committee_vue_vue_type_script_setup_true_lang_default;

export { committee_default as default };
//# sourceMappingURL=committee-CiezYOM-.mjs.map
