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

// app/pages/conference-admin/[id]/abstracts.vue?vue&type=script&setup=true&lang.ts
var abstracts_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "abstracts",
	__ssrInlineRender: true,
	setup(__props) {
		const conference = inject("conference");
		const types = [
			{
				value: "free_paper",
				label: "Free paper"
			},
			{
				value: "poster",
				label: "Poster"
			},
			{
				value: "plenary",
				label: "Plenary"
			}
		];
		const fields = [
			{
				key: "type",
				label: "Type",
				type: "select",
				options: types,
				required: true
			},
			{
				key: "code",
				label: "Number",
				hint: "e.g. 7 (shown as Paper 7 / Poster 7 / Plenary 7)"
			},
			{
				key: "title",
				label: "Title",
				required: true,
				wide: true
			},
			{
				key: "authors",
				label: "Author(s)",
				required: true,
				wide: true,
				hint: "Separate names with commas. The presenting author should be first."
			},
			{
				key: "photo",
				label: "Presenting author photo (avatar)",
				type: "image",
				folder: "speakers"
			},
			{
				key: "affiliation",
				label: "Designation, department & institution",
				type: "textarea"
			},
			{
				key: "session",
				label: "Session",
				hint: "e.g. Free Paper Session II · Hall A"
			},
			{
				key: "schedule",
				label: "Time",
				hint: "e.g. 15:00 – 15:10"
			},
			{
				key: "body",
				label: "Abstract text (optional)",
				type: "textarea"
			}
		];
		const summary = (a) => ({
			title: `${a.code ? a.code + ". " : ""}${a.title}`,
			subtitle: a.authors,
			image: a.photo,
			avatarName: a.authors
		});
		const groupBy = (a) => types.find((t) => t.value === a.type)?.label || a.type;
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(Head_default, { title: "Abstracts" }, null, _parent));
			_push(`<div class="ui-card p-5 md:p-8">`);
			_push(ssrRenderComponent(ItemManager_default, {
				"conference-id": unref(conference).id,
				type: "abstracts",
				title: "Abstracts (free papers, posters & plenary)",
				fields,
				summary,
				"group-by": groupBy,
				"group-order": types.map((t) => t.label),
				defaults: { type: "free_paper" }
			}, null, _parent));
			_push(`</div></div>`);
		};
	}
});
// app/pages/conference-admin/[id]/abstracts.vue
var _sfc_setup = abstracts_vue_vue_type_script_setup_true_lang_default.setup;
abstracts_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/conference-admin/[id]/abstracts.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var abstracts_default = abstracts_vue_vue_type_script_setup_true_lang_default;

export { abstracts_default as default };
//# sourceMappingURL=abstracts-1vChGUjF.mjs.map
