import { u as useSiteContentStore } from './site-content-DkZdwGcQ.mjs';
import { d as useAsyncData } from '../virtual/entry.mjs';
import { U as UiPageHero_default } from './UiPageHero-B6vsO87w.mjs';
import { v as defineComponent, w as withAsyncContext, g as ssrRenderComponent, u as unref, E as computed, X as useSSRContext } from '../_/vue.mjs';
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

// app/pages/return-refund-policy.vue?vue&type=script&setup=true&lang.ts
var return_refund_policy_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "return-refund-policy",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const siteContentStore = useSiteContentStore();
		const { data: siteContent } = ([__temp, __restore] = withAsyncContext(() => useAsyncData("return-refund-content", () => siteContentStore.fetchSiteContent())), __temp = await __temp, __restore(), __temp);
		const policy = computed(() => siteContent.value?.return_refund_policy || "Refunds will be processed within 7 to 10 working days after approval.");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[-->`);
			_push(ssrRenderComponent(UiPageHero_default, {
				eyebrow: "Legal",
				title: "Return and Refund Policy",
				subtitle: "Please review our return and refund process before making a payment.",
				crumbs: [{ label: "Return and Refund Policy" }]
			}, null, _parent));
			_push(`<section class="py-16"><div class="wrap"><div class="ui-card mx-auto max-w-4xl p-6 md:p-10"><div class="prose-bspmr whitespace-pre-line">${unref(policy) ?? ""}</div></div></div></section><!--]-->`);
		};
	}
});
// app/pages/return-refund-policy.vue
var _sfc_setup = return_refund_policy_vue_vue_type_script_setup_true_lang_default.setup;
return_refund_policy_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/return-refund-policy.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var return_refund_policy_default = return_refund_policy_vue_vue_type_script_setup_true_lang_default;

export { return_refund_policy_default as default };
//# sourceMappingURL=return-refund-policy-8Q4_ve4Y.mjs.map
