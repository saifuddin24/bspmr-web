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

// app/pages/conference-admin/[id]/program.vue?vue&type=script&setup=true&lang.ts
var program_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "program",
	__ssrInlineRender: true,
	setup(__props) {
		const conference = inject("conference");
		const types = [
			{
				value: "ceremony",
				label: "Ceremony"
			},
			{
				value: "keynote",
				label: "Keynote"
			},
			{
				value: "plenary",
				label: "Plenary session"
			},
			{
				value: "scientific",
				label: "Scientific session"
			},
			{
				value: "workshop",
				label: "Workshop"
			},
			{
				value: "break",
				label: "Break / Lunch"
			},
			{
				value: "social",
				label: "Social / Dinner"
			}
		];
		const fields = [
			{
				key: "title",
				label: "Title",
				required: true,
				wide: true
			},
			{
				key: "date",
				label: "Date",
				type: "date",
				required: true
			},
			{
				key: "type",
				label: "Type",
				type: "select",
				options: types,
				required: true
			},
			{
				key: "start_time",
				label: "Start time",
				type: "time"
			},
			{
				key: "end_time",
				label: "End time",
				type: "time"
			},
			{
				key: "hall",
				label: "Hall / room"
			},
			{
				key: "chairpersons",
				label: "Chairperson(s)"
			},
			{
				key: "speaker_ids",
				label: "Speakers",
				type: "speakers"
			},
			{
				key: "description",
				label: "Description",
				type: "textarea"
			}
		];
		const dayLabel = (s) => {
			return (/* @__PURE__ */ new Date(`${String(s.date).slice(0, 10)}T00:00:00Z`)).toLocaleDateString("en-GB", {
				weekday: "long",
				day: "numeric",
				month: "long",
				year: "numeric",
				timeZone: "UTC"
			});
		};
		const summary = (s) => ({
			title: s.title,
			subtitle: [
				[s.start_time?.slice(0, 5), s.end_time?.slice(0, 5)].filter(Boolean).join("–"),
				s.hall,
				(s.speakers || []).map((sp) => sp.name).join(", ")
			].filter(Boolean).join(" · "),
			badge: types.find((t) => t.value === s.type)?.label
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(Head_default, { title: "Program" }, null, _parent));
			_push(`<div class="ui-card p-5 md:p-8">`);
			_push(ssrRenderComponent(ItemManager_default, {
				"conference-id": unref(conference).id,
				type: "sessions",
				title: "Scientific program",
				fields,
				summary,
				sortable: false,
				"group-by": dayLabel,
				defaults: {
					type: "scientific",
					date: (unref(conference).starts_at || "").slice(0, 10)
				}
			}, null, _parent));
			_push(`</div></div>`);
		};
	}
});
// app/pages/conference-admin/[id]/program.vue
var _sfc_setup = program_vue_vue_type_script_setup_true_lang_default.setup;
program_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/conference-admin/[id]/program.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var program_default = program_vue_vue_type_script_setup_true_lang_default;

export { program_default as default };
//# sourceMappingURL=program-C1ZfcAzi.mjs.map
