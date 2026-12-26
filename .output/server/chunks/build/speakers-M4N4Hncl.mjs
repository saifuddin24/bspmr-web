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

// app/pages/conference-admin/[id]/speakers.vue?vue&type=script&setup=true&lang.ts
var speakers_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "speakers",
	__ssrInlineRender: true,
	setup(__props) {
		const conference = inject("conference");
		const types = [
			{
				value: "distinguished",
				label: "Distinguished speaker"
			},
			{
				value: "keynote",
				label: "Keynote"
			},
			{
				value: "international",
				label: "International"
			},
			{
				value: "national",
				label: "National"
			},
			{
				value: "resource",
				label: "Resource person"
			},
			{
				value: "plenary",
				label: "Plenary"
			},
			{
				value: "invited",
				label: "Invited"
			},
			{
				value: "guest",
				label: "Guest"
			}
		];
		const fields = [
			{
				key: "name",
				label: "Name",
				required: true,
				section: "Basic information"
			},
			{
				key: "type",
				label: "Category",
				type: "combo",
				options: types,
				required: true,
				hint: "Pick one or type a new category, e.g. Young Researcher",
				section: "Basic information"
			},
			{
				key: "designation",
				label: "Designation",
				section: "Basic information"
			},
			{
				key: "institution",
				label: "Institution",
				section: "Basic information"
			},
			{
				key: "country",
				label: "Country",
				section: "Basic information"
			},
			{
				key: "photo",
				label: "Photo",
				type: "image",
				folder: "speakers",
				section: "Basic information"
			},
			{
				key: "bio",
				label: "Short bio",
				type: "textarea",
				section: "Basic information"
			},
			{
				key: "profile.degrees",
				label: "Degrees",
				hint: "e.g. MBBS, FCPS (PMR)",
				section: "Profile popup (optional)"
			},
			{
				key: "profile.role",
				label: "Role / position",
				hint: "e.g. Secretary General, BSPMR",
				section: "Profile popup (optional)"
			},
			{
				key: "profile.stats",
				label: "Highlights (up to 3)",
				type: "lines",
				hint: "One per line: value | label, e.g. 60+ | National & international publications",
				section: "Profile popup (optional)"
			},
			{
				key: "profile.expertise",
				label: "Interest & expertise",
				type: "lines",
				hint: "One per line",
				section: "Profile popup (optional)"
			},
			{
				key: "profile.quote",
				label: "Citation / quote",
				type: "textarea",
				section: "Profile popup (optional)"
			},
			{
				key: "profile.talks",
				label: "Talk(s)",
				type: "lines",
				hint: "One per line: title | details, e.g. Robotic Rehabilitation | Plenary 3 · 5 Dec 2026 · 3:00 – 3:15 PM · Hall B. Leave empty to use the linked program sessions.",
				section: "Profile popup (optional)"
			}
		];
		const summary = (s) => ({
			title: s.name,
			subtitle: [
				s.designation,
				s.institution,
				s.country
			].filter(Boolean).join(", "),
			image: s.photo
		});
		const groupBy = (s) => types.find((t) => t.value === s.type)?.label || s.type;
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(Head_default, { title: "Speakers" }, null, _parent));
			_push(`<div class="ui-card p-5 md:p-8">`);
			_push(ssrRenderComponent(ItemManager_default, {
				"conference-id": unref(conference).id,
				type: "speakers",
				title: "Speakers",
				fields,
				summary,
				"group-by": groupBy,
				defaults: { type: "distinguished" }
			}, null, _parent));
			_push(`</div></div>`);
		};
	}
});
// app/pages/conference-admin/[id]/speakers.vue
var _sfc_setup = speakers_vue_vue_type_script_setup_true_lang_default.setup;
speakers_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/conference-admin/[id]/speakers.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var speakers_default = speakers_vue_vue_type_script_setup_true_lang_default;

export { speakers_default as default };
//# sourceMappingURL=speakers-M4N4Hncl.mjs.map
