import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { b as useRoute, u as useNuxtApp, d as useAsyncData, g as useHead, N as NuxtLink } from '../virtual/entry.mjs';
import { u as useAcademicActivitiesStore } from './academic-activities-DlwDL4iK.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { U as UiPageHero_default } from './UiPageHero-B6vsO87w.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { v as defineComponent, w as withAsyncContext, g as ssrRenderComponent, y as withCtx, j as createVNode, a2 as createTextVNode, u as unref, _ as ssrInterpolate, Z as ssrRenderAttr, X as useSSRContext } from '../_/vue.mjs';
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

// app/pages/academic-activities/[id].vue?vue&type=script&setup=true&lang.ts
var _id__vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "[id]",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const route = useRoute();
		const academicActivitiesStore = useAcademicActivitiesStore();
		const { $router } = useNuxtApp();
		const { data, error } = ([__temp, __restore] = withAsyncContext(async () => useAsyncData("academic-activites", async () => {
			await academicActivitiesStore.fetchAcademicActivities(Number(route.params.id));
			if (!academicActivitiesStore.academicActivities) $router.push("/academic-activities");
			return academicActivitiesStore.academicActivities;
		})), __temp = await __temp, __restore(), __temp);
		useHead({
			title: data?.value?.title || "Academic Activities Details",
			meta: [
				{
					name: "description",
					content: data?.value?.body ? data.value.body.replace(/<[^>]+>/g, "").slice(0, 160) : "Read latest news details."
				},
				{
					property: "og:title",
					content: data?.value?.title || "Academic Activities Details"
				},
				{
					property: "og:description",
					content: data?.value?.body ? data.value.body.replace(/<[^>]+>/g, "").slice(0, 160) : "Read latest news details."
				},
				{
					property: "og:image",
					content: data?.value?.images?.length ? data.value.images[0] : ""
				}
			]
		});
		const extractYoutubeId = (url) => {
			const match = url.match(/^.*(youtu\.be\/|v\/|u\/\w\/|embed\/|watch\?v=|watch\?.+&v=)([^#&?]*).*/);
			return match && match[2].length === 11 ? match[2] : null;
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[-->`);
			_push(ssrRenderComponent(UiPageHero_default, {
				eyebrow: "Academic Activities",
				title: unref(data)?.title || "Academic Activities Details",
				crumbs: [{
					label: "Academic Activities",
					to: "/academic-activities"
				}, { label: "Details" }]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderNuxtLink(NuxtLink, {
						to: "/academic-activities",
						class: "ui-btn-ghost-dark"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-arrow-left text-xs"${_scopeId}></i> Back `);
							else return [createVNode("i", { class: "far fa-arrow-left text-xs" }), createTextVNode(" Back ")];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(NuxtLink, {
						to: "/academic-activities",
						class: "ui-btn-ghost-dark"
					}, {
						default: withCtx(() => [createVNode("i", { class: "far fa-arrow-left text-xs" }), createTextVNode(" Back ")]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(`<section class="py-16"><div class="wrap">`);
			if (!unref(data)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else {
				_push(`<article class="ui-card mx-auto max-w-4xl space-y-6 p-6 md:p-10"><p class="text-sm text-ink-600"><i class="far fa-calendar mr-1.5 text-brand-600"></i><b class="font-semibold text-ink-900">Published at:</b> ${ssrInterpolate(new Date(unref(data).created_at).toLocaleDateString("en-GB"))}</p>`);
				if (unref(data).images?.length) {
					_push(`<div class="grid gap-4 md:grid-cols-3"><!--[-->`);
					ssrRenderList(unref(data).images, (img, index) => {
						_push(`<img${ssrRenderAttr("src", img)} alt="Academic activity image" class="h-48 w-full rounded-xl border border-ink-100 object-cover">`);
					});
					_push(`<!--]--></div>`);
				} else _push(`<!---->`);
				_push(`<div class="prose-bspmr">${unref(data).body ?? ""}</div>`);
				if (unref(data).videos?.length) {
					_push(`<div class="space-y-4 border-t border-ink-100 pt-6"><h2 class="text-xl font-bold text-ink-950">Videos</h2><div class="grid grid-cols-1 gap-4 md:grid-cols-2"><!--[-->`);
					ssrRenderList(unref(data).videos, (video, index) => {
						_push(`<div class="aspect-video overflow-hidden rounded-xl bg-ink-950">`);
						if (extractYoutubeId(video)) _push(`<iframe${ssrRenderAttr("src", `https://www.youtube.com/embed/${extractYoutubeId(video)}`)} frameborder="0" allowfullscreen class="size-full"></iframe>`);
						else _push(`<a${ssrRenderAttr("href", video)} target="_blank" rel="noopener" class="flex size-full items-center justify-center bg-ink-50 p-4 text-center text-sm font-semibold text-brand-700 hover:underline">${ssrInterpolate(video)}</a>`);
						_push(`</div>`);
					});
					_push(`<!--]--></div></div>`);
				} else _push(`<!---->`);
				_push(`</article>`);
			}
			_push(`</div></section><!--]-->`);
		};
	}
});
// app/pages/academic-activities/[id].vue
var _sfc_setup = _id__vue_vue_type_script_setup_true_lang_default.setup;
_id__vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/academic-activities/[id].vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var _id__default = _id__vue_vue_type_script_setup_true_lang_default;

export { _id__default as default };
//# sourceMappingURL=_id_-BE1GX3C6.mjs.map
