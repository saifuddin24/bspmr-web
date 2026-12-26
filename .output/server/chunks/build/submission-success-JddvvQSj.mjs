import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { U as UiPageHero_default } from './UiPageHero-B6vsO87w.mjs';
import { N as NuxtLink } from '../virtual/entry.mjs';
import { v as defineComponent, g as ssrRenderComponent, y as withCtx, a2 as createTextVNode, X as useSSRContext } from '../_/vue.mjs';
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

// app/pages/events/[eventId]/abstracts/submission-success.vue?vue&type=script&setup=true&lang.ts
var submission_success_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "submission-success",
	__ssrInlineRender: true,
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[-->`);
			_push(ssrRenderComponent(UiPageHero_default, {
				eyebrow: "Call for abstracts",
				title: "Abstract Submitted",
				crumbs: [{
					label: "Events",
					to: "/events"
				}, { label: "Abstract Submitted" }]
			}, null, _parent));
			_push(`<section class="py-16"><div class="wrap max-w-2xl"><div class="ui-card flex flex-col items-center p-8 text-center md:p-12"><span class="flex size-20 items-center justify-center rounded-full bg-green-50 text-green-600"><i class="far fa-check-circle text-5xl"></i></span><p class="mt-5 text-xl font-bold text-green-700"> Abstract Successfully Submitted </p><p class="mt-1 font-semibold text-ink-700"> Thank you for your response </p><div class="mt-8 flex items-center justify-center">`);
			_push(ssrRenderNuxtLink(NuxtLink, {
				to: "/my-registrations",
				class: "ui-btn-primary"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`View Abstracts`);
					else return [createTextVNode("View Abstracts")];
				}),
				_: 1
			}, _parent));
			_push(`</div></div></div></section><!--]-->`);
		};
	}
});
// app/pages/events/[eventId]/abstracts/submission-success.vue
var _sfc_setup = submission_success_vue_vue_type_script_setup_true_lang_default.setup;
submission_success_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/events/[eventId]/abstracts/submission-success.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var submission_success_default = submission_success_vue_vue_type_script_setup_true_lang_default;

export { submission_success_default as default };
//# sourceMappingURL=submission-success-JddvvQSj.mjs.map
