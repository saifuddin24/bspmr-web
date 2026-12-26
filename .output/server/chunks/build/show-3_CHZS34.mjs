import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { b as useRoute, s as showError, N as NuxtLink } from '../virtual/entry.mjs';
import { u as useNoticeStore } from './notice-DyYCj7ao.mjs';
import { U as UiPageHero_default } from './UiPageHero-B6vsO87w.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { v as defineComponent, I as watch, g as ssrRenderComponent, u as unref, _ as ssrInterpolate, y as withCtx, j as createVNode, a2 as createTextVNode, D as ref, X as useSSRContext } from '../_/vue.mjs';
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
import './render-list-T7RaFHiu.mjs';

// app/pages/notices/[id]/show.vue?vue&type=script&setup=true&lang.ts
var show_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "show",
	__ssrInlineRender: true,
	setup(__props) {
		const route = useRoute();
		const noticeStore = useNoticeStore();
		const notice = ref(null);
		const loading = ref(true);
		watch(() => route.params.id, async () => {
			await fetchNotice();
		});
		async function fetchNotice() {
			try {
				loading.value = true;
				const id = Number(route.params.id);
				if (isNaN(id)) throw new Error("Invalid notice ID");
				await noticeStore.fetchNotice(id);
				notice.value = noticeStore.notice;
				if (!notice.value) throw new Error("Notice not found");
			} catch (error) {
				console.error("Failed to load notice:", error);
				showError({
					statusCode: 404,
					message: "Notice not found"
				});
			} finally {
				loading.value = false;
			}
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[-->`);
			_push(ssrRenderComponent(UiPageHero_default, {
				eyebrow: "Notices",
				title: "Notice Details",
				crumbs: [{
					label: "Notices",
					to: "/notices"
				}, { label: "Details" }]
			}, null, _parent));
			_push(`<section class="py-16"><div class="wrap">`);
			if (unref(loading)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (unref(notice)) {
				_push(`<article class="ui-card mx-auto max-w-4xl p-6 md:p-10"><h2 class="text-2xl font-extrabold leading-snug text-ink-900 md:text-3xl">${ssrInterpolate(unref(notice).title)}</h2><div class="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-ink-100 pb-5">`);
				if (unref(notice).type) _push(`<span class="inline-flex items-center rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-700"><i class="far fa-tag mr-1.5"></i> ${ssrInterpolate(unref(notice).type)}</span>`);
				else _push(`<!---->`);
				_push(`<p class="text-sm text-ink-600"><i class="far fa-calendar-alt mr-1.5"></i> Published: ${ssrInterpolate(new Date(unref(notice).publish_date).toLocaleDateString("en-US", {
					year: "numeric",
					month: "long",
					day: "numeric"
				}))}</p></div><div class="prose-bspmr mt-6">${unref(notice).description ?? ""}</div><div class="mt-8 flex flex-col gap-3 border-t border-ink-100 pt-6 sm:flex-row sm:justify-between">`);
				_push(ssrRenderNuxtLink(NuxtLink, {
					to: "/notices",
					class: "ui-btn-outline"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<i class="far fa-arrow-left"${_scopeId}></i> Back to Notices `);
						else return [createVNode("i", { class: "far fa-arrow-left" }), createTextVNode(" Back to Notices ")];
					}),
					_: 1
				}, _parent));
				if (unref(notice).file) _push(`<button type="button" class="ui-btn-primary"><i class="far fa-file-download"></i> Download File </button>`);
				else _push(`<!---->`);
				_push(`</div></article>`);
			} else _push(`<!---->`);
			_push(`</div></section><!--]-->`);
		};
	}
});
// app/pages/notices/[id]/show.vue
var _sfc_setup = show_vue_vue_type_script_setup_true_lang_default.setup;
show_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/notices/[id]/show.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var show_default = show_vue_vue_type_script_setup_true_lang_default;

export { show_default as default };
//# sourceMappingURL=show-3_CHZS34.mjs.map
