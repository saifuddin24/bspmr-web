import { u as useNuxtApp } from '../virtual/entry.mjs';
import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, u as unref, a7 as ssrRenderClass, _ as ssrInterpolate, D as ref, E as computed, X as useSSRContext } from '../_/vue.mjs';

// app/utils/journalSeo.ts
var journalName = "Bangladesh Journal of Physical Medicine and Rehabilitation";
var journalPublisher = "Bangladesh Society of Physical Medicine and Rehabilitation";
function journalSiteUrl(value) {
	return new URL(value || "https://bspmr.org").origin;
}
function journalDescription(value, fallback = "") {
	const text = (value || fallback).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
	return text.length > 160 ? `${text.slice(0, 157).trimEnd()}…` : text;
}
function journalJsonLd(value) {
	return JSON.stringify(value).replace(/</g, "\\u003c");
}
function journalIssueSchema(issue, origin) {
	const url = `${origin}/journal/${issue.slug}`;
	const periodical = {
		"@type": "Periodical",
		"@id": `${origin}/journal#periodical`,
		name: journalName,
		url: `${origin}/journal`,
		publisher: {
			"@type": "Organization",
			name: journalPublisher,
			url: origin
		}
	};
	return {
		"@context": "https://schema.org",
		"@graph": [{
			"@type": "PublicationIssue",
			"@id": `${url}#issue`,
			name: `${issue.title} (${issue.year}) | BJPMR`,
			url,
			description: issue.description || void 0,
			issueNumber: issue.number,
			datePublished: issue.published_at || void 0,
			dateModified: issue.updated_at || void 0,
			image: issue.cover_image || void 0,
			inLanguage: "en",
			isPartOf: {
				"@type": "PublicationVolume",
				volumeNumber: issue.volume,
				isPartOf: periodical
			},
			encoding: issue.full_pdf ? {
				"@type": "MediaObject",
				contentUrl: issue.full_pdf,
				encodingFormat: "application/pdf"
			} : void 0,
			hasPart: (issue.articles || []).map((article) => ({
				"@type": "ScholarlyArticle",
				"@id": `${url}#article-${article.id}`,
				url: `${url}#article-${article.id}`,
				headline: article.title,
				name: article.title,
				articleSection: article.category,
				author: article.authors ? article.authors.split(",").map((name) => ({
					"@type": "Person",
					name: name.trim()
				})).filter((author) => author.name) : void 0,
				pageStart: article.page_start || void 0,
				pageEnd: article.page_end || void 0,
				datePublished: issue.published_at || void 0,
				isPartOf: { "@id": `${url}#issue` },
				encoding: article.pdf ? {
					"@type": "MediaObject",
					contentUrl: article.pdf,
					encodingFormat: "application/pdf"
				} : void 0
			}))
		}, {
			"@type": "BreadcrumbList",
			itemListElement: [{
				"@type": "ListItem",
				position: 1,
				name: "Journal",
				item: `${origin}/journal`
			}, {
				"@type": "ListItem",
				position: 2,
				name: `${issue.title} (${issue.year})`,
				item: url
			}]
		}]
	};
}
// app/components/journal/Cover.vue?vue&type=script&setup=true&lang.ts
var Cover_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Cover",
	__ssrInlineRender: true,
	props: {
		src: {},
		title: {},
		size: {}
	},
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			if (__props.src) _push(`<img${ssrRenderAttrs(mergeProps({
				src: __props.src,
				alt: `${__props.title} cover`,
				loading: "lazy",
				class: ["shrink-0 rounded-lg bg-ink-50 object-contain", __props.size === "sm" ? "h-20 w-[60px]" : "h-64 w-48 shadow-xl shadow-ink-900/10 sm:h-72 sm:w-56"]
			}, _attrs))}>`);
			else _push(`<div${ssrRenderAttrs(mergeProps({
				"aria-label": "Cover unavailable",
				class: ["flex shrink-0 items-center justify-center rounded-lg bg-ink-50 text-ink-300", __props.size === "sm" ? "h-20 w-[60px] text-lg" : "h-64 w-48 text-3xl sm:h-72 sm:w-56"]
			}, _attrs))}><i class="far fa-file-alt" aria-hidden="true"></i></div>`);
		};
	}
});
// app/components/journal/Cover.vue
var _sfc_setup$1 = Cover_vue_vue_type_script_setup_true_lang_default.setup;
Cover_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/journal/Cover.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var Cover_default = Object.assign(Cover_vue_vue_type_script_setup_true_lang_default, { __name: "JournalCover" });
// app/components/journal/PdfLink.vue?vue&type=script&setup=true&lang.ts
var PdfLink_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	inheritAttrs: false,
	__name: "PdfLink",
	__ssrInlineRender: true,
	props: {
		href: {},
		label: {},
		download: { type: Boolean },
		primary: { type: Boolean }
	},
	setup(__props) {
		const props = __props;
		const { $apiClientPub } = useNuxtApp();
		const loading = ref(false);
		const error = ref("");
		const buttonClasses = computed(() => props.primary ? "ui-btn-primary" : "ui-btn-outline");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<span${ssrRenderAttrs(mergeProps({ class: "inline-flex max-w-full flex-col items-start gap-1" }, _attrs))}>`);
			if (__props.download) _push(`<button${ssrRenderAttrs(mergeProps(_ctx.$attrs, {
				type: "button",
				class: unref(buttonClasses),
				disabled: unref(loading),
				"aria-busy": unref(loading),
				"aria-label": __props.label || "Download PDF"
			}))}><i class="${ssrRenderClass(unref(loading) ? "far fa-spinner animate-spin" : "far fa-download")}" aria-hidden="true"></i> ${ssrInterpolate(unref(loading) ? "Getting link…" : __props.label || "PDF")}</button>`);
			else {
				_push(`<a${ssrRenderAttrs(mergeProps(_ctx.$attrs, {
					href: __props.href,
					class: unref(buttonClasses),
					target: "_blank",
					rel: "noopener",
					"aria-label": __props.label || "View PDF"
				}))}>`);
				if (!__props.primary) _push(`<i class="far fa-eye" aria-hidden="true"></i>`);
				else _push(`<!---->`);
				_push(`${ssrInterpolate(__props.label || "PDF")}</a>`);
			}
			if (unref(error)) _push(`<span role="alert" class="max-w-64 text-xs text-red-700">${ssrInterpolate(unref(error))}</span>`);
			else _push(`<!---->`);
			_push(`</span>`);
		};
	}
});
// app/components/journal/PdfLink.vue
var _sfc_setup = PdfLink_vue_vue_type_script_setup_true_lang_default.setup;
PdfLink_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/journal/PdfLink.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var PdfLink_default = Object.assign(PdfLink_vue_vue_type_script_setup_true_lang_default, { __name: "JournalPdfLink" });

export { Cover_default as C, PdfLink_default as P, journalJsonLd as a, journalIssueSchema as b, journalName as c, journalDescription as d, journalSiteUrl as j };
//# sourceMappingURL=PdfLink-B9r8noMo.mjs.map
