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

// app/pages/articles/submit.vue?vue&type=script&setup=true&lang.ts
var submit_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "submit",
	__ssrInlineRender: true,
	setup(__props) {
		useAuthState();
		const isAuthModalOpen = ref(false);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[-->`);
			_push(ssrRenderComponent(UiPageHero_default, {
				eyebrow: "Call for abstracts",
				title: "Submit Article / Abstract",
				subtitle: "Share your insights and contribute to our platform by submitting your article / abstract.",
				crumbs: [{
					label: "Articles",
					to: "/articles/published"
				}, { label: "Submit" }]
			}, null, _parent));
			_push(`<section class="py-16"><div class="wrap"><div class="ui-card mx-auto max-w-4xl p-6 md:p-10"><h2 class="text-2xl font-extrabold leading-snug text-ink-950 md:text-3xl"> Call for Abstracts: 12th National Conference of Physical Medicine and Rehabilitation </h2><p class="mt-4 leading-relaxed text-ink-700"> The Bangladesh Society of Physical Medicine and Rehabilitation (BSPMR) invites abstract submissions for the 12th National Conference of Physical Medicine and Rehabilitation, to be held from 19–21 September 2025. This conference will bring together experts, researchers, and practitioners to share innovative ideas and advancements in the field of physical medicine and rehabilitation. </p><h3 class="mt-10 mb-4 flex items-center gap-2 text-xl font-bold text-ink-950"><i class="far fa-clipboard-list text-brand-600"></i> Article / Abstract Submission Guidelines </h3><ul class="list-disc space-y-3 pl-6 text-ink-700 marker:text-brand-500"><li>Abstract Word Limit: 300 words (excluding title, authors, and affiliations).</li><li> Content: Abstracts should include background, objectives, methods, results, and conclusions. Clearly state the relevance to physical medicine and rehabilitation. </li><li> Format: Submit as a Microsoft Word document (.doc or .docx). Use Times New Roman, 12-point font, single-spaced, with 1-inch margins. </li><li> Authorship: Include names, affiliations, and contact details of all authors. Indicate the presenting author. </li><li> Categories: Submissions are welcome in areas such as neurorehabilitation, musculoskeletal rehabilitation, pain management, pediatric rehabilitation, and emerging technologies. </li></ul><h3 class="mt-10 mb-4 flex items-center gap-2 text-xl font-bold text-ink-950"><i class="far fa-paper-plane text-brand-600"></i> Submission Process: </h3><ul class="list-disc space-y-3 pl-6 text-ink-700 marker:text-brand-500"><li> Submit the abstract through the website <button type="button" class="cursor-pointer font-semibold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800"> bspmr.org </button> or by email at <a href="mailto:bspmrcon@gmail.com" class="font-semibold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800">bspmrcon@gmail.com</a> with the subject line: <strong class="text-ink-900">“Abstract Submission – 12th BSPMR Conference”</strong>. </li><li>Each author may submit up to two abstracts as the presenting author.</li><li> Submissions will undergo peer review, and acceptance notifications will be sent by 15 August 2025. </li></ul><h3 class="mt-10 mb-4 flex items-center gap-2 text-xl font-bold text-ink-950"><i class="far fa-calendar-alt text-brand-600"></i> Key Dates: </h3><ul class="grid gap-3 sm:grid-cols-3"><li class="rounded-xl border border-ink-100 bg-ink-50 p-4 text-sm text-ink-700"><b class="block text-ink-900">Submission Opens</b> 25 June 2025 </li><li class="rounded-xl border border-ink-100 bg-ink-50 p-4 text-sm text-ink-700"><b class="block text-ink-900">Submission Deadline</b> 31 July 2025 (11:59 PM BST) </li><li class="rounded-xl border border-ink-100 bg-ink-50 p-4 text-sm text-ink-700"><b class="block text-ink-900">Notification of Acceptance</b> 15 August 2025 </li></ul><div class="mt-8 rounded-xl border-l-4 border-brand-500 bg-brand-50 p-4"><p class="font-medium text-ink-900"> We encourage original research, case studies, and innovative projects that advance the field. Join us in shaping the future of physical medicine and rehabilitation in Bangladesh and beyond! </p></div><div class="mt-8 flex justify-center"><button type="button" class="ui-btn-primary px-7 py-3"> Submit Article </button></div></div></div></section>`);
			_push(ssrRenderComponent(_sfc_main, {
				isOpen: unref(isAuthModalOpen),
				target: "/my-articles/add",
				onClose: ($event) => isAuthModalOpen.value = false
			}, null, _parent));
			_push(`<!--]-->`);
		};
	}
});
// app/pages/articles/submit.vue
var _sfc_setup = submit_vue_vue_type_script_setup_true_lang_default.setup;
submit_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/articles/submit.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var submit_default = submit_vue_vue_type_script_setup_true_lang_default;

export { submit_default as default };
//# sourceMappingURL=submit-gPyuLylq.mjs.map
