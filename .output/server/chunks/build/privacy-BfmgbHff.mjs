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

// app/pages/privacy.vue?vue&type=script&setup=true&lang.ts
var privacy_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "privacy",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const siteContentStore = useSiteContentStore();
		const { data: siteContent } = ([__temp, __restore] = withAsyncContext(() => useAsyncData("privacy-content", () => siteContentStore.fetchSiteContent())), __temp = await __temp, __restore(), __temp);
		const privacy = computed(() => siteContent.value?.privacy_policy || "");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[-->`);
			_push(ssrRenderComponent(UiPageHero_default, {
				eyebrow: "Legal",
				title: "Privacy Policy",
				subtitle: "Your privacy is important to us. This policy outlines how we handle your personal information.",
				crumbs: [{ label: "Privacy Policy" }]
			}, null, _parent));
			_push(`<section class="py-16"><div class="wrap"><div class="ui-card mx-auto max-w-4xl p-6 md:p-10">`);
			if (unref(privacy)) _push(`<div class="prose-bspmr whitespace-pre-line">${unref(privacy) ?? ""}</div>`);
			else _push(`<div class="prose-bspmr"><h2 class="!mt-0">Information We Collect</h2><ul><li>Personal information you provide (e.g., name, email).</li><li>Usage data (e.g., pages visited, time spent).</li><li>Cookies and tracking technologies.</li></ul><h2>How We Use Your Information</h2><ul><li>To provide and maintain our services.</li><li>To improve user experience and analyze usage.</li><li>To communicate with you (e.g., updates, promotions).</li></ul><h2>Data Security</h2><p> We implement security measures to protect your information. However, no method of transmission over the internet is 100% secure. </p><h2>Your Rights</h2><p> You have the right to access, correct, or delete your personal information. Contact us to exercise these rights. </p><h2>Changes to This Policy</h2><p> We may update this privacy policy from time to time. Changes will be posted on this page with an updated effective date. </p><h2>Contact Us</h2><p class="!mb-0"> If you have any questions about this privacy policy, please contact us at [contact email]. </p></div>`);
			_push(`</div></div></section><!--]-->`);
		};
	}
});
// app/pages/privacy.vue
var _sfc_setup = privacy_vue_vue_type_script_setup_true_lang_default.setup;
privacy_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/privacy.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var privacy_default = privacy_vue_vue_type_script_setup_true_lang_default;

export { privacy_default as default };
//# sourceMappingURL=privacy-BfmgbHff.mjs.map
