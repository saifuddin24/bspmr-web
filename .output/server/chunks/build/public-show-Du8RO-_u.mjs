import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { b as useRoute, d as useAsyncData, N as NuxtLink } from '../virtual/entry.mjs';
import { u as useResearchStore } from './research-F2Zb8r2q.mjs';
import { c as composables_exports } from './composables-DlwI-nmj.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { U as UiPageHero_default } from './UiPageHero-B6vsO87w.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { S as StatusBadge_default } from './StatusBadge-CL1W5LUw.mjs';
import { v as defineComponent, w as withAsyncContext, g as ssrRenderComponent, u as unref, _ as ssrInterpolate, y as withCtx, j as createVNode, a2 as createTextVNode, a3 as toDisplayString, Z as ssrRenderAttr, X as useSSRContext } from '../_/vue.mjs';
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

// app/pages/researches/[id]/public-show.vue?vue&type=script&setup=true&lang.ts
var public_show_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "public-show",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const route = useRoute();
		const researchStore = useResearchStore();
		[__temp, __restore] = withAsyncContext(async () => useAsyncData(`research-${route.params.id}`, async () => {
			await researchStore.fetchResearch(Number(route.params.id));
			return researchStore.research;
		})), await __temp, __restore();
		const { research, loading, error } = (0, composables_exports.storeToRefs)(researchStore);
		const formatDate = (d) => d ? new Date(d).toLocaleDateString("en-GB") : "N/A";
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[-->`);
			_push(ssrRenderComponent(UiPageHero_default, {
				eyebrow: "Research",
				title: "Research Details",
				crumbs: [{
					label: "Researches",
					to: "/researches/published"
				}, { label: "Details" }]
			}, null, _parent));
			_push(`<section class="py-16"><div class="wrap">`);
			if (unref(loading)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (unref(error)) _push(ssrRenderComponent(UiEmpty_default, {
				tone: "error",
				icon: "fa-exclamation-circle",
				message: `Error loading research: ${unref(error)}`
			}, null, _parent));
			else if (unref(research)) {
				_push(`<div class="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_22rem]"><div class="min-w-0 space-y-6"><div class="ui-card p-6 md:p-8"><div class="flex flex-wrap items-center gap-3">`);
				_push(ssrRenderComponent(StatusBadge_default, { status: unref(research).status }, null, _parent));
				_push(`<span class="text-sm text-ink-500"><i class="far fa-calendar-alt mr-1"></i> ${ssrInterpolate(new Date(unref(research).created_at).toLocaleDateString("en-GB"))}</span></div><h2 class="mt-5 text-2xl font-extrabold leading-snug text-ink-950 md:text-3xl">${ssrInterpolate(unref(research).title)}</h2><p class="mt-4 whitespace-pre-line text-base leading-relaxed text-ink-700 md:text-lg">${ssrInterpolate(unref(research).description)}</p></div>`);
				if (unref(research).tags?.length) {
					_push(`<div class="ui-card p-6 md:p-8"><h3 class="mb-4 flex items-center gap-2 text-lg font-bold text-ink-950"><i class="far fa-tags text-brand-600"></i> Tags </h3><div class="flex flex-wrap gap-2"><!--[-->`);
					ssrRenderList(unref(research).tags, (tag, index) => {
						_push(ssrRenderNuxtLink(NuxtLink, {
							key: index,
							to: `/researches/published?tag=${tag}`,
							class: "inline-flex items-center gap-1 rounded-full bg-brand-50 px-3 py-1 text-sm font-semibold text-brand-700 transition-colors hover:bg-brand-100"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`<i class="far fa-hashtag text-xs"${_scopeId}></i> ${ssrInterpolate(tag)}`);
								else return [createVNode("i", { class: "far fa-hashtag text-xs" }), createTextVNode(" " + toDisplayString(tag), 1)];
							}),
							_: 2
						}, _parent));
					});
					_push(`<!--]--></div></div>`);
				} else _push(`<!---->`);
				if (unref(research).publish_info) {
					_push(`<div class="ui-card p-6 md:p-8"><h3 class="mb-4 flex items-center gap-2 text-lg font-bold text-ink-950"><i class="far fa-bullhorn text-brand-600"></i> Publication Details </h3><dl class="space-y-3 text-sm text-ink-700"><div class="flex flex-col gap-0.5 sm:flex-row sm:gap-3"><dt class="w-36 shrink-0 font-bold text-ink-900">Where Published</dt><dd class="min-w-0">${ssrInterpolate(unref(research).publish_info.where_publish || "N/A")}</dd></div><div class="flex flex-col gap-0.5 sm:flex-row sm:gap-3"><dt class="w-36 shrink-0 font-bold text-ink-900">Published At</dt><dd class="min-w-0">${ssrInterpolate(formatDate(unref(research).publish_info.published_at))}</dd></div><div class="flex flex-col gap-0.5 sm:flex-row sm:gap-3"><dt class="w-36 shrink-0 font-bold text-ink-900">Reference Link</dt><dd class="min-w-0 break-words">`);
					if (unref(research).publish_info.reference_link) _push(`<a${ssrRenderAttr("href", unref(research).publish_info.reference_link)} target="_blank" class="font-semibold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800">${ssrInterpolate(unref(research).publish_info.reference_link)}</a>`);
					else _push(`<span>N/A</span>`);
					_push(`</dd></div></dl></div>`);
				} else _push(`<!---->`);
				_push(`</div><aside class="min-w-0 space-y-6 lg:sticky lg:top-24"><div class="ui-card p-6"><h3 class="mb-4 flex items-center gap-2 text-lg font-bold text-ink-950"><i class="far fa-user-edit text-brand-600"></i> Author Information </h3><div class="flex items-start gap-4"><img${ssrRenderAttr("src", unref(research).member?.user?.photo || "/images/default-avatar.png")} alt="" class="size-14 shrink-0 rounded-full border border-ink-100 object-cover shadow-sm"><div class="min-w-0"><h4 class="font-bold text-ink-950">${ssrInterpolate(unref(research).member?.user?.name || "Unknown Author")}</h4><p class="text-sm text-ink-600">${ssrInterpolate(unref(research).member?.user?.designation || "Unknown Designation")}</p><p class="mt-1 text-sm text-ink-500"><i class="far fa-university mr-1"></i> ${ssrInterpolate(unref(research).member?.user?.institute?.name || "Unknown Institute")}</p></div></div></div><div class="ui-card p-6"><h3 class="mb-4 flex items-center gap-2 text-lg font-bold text-ink-950"><i class="far fa-paperclip text-brand-600"></i> Attachment </h3>`);
				if (unref(research).file) _push(`<a${ssrRenderAttr("href", unref(research).file)} target="_blank" class="group flex items-center gap-4 rounded-xl border border-ink-100 bg-ink-50 p-4 transition-colors hover:border-brand-200"><span class="flex size-11 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700"><i class="far fa-file-alt text-lg"></i></span><span class="min-w-0"><span class="flex items-center gap-2 font-bold text-ink-950 group-hover:text-brand-700"> Download File <i class="far fa-external-link-alt text-xs"></i></span><span class="block text-xs text-ink-500">Click to view/download</span></span></a>`);
				else _push(`<p class="flex items-center justify-center gap-2 rounded-xl bg-ink-50 p-4 text-sm text-ink-500"><i class="far fa-folder-open"></i> No file attached </p>`);
				_push(`</div>`);
				_push(ssrRenderNuxtLink(NuxtLink, {
					to: "/researches/published",
					class: "ui-btn-outline w-full"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<i class="far fa-list"${_scopeId}></i> View All Researches `);
						else return [createVNode("i", { class: "far fa-list" }), createTextVNode(" View All Researches ")];
					}),
					_: 1
				}, _parent));
				_push(`</aside></div>`);
			} else _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-flask",
				message: "Research not found."
			}, null, _parent));
			_push(`</div></section><!--]-->`);
		};
	}
});
// app/pages/researches/[id]/public-show.vue
var _sfc_setup = public_show_vue_vue_type_script_setup_true_lang_default.setup;
public_show_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/researches/[id]/public-show.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var public_show_default = public_show_vue_vue_type_script_setup_true_lang_default;

export { public_show_default as default };
//# sourceMappingURL=public-show-Du8RO-_u.mjs.map
