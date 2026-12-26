import { U as UiPageHero_default } from './UiPageHero-B6vsO87w.mjs';
import { M as MemberDirectory_default } from './MemberDirectory-Bp79WZH4.mjs';
import { v as defineComponent, g as ssrRenderComponent, X as useSSRContext } from '../_/vue.mjs';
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
import './member-C2pGtxNk.mjs';
import './common-Dax6_jlC.mjs';
import './UiEmpty-CuVakKzJ.mjs';

// app/pages/general-members/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[-->`);
			_push(ssrRenderComponent(UiPageHero_default, {
				eyebrow: "Membership",
				title: "BSPMR General Members",
				crumbs: [{
					label: "Membership",
					to: "/membership"
				}, { label: "General Members" }]
			}, null, _parent));
			_push(`<section class="py-16"><div class="wrap">`);
			_push(ssrRenderComponent(MemberDirectory_default, { type: "general" }, null, _parent));
			_push(`</div></section><!--]-->`);
		};
	}
});
// app/pages/general-members/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/general-members/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var general_members_default = index_vue_vue_type_script_setup_true_lang_default;

export { general_members_default as default };
//# sourceMappingURL=general-members-d-NPV-DC.mjs.map
