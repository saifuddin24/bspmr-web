import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { b as useRoute, u as useNuxtApp, d as useAsyncData, i as setResponseStatus, j as useRequestEvent, n as navigateTo, h as useRuntimeConfig, k as useSeoMeta, g as useHead, N as NuxtLink } from '../virtual/entry.mjs';
import { j as journalSiteUrl, a as journalJsonLd, b as journalIssueSchema, c as journalName, C as Cover_default, P as PdfLink_default, d as journalDescription } from './PdfLink-B9r8noMo.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { U as UiPageHero_default } from './UiPageHero-B6vsO87w.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { v as defineComponent, w as withAsyncContext, g as ssrRenderComponent, u as unref, y as withCtx, a2 as createTextVNode, j as createVNode, Z as ssrRenderAttr, _ as ssrInterpolate, E as computed, X as useSSRContext } from '../_/vue.mjs';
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

// app/utils/formatJournalDate.ts
function formatJournalDate(value) {
	if (!value) return "";
	const date = new Date(value);
	if (Number.isNaN(date.getTime())) return "";
	return new Intl.DateTimeFormat("en-GB", {
		day: "numeric",
		month: "long",
		year: "numeric",
		timeZone: "UTC"
	}).format(date);
}
// app/pages/journal/[id].vue?vue&type=script&setup=true&lang.ts
var _id__vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "[id]",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const route = useRoute();
		const { $apiClientPub } = useNuxtApp();
		const { data: issue, status, error, refresh } = ([__temp, __restore] = withAsyncContext(async () => useAsyncData(`journal-${route.params.id}`, async () => (await $apiClientPub.get(`/journals/${route.params.id}`)).data)), __temp = await __temp, __restore(), __temp);
		if (error.value || !issue.value) {
			const code = error.value?.response?.status || error.value?.statusCode;
			setResponseStatus(useRequestEvent(), code === 404 ? 404 : 503);
		}
		if (issue.value?.slug && route.params.id !== issue.value.slug) [__temp, __restore] = withAsyncContext(() => navigateTo({
			path: `/journal/${issue.value.slug}`,
			query: route.query
		}, {
			replace: true,
			redirectCode: 301
		})), await __temp, __restore();
		const groups = computed(() => {
			const result = [];
			for (const article of issue.value?.articles || []) {
				let group = result.find((g) => g.category === article.category);
				if (!group) {
					group = {
						category: article.category,
						articles: []
					};
					result.push(group);
				}
				group.articles.push(article);
			}
			return result;
		});
		const documents = computed(() => [
			{
				label: "Cover",
				url: issue.value?.cover_pdf
			},
			{
				label: "Contents",
				url: issue.value?.contents_pdf
			},
			{
				label: "Editorial Board",
				url: issue.value?.committee_pdf
			}
		].filter((item) => item.url));
		const origin = journalSiteUrl(useRuntimeConfig().public.siteUrl);
		const canonical = computed(() => `${origin}/journal/${issue.value?.slug || encodeURIComponent(String(route.params.id))}`);
		const seoTitle = computed(() => issue.value ? `${issue.value.title} (${issue.value.year}) | BJPMR Journal` : "Journal issue unavailable | BJPMR");
		const seoDescription = computed(() => journalDescription(issue.value?.description, issue.value ? `Read ${issue.value.title} (${issue.value.year}) of ${journalName}. Browse articles and download the full issue PDF.` : "This journal issue is currently unavailable."));
		const seoImage = computed(() => issue.value?.cover_image ? new URL(issue.value.cover_image, origin).href : `${origin}/logo.jpg`);
		useSeoMeta({
			title: seoTitle,
			description: seoDescription,
			robots: () => issue.value && !error.value ? "index, follow, max-image-preview:large" : "noindex, follow",
			ogTitle: seoTitle,
			ogDescription: seoDescription,
			ogUrl: canonical,
			ogType: "article",
			ogSiteName: "BJPMR | BSPMR",
			ogImage: seoImage,
			ogImageAlt: () => issue.value ? `${issue.value.title} (${issue.value.year}) cover` : "BJPMR journal",
			articlePublishedTime: () => issue.value?.published_at || void 0,
			articleModifiedTime: () => issue.value?.updated_at || void 0,
			twitterCard: "summary_large_image",
			twitterTitle: seoTitle,
			twitterDescription: seoDescription,
			twitterImage: seoImage
		});
		useHead(() => ({
			link: [{
				key: "canonical",
				rel: "canonical",
				href: canonical.value
			}],
			script: issue.value && !error.value ? [{
				key: "journal-issue-schema",
				type: "application/ld+json",
				innerHTML: journalJsonLd(journalIssueSchema(issue.value, origin))
			}] : []
		}));
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[-->`);
			_push(ssrRenderComponent(UiPageHero_default, {
				eyebrow: "Official journal of BSPMR",
				title: unref(issue) ? `${unref(issue).title} · ${unref(issue).year}` : "Issue details",
				subtitle: "journalName" in _ctx ? _ctx.journalName : unref(journalName),
				crumbs: [{
					label: "Journal",
					to: "/journal"
				}, { label: unref(issue)?.title || "Issue details" }]
			}, null, _parent));
			_push(`<section class="py-16"><div class="wrap">`);
			if (unref(status) === "pending") _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (unref(error)) _push(ssrRenderComponent(UiEmpty_default, {
				tone: "error",
				icon: "fa-exclamation-triangle",
				message: unref(error).statusCode === 404 || unref(error).cause?.response?.status === 404 ? "This journal issue is not available." : "Unable to load this issue."
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="flex flex-wrap justify-center gap-3"${_scopeId}><button type="button" class="ui-btn-outline"${_scopeId}>Try again</button>`);
						_push(ssrRenderNuxtLink(NuxtLink, {
							to: "/journal",
							class: "ui-btn-outline"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`All Issues`);
								else return [createTextVNode("All Issues")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`</div>`);
					} else return [createVNode("div", { class: "flex flex-wrap justify-center gap-3" }, [createVNode("button", {
						type: "button",
						class: "ui-btn-outline",
						onClick: ($event) => unref(refresh)()
					}, "Try again", 8, ["onClick"]), createVNode(NuxtLink, {
						to: "/journal",
						class: "ui-btn-outline"
					}, {
						default: withCtx(() => [createTextVNode("All Issues")]),
						_: 1
					})])];
				}),
				_: 1
			}, _parent));
			else if (unref(issue)) {
				_push(`<!--[--><div class="ui-card flex flex-col items-center gap-8 p-6 sm:p-8 md:flex-row md:items-start md:gap-10 md:p-10">`);
				_push(ssrRenderComponent(Cover_default, {
					src: unref(issue).cover_image,
					title: unref(issue).title,
					size: "lg"
				}, null, _parent));
				_push(`<div class="min-w-0 max-w-2xl"><p class="text-sm font-semibold text-ink-600"><b class="text-ink-900">Published:</b> <time${ssrRenderAttr("datetime", unref(issue).published_at)}>${ssrInterpolate(("formatJournalDate" in _ctx ? _ctx.formatJournalDate : unref(formatJournalDate))(unref(issue).published_at))}</time> · ${ssrInterpolate(unref(issue).articles_count)} articles </p><p class="mt-4 leading-relaxed text-ink-700">${ssrInterpolate(unref(issue).description)}</p><div class="mt-6 flex flex-wrap items-center gap-3">`);
				if (unref(issue).full_pdf) _push(ssrRenderComponent(PdfLink_default, {
					href: unref(issue).full_pdf,
					label: "View Full Issue",
					primary: ""
				}, null, _parent));
				else _push(`<!---->`);
				if (unref(issue).full_pdf) _push(ssrRenderComponent(PdfLink_default, {
					href: unref(issue).full_pdf,
					label: "Download",
					download: ""
				}, null, _parent));
				else _push(`<!---->`);
				_push(ssrRenderNuxtLink(NuxtLink, {
					to: "/journal",
					class: "ui-btn-outline"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<i class="far fa-arrow-left"${_scopeId}></i> All Issues`);
						else return [createVNode("i", { class: "far fa-arrow-left" }), createTextVNode(" All Issues")];
					}),
					_: 1
				}, _parent));
				_push(`</div></div></div>`);
				if (unref(documents).length || unref(groups).length) {
					_push(`<section class="ui-card mt-8 p-6 md:p-10" aria-label="Issue contents"><!--[-->`);
					ssrRenderList(unref(documents), (document) => {
						_push(`<div class="flex items-center justify-between gap-4 border-b border-ink-100 py-3 first:pt-0"><span class="text-base font-bold text-ink-900">${ssrInterpolate(document.label)}</span>`);
						_push(ssrRenderComponent(PdfLink_default, {
							href: document.url,
							label: "PDF",
							download: "",
							class: "px-4 py-2 text-xs"
						}, null, _parent));
						_push(`</div>`);
					});
					_push(`<!--]--><!--[-->`);
					ssrRenderList(unref(groups), (group) => {
						_push(`<section class="mt-8 first:mt-0"><h3 class="border-b border-ink-100 pb-2 text-xl font-bold text-ink-900">${ssrInterpolate(group.category)}</h3><!--[-->`);
						ssrRenderList(group.articles, (article) => {
							_push(`<article${ssrRenderAttr("id", `article-${article.id}`)} class="border-b border-ink-100 py-5 last:border-b-0"><h4 class="text-lg font-semibold leading-snug">`);
							if (article.pdf) _push(`<a${ssrRenderAttr("href", article.pdf)} target="_blank" rel="noopener" class="text-brand-700 hover:text-brand-800 hover:underline">${ssrInterpolate(article.title)}</a>`);
							else _push(`<span class="text-ink-900">${ssrInterpolate(article.title)}</span>`);
							_push(`</h4><p class="mt-1 text-sm text-ink-600">${ssrInterpolate(article.authors)}</p><div class="mt-3 flex items-center justify-between gap-4">`);
							if (article.pdf) _push(ssrRenderComponent(PdfLink_default, {
								href: article.pdf,
								label: "PDF",
								download: "",
								class: "px-4 py-2 text-xs"
							}, null, _parent));
							else _push(`<span class="text-sm text-ink-500">PDF not available</span>`);
							if (article.page_start) {
								_push(`<span class="text-sm font-semibold text-ink-600">${ssrInterpolate(article.page_start)}`);
								if (article.page_end && article.page_end !== article.page_start) _push(`<!--[-->–${ssrInterpolate(article.page_end)}<!--]-->`);
								else _push(`<!---->`);
								_push(`</span>`);
							} else _push(`<!---->`);
							_push(`</div></article>`);
						});
						_push(`<!--]--></section>`);
					});
					_push(`<!--]--></section>`);
				} else _push(`<p class="mt-8 rounded-2xl border border-dashed border-ink-200 bg-white px-6 py-10 text-center text-sm text-ink-600"> Individual article files have not been added yet. You can read the full issue above. </p>`);
				_push(`<!--]-->`);
			} else _push(`<!---->`);
			_push(`</div></section><!--]-->`);
		};
	}
});
// app/pages/journal/[id].vue
var _sfc_setup = _id__vue_vue_type_script_setup_true_lang_default.setup;
_id__vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/journal/[id].vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var _id__default = _id__vue_vue_type_script_setup_true_lang_default;

export { _id__default as default };
//# sourceMappingURL=_id_-C-70mag5.mjs.map
