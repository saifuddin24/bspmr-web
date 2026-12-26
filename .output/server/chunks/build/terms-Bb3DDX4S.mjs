import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { u as useSiteContentStore } from './site-content-DkZdwGcQ.mjs';
import { d as useAsyncData, N as NuxtLink } from '../virtual/entry.mjs';
import { U as UiPageHero_default } from './UiPageHero-B6vsO87w.mjs';
import { v as defineComponent, w as withAsyncContext, g as ssrRenderComponent, u as unref, y as withCtx, a2 as createTextVNode, E as computed, X as useSSRContext } from '../_/vue.mjs';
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
import './render-list-T7RaFHiu.mjs';

// app/pages/terms.vue?vue&type=script&setup=true&lang.ts
var terms_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "terms",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const siteContentStore = useSiteContentStore();
		const { data: siteContent } = ([__temp, __restore] = withAsyncContext(() => useAsyncData("terms-content", () => siteContentStore.fetchSiteContent())), __temp = await __temp, __restore(), __temp);
		const terms = computed(() => siteContent.value?.terms_conditions || "");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[-->`);
			_push(ssrRenderComponent(UiPageHero_default, {
				eyebrow: "Legal",
				title: "Terms of Service",
				subtitle: "Please read our terms of service carefully before using our platform.",
				crumbs: [{ label: "Terms of Service" }]
			}, null, _parent));
			_push(`<section class="py-16"><div class="wrap"><div class="ui-card mx-auto max-w-4xl p-6 md:p-10">`);
			if (unref(terms)) _push(`<div class="prose-bspmr whitespace-pre-line">${unref(terms) ?? ""}</div>`);
			else {
				_push(`<div class="prose-bspmr"><h2 class="!mt-0">Terms of Service</h2><p> By accessing or using our platform, you agree to comply with and be bound by the following terms and conditions: </p><ul><li>Use of the platform is at your own risk.</li><li>Content submitted must be original and not infringe on any copyrights.</li><li>We reserve the right to remove any content that violates our policies.</li><li>Users must respect the privacy and rights of others.</li><li>We may modify these terms at any time without prior notice.</li><li>Your continued use of the platform constitutes acceptance of the new terms.</li></ul><div class="mt-6 rounded-xl bg-brand-50 p-4"><p class="!mb-0 font-medium text-ink-900"> For more details, please refer to our `);
				_push(ssrRenderNuxtLink(NuxtLink, { to: "/privacy" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Privacy Policy`);
						else return [createTextVNode("Privacy Policy")];
					}),
					_: 1
				}, _parent));
				_push(`. </p></div></div>`);
			}
			_push(`</div></div></section><!--]-->`);
		};
	}
});
// app/pages/terms.vue
var _sfc_setup = terms_vue_vue_type_script_setup_true_lang_default.setup;
terms_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/terms.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var terms_default = terms_vue_vue_type_script_setup_true_lang_default;

export { terms_default as default };
//# sourceMappingURL=terms-Bb3DDX4S.mjs.map
