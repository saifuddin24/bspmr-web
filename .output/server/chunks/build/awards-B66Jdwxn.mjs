import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { H as Head_default } from './Head-BFc3ch5a.mjs';
import { N as NuxtLink } from '../virtual/entry.mjs';
import { I as ItemManager_default } from './ItemManager-CTGA4MVK.mjs';
import { v as defineComponent, n as inject, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, u as unref, j as createVNode, a2 as createTextVNode, X as useSSRContext } from '../_/vue.mjs';
import './UiPanelHead-DC94gYEF.mjs';
import './render-list-T7RaFHiu.mjs';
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

// app/pages/conference-admin/[id]/awards.vue?vue&type=script&setup=true&lang.ts
var awards_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "awards",
	__ssrInlineRender: true,
	setup(__props) {
		const conference = inject("conference");
		const fields = [
			{
				key: "name",
				label: "Award category",
				required: true
			},
			{
				key: "prize",
				label: "Prize",
				hint: "e.g. Crest, certificate & BDT 20,000"
			},
			{
				key: "description",
				label: "Description",
				type: "textarea"
			},
			{
				key: "eligibility",
				label: "Eligibility",
				type: "textarea",
				hint: "One point per line"
			},
			{
				key: "requirements",
				label: "Selection criteria",
				type: "textarea",
				hint: "One point per line"
			},
			{
				key: "documents",
				label: "Documents to submit",
				type: "textarea",
				hint: "One point per line"
			},
			{
				key: "deadline",
				label: "Application deadline",
				type: "datetime"
			},
			{
				key: "is_open",
				label: "Applications",
				type: "checkbox",
				hint: "Accept online applications"
			},
			{
				key: "form_fields",
				label: "Application form questions",
				type: "formfields"
			}
		];
		const summary = (a) => ({
			title: a.name,
			subtitle: [a.prize, `${a.applications_count || 0} application(s)`].filter(Boolean).join(" · "),
			badge: a.is_open ? "Open" : "Closed"
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(Head_default, { title: "Prizes & awards" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderNuxtLink(NuxtLink, {
						to: `/conference-admin/${unref(conference).id}/award-applications`,
						class: "ui-btn-outline"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-inbox"${_scopeId}></i> View applications `);
							else return [createVNode("i", { class: "far fa-inbox" }), createTextVNode(" View applications ")];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(NuxtLink, {
						to: `/conference-admin/${unref(conference).id}/award-applications`,
						class: "ui-btn-outline"
					}, {
						default: withCtx(() => [createVNode("i", { class: "far fa-inbox" }), createTextVNode(" View applications ")]),
						_: 1
					}, 8, ["to"])];
				}),
				_: 1
			}, _parent));
			_push(`<div class="ui-card p-5 md:p-8"><div class="mb-5 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800"> Criteria are taken from the bspmr.org award events of 2025. Check the prize amount and set the application deadline once BSPMR confirms them for 2026. </div>`);
			_push(ssrRenderComponent(ItemManager_default, {
				"conference-id": unref(conference).id,
				type: "awards",
				title: "Prizes & awards",
				fields,
				summary,
				defaults: { is_open: false }
			}, null, _parent));
			_push(`</div></div>`);
		};
	}
});
// app/pages/conference-admin/[id]/awards.vue
var _sfc_setup = awards_vue_vue_type_script_setup_true_lang_default.setup;
awards_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/conference-admin/[id]/awards.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var awards_default = awards_vue_vue_type_script_setup_true_lang_default;

export { awards_default as default };
//# sourceMappingURL=awards-B66Jdwxn.mjs.map
