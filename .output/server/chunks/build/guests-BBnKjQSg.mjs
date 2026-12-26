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

// app/pages/conference-admin/[id]/guests.vue?vue&type=script&setup=true&lang.ts
var guests_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "guests",
	__ssrInlineRender: true,
	setup(__props) {
		const conference = inject("conference");
		const fields = [
			{
				key: "name",
				label: "Name",
				required: true
			},
			{
				key: "role",
				label: "Role at the conference",
				hint: "e.g. Chief Guest · Inaugural Session"
			},
			{
				key: "designation",
				label: "Designation",
				wide: true
			},
			{
				key: "photo",
				label: "Photo",
				type: "image",
				folder: "speakers"
			},
			{
				key: "intro",
				label: "Short introduction",
				type: "textarea"
			}
		];
		const summary = (g) => ({
			title: g.name,
			subtitle: g.designation,
			image: g.photo,
			badge: g.role
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(Head_default, { title: "Distinguished guests" }, null, _parent));
			_push(`<div class="ui-card p-5 md:p-8">`);
			_push(ssrRenderComponent(ItemManager_default, {
				"conference-id": unref(conference).id,
				type: "guests",
				title: "Distinguished guests",
				fields,
				summary
			}, null, _parent));
			_push(`</div></div>`);
		};
	}
});
// app/pages/conference-admin/[id]/guests.vue
var _sfc_setup = guests_vue_vue_type_script_setup_true_lang_default.setup;
guests_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/conference-admin/[id]/guests.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var guests_default = guests_vue_vue_type_script_setup_true_lang_default;

export { guests_default as default };
//# sourceMappingURL=guests-BBnKjQSg.mjs.map
