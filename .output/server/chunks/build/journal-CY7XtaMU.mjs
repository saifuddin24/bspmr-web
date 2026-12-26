import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { u as useNuxtApp, b as useRoute, d as useAsyncData, h as useRuntimeConfig, k as useSeoMeta, g as useHead, i as setResponseStatus, j as useRequestEvent, N as NuxtLink } from '../virtual/entry.mjs';
import { j as journalSiteUrl, a as journalJsonLd, C as Cover_default, P as PdfLink_default } from './PdfLink-B9r8noMo.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { U as UiPageHero_default } from './UiPageHero-B6vsO87w.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { v as defineComponent, w as withAsyncContext, g as ssrRenderComponent, u as unref, y as withCtx, j as createVNode, _ as ssrInterpolate, a2 as createTextVNode, a7 as ssrRenderClass, a3 as toDisplayString, E as computed, X as useSSRContext } from '../_/vue.mjs';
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

// app/pages/journal/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const { $apiClientPub } = useNuxtApp();
		const route = useRoute();
		const year = computed(() => typeof route.query.year === "string" ? route.query.year : "");
		const { data, status, error, refresh } = ([__temp, __restore] = withAsyncContext(async () => useAsyncData("journal-issues", async () => {
			return (await $apiClientPub.get("/journals", { params: year.value ? { year: year.value } : {} })).data;
		}, { watch: [year] })), __temp = await __temp, __restore(), __temp);
		const origin = journalSiteUrl(useRuntimeConfig().public.siteUrl);
		const canonical = computed(() => `${origin}/journal${year.value ? `?year=${encodeURIComponent(year.value)}` : ""}`);
		const seoTitle = computed(() => `${year.value ? `${year.value} Issues | ` : ""}BJPMR Journal | BSPMR`);
		const seoDescription = computed(() => `Browse ${year.value ? `${year.value} issues` : "current and past issues"} of the Bangladesh Journal of Physical Medicine and Rehabilitation. Read articles and download journal PDFs.`);
		const seoImage = computed(() => data.value?.current?.cover_image ? new URL(data.value.current.cover_image, origin).href : `${origin}/logo.jpg`);
		useSeoMeta({
			title: seoTitle,
			description: seoDescription,
			robots: () => error.value ? "noindex, follow" : "index, follow, max-image-preview:large",
			ogTitle: seoTitle,
			ogDescription: seoDescription,
			ogUrl: canonical,
			ogType: "website",
			ogSiteName: "BJPMR | BSPMR",
			ogImage: seoImage,
			ogImageAlt: "BJPMR journal",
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
			script: [{
				key: "journal-list-schema",
				type: "application/ld+json",
				innerHTML: journalJsonLd({
					"@context": "https://schema.org",
					"@type": "CollectionPage",
					name: seoTitle.value,
					url: canonical.value,
					description: seoDescription.value,
					mainEntity: {
						"@type": "ItemList",
						itemListElement: (data.value?.issues || []).filter((item) => item.status === "Published").map((item, index) => ({
							"@type": "ListItem",
							position: index + 1,
							name: `${item.title} (${item.year})`,
							url: `${origin}/journal/${item.slug}`
						}))
					}
				})
			}]
		}));
		if (error.value && true) setResponseStatus(useRequestEvent(), 503);
		const pill = (active) => ["cursor-pointer rounded-full border px-4 py-1.5 text-sm font-bold transition-colors", active ? "border-brand-600 bg-brand-600 text-white shadow-md shadow-brand-600/25" : "border-ink-200 bg-white text-ink-900 hover:border-ink-900"];
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[-->`);
			_push(ssrRenderComponent(UiPageHero_default, {
				eyebrow: "Official journal of BSPMR · Open access · Peer-reviewed",
				title: "Bangladesh Journal of Physical Medicine and Rehabilitation",
				subtitle: "BJPMR · Published twice a year · Free to read and download",
				crumbs: [{ label: "Journal" }]
			}, null, _parent));
			if (unref(status) === "pending") _push(ssrRenderComponent(common_default, { class: "wrap my-16" }, null, _parent));
			else if (unref(error)) {
				_push(`<section class="py-16"><div class="wrap">`);
				_push(ssrRenderComponent(UiEmpty_default, {
					tone: "error",
					icon: "fa-exclamation-triangle",
					message: "Unable to load journal issues."
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<button type="button" class="ui-btn-outline"${_scopeId}>Try again</button>`);
						else return [createVNode("button", {
							type: "button",
							class: "ui-btn-outline",
							onClick: ($event) => unref(refresh)()
						}, "Try again", 8, ["onClick"])];
					}),
					_: 1
				}, _parent));
				_push(`</div></section>`);
			} else {
				_push(`<!--[-->`);
				if (unref(data)?.current) {
					_push(`<section class="py-16" aria-label="Current issue"><div class="wrap"><div class="ui-card flex flex-col items-center gap-8 p-6 sm:p-8 md:flex-row md:items-center md:gap-12 md:p-10">`);
					_push(ssrRenderComponent(Cover_default, {
						src: unref(data).current.cover_image,
						title: unref(data).current.title,
						size: "lg"
					}, null, _parent));
					_push(`<div class="min-w-0 max-w-2xl"><span class="inline-block rounded-full bg-brand-50 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-brand-700"> Current issue </span><h2 class="mt-3 text-2xl font-extrabold text-ink-900 md:text-3xl">${ssrInterpolate(unref(data).current.title)}</h2><p class="mt-2 text-sm font-semibold text-ink-600">${ssrInterpolate(unref(data).current.period)} ${ssrInterpolate(unref(data).current.year)} · ${ssrInterpolate(unref(data).current.articles_count)} articles </p><p class="mt-4 leading-relaxed text-ink-700">${ssrInterpolate(unref(data).current.description)}</p><div class="mt-6 flex flex-wrap items-center gap-3">`);
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/journal/${unref(data).current.slug}`,
						class: "ui-btn-primary"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`View Details`);
							else return [createTextVNode("View Details")];
						}),
						_: 1
					}, _parent));
					if (unref(data).current.full_pdf) _push(ssrRenderComponent(PdfLink_default, {
						href: unref(data).current.full_pdf,
						label: "View PDF"
					}, null, _parent));
					else _push(`<!---->`);
					if (unref(data).current.full_pdf) _push(ssrRenderComponent(PdfLink_default, {
						href: unref(data).current.full_pdf,
						label: "Download",
						download: ""
					}, null, _parent));
					else _push(`<!---->`);
					_push(`</div></div></div></div></section>`);
				} else _push(`<!---->`);
				_push(`<section class="${ssrRenderClass(["py-16", unref(data)?.current ? "bg-white" : ""])}"><div class="wrap"><div class="mb-8 flex flex-wrap items-center justify-between gap-4"><h2 class="text-2xl font-extrabold text-ink-900 md:text-3xl">All Issues</h2><nav class="flex flex-wrap items-center gap-2" aria-label="Filter issues by year">`);
				_push(ssrRenderNuxtLink(NuxtLink, {
					to: { path: "/journal" },
					"aria-current": !unref(year) ? "true" : void 0,
					class: pill(!unref(year))
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`All`);
						else return [createTextVNode("All")];
					}),
					_: 1
				}, _parent));
				_push(`<!--[-->`);
				ssrRenderList(unref(data)?.years, (item) => {
					_push(ssrRenderNuxtLink(NuxtLink, {
						key: item,
						to: {
							path: "/journal",
							query: { year: item }
						},
						"aria-current": unref(year) === String(item) ? "true" : void 0,
						class: pill(unref(year) === String(item))
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`${ssrInterpolate(item)}`);
							else return [createTextVNode(toDisplayString(item), 1)];
						}),
						_: 2
					}, _parent));
				});
				_push(`<!--]--></nav></div>`);
				if (!unref(data)?.issues?.length) _push(ssrRenderComponent(UiEmpty_default, {
					icon: "fa-book-open",
					message: `No journal issues available${unref(year) ? ` for ${unref(year)}` : ""}.`
				}, null, _parent));
				else {
					_push(`<div class="overflow-hidden rounded-2xl border border-ink-100 bg-white"><!--[-->`);
					ssrRenderList(unref(data)?.issues, (issue) => {
						_push(`<article class="flex flex-wrap items-center gap-5 border-b border-ink-100 px-5 py-5 last:border-b-0 md:flex-nowrap">`);
						_push(ssrRenderComponent(Cover_default, {
							src: issue.cover_image,
							title: issue.title,
							size: "sm"
						}, null, _parent));
						_push(`<div class="min-w-0 flex-1 basis-[calc(100%-5.5rem)] md:basis-auto"><h3 class="text-lg font-bold text-ink-900">${ssrInterpolate(issue.title)}</h3><p class="text-sm font-semibold text-ink-600">${ssrInterpolate(issue.period)} ${ssrInterpolate(issue.year)} · ${ssrInterpolate(issue.status === "Published" ? `${issue.articles_count} articles` : "PDF not uploaded yet")}</p>`);
						if (issue.description) _push(`<p class="mt-1 text-sm text-ink-700">${ssrInterpolate(issue.description)}</p>`);
						else _push(`<!---->`);
						_push(`</div>`);
						if (issue.status === "Published") {
							_push(`<div class="flex shrink-0 flex-wrap items-center gap-2">`);
							_push(ssrRenderNuxtLink(NuxtLink, {
								to: `/journal/${issue.slug}`,
								class: "ui-btn-primary px-4 py-2 text-xs"
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(`View Details`);
									else return [createTextVNode("View Details")];
								}),
								_: 2
							}, _parent));
							if (issue.full_pdf) _push(ssrRenderComponent(PdfLink_default, {
								href: issue.full_pdf,
								class: "px-4 py-2 text-xs",
								label: "Download PDF",
								download: ""
							}, null, _parent));
							else _push(`<!---->`);
							_push(`</div>`);
						} else _push(`<span class="shrink-0 whitespace-nowrap text-sm font-bold text-ink-500">Coming soon</span>`);
						_push(`</article>`);
					});
					_push(`<!--]--></div>`);
				}
				_push(`</div></section><!--]-->`);
			}
			_push(`<!--]-->`);
		};
	}
});
// app/pages/journal/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/journal/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var journal_default = index_vue_vue_type_script_setup_true_lang_default;

export { journal_default as default };
//# sourceMappingURL=journal-CY7XtaMU.mjs.map
