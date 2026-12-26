import { u as useAuthState } from './useAuthState-MHVa3w4j.mjs';
import { U as UiPageHero_default } from './UiPageHero-B6vsO87w.mjs';
import { _ as _sfc_main } from './Modal-DCDXYNZr.mjs';
import { v as defineComponent, g as ssrRenderComponent, u as unref, D as ref, X as useSSRContext } from '../_/vue.mjs';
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
import './nuxt-link-ssr-render-D8MenVSh.mjs';
import './render-list-T7RaFHiu.mjs';
import './Step4-CpN-P89z.mjs';

// app/pages/researches/submit.vue?vue&type=script&setup=true&lang.ts
var submit_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "submit",
	__ssrInlineRender: true,
	setup(__props) {
		useAuthState();
		const isAuthModalOpen = ref(false);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[-->`);
			_push(ssrRenderComponent(UiPageHero_default, {
				eyebrow: "Call for submissions",
				title: "Submit Research / Abstract",
				subtitle: "Share your work and contribute to academic progress by submitting your research or abstract.",
				crumbs: [{
					label: "Researches",
					to: "/researches/published"
				}, { label: "Submit" }]
			}, null, _parent));
			_push(`<section class="py-16"><div class="wrap"><div class="ui-card mx-auto max-w-4xl p-6 md:p-10"><h2 class="text-2xl font-extrabold leading-snug text-ink-950 md:text-3xl"> Call for Research Submissions: 12th National Conference of Physical Medicine and Rehabilitation </h2><p class="mt-4 leading-relaxed text-ink-700"> The Bangladesh Society of Physical Medicine and Rehabilitation (BSPMR) invites research submissions for the 12th National Conference to be held from 19–21 September 2025. This platform connects researchers and professionals in the field to share discoveries and innovations. </p><h3 class="mt-10 mb-4 flex items-center gap-2 text-xl font-bold text-ink-950"><i class="far fa-clipboard-list text-brand-600"></i> Research Submission Guidelines </h3><ul class="list-disc space-y-3 pl-6 text-ink-700 marker:text-brand-500"><li>Limit: 300 words (excluding title, authors, and affiliations).</li><li>Include background, methods, results, and conclusion with relevance to rehabilitation.</li><li>Format: Word (.doc/.docx), Times New Roman, 12pt, single-spaced, 1-inch margins.</li><li>Author info: Names, affiliations, contact, and indicate presenting author.</li><li>Topics: Neuro, musculoskeletal, pediatric, pain management, innovations.</li></ul><h3 class="mt-10 mb-4 flex items-center gap-2 text-xl font-bold text-ink-950"><i class="far fa-paper-plane text-brand-600"></i> Submission Process: </h3><ul class="list-disc space-y-3 pl-6 text-ink-700 marker:text-brand-500"><li> Submit via website <button type="button" class="cursor-pointer font-semibold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800"> bspmr.org </button> or email at <a href="mailto:bspmrcon@gmail.com" class="font-semibold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800">bspmrcon@gmail.com</a> with subject line: <strong class="text-ink-900">“Research Submission – 12th BSPMR Conference”</strong>. </li><li>Max 2 submissions per presenting author.</li><li>Peer-reviewed. Notification by 15 August 2025.</li></ul><h3 class="mt-10 mb-4 flex items-center gap-2 text-xl font-bold text-ink-950"><i class="far fa-calendar-alt text-brand-600"></i> Key Dates: </h3><ul class="grid gap-3 sm:grid-cols-3"><li class="rounded-xl border border-ink-100 bg-ink-50 p-4 text-sm text-ink-700"><b class="block text-ink-900">Submission Opens</b> 25 June 2025 </li><li class="rounded-xl border border-ink-100 bg-ink-50 p-4 text-sm text-ink-700"><b class="block text-ink-900">Deadline</b> 31 July 2025 (11:59 PM BST) </li><li class="rounded-xl border border-ink-100 bg-ink-50 p-4 text-sm text-ink-700"><b class="block text-ink-900">Notification</b> 15 August 2025 </li></ul><div class="mt-8 rounded-xl border-l-4 border-brand-500 bg-brand-50 p-4"><p class="font-medium text-ink-900"> Original research, case studies, and innovative ideas that shape the future of physical medicine are welcomed. </p></div><div class="mt-8 flex justify-center"><button type="button" class="ui-btn-primary px-7 py-3"> Submit Research </button></div></div></div></section>`);
			_push(ssrRenderComponent(_sfc_main, {
				isOpen: unref(isAuthModalOpen),
				target: "/my-research/add",
				onClose: ($event) => isAuthModalOpen.value = false
			}, null, _parent));
			_push(`<!--]-->`);
		};
	}
});
// app/pages/researches/submit.vue
var _sfc_setup = submit_vue_vue_type_script_setup_true_lang_default.setup;
submit_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/researches/submit.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var submit_default = submit_vue_vue_type_script_setup_true_lang_default;

export { submit_default as default };
//# sourceMappingURL=submit-ZN6MMTPQ.mjs.map
