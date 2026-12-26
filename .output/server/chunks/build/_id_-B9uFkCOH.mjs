import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { b as useRoute, u as useNuxtApp, d as useAsyncData, N as NuxtLink } from '../virtual/entry.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { v as defineComponent, w as withAsyncContext, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, a2 as createTextVNode, j as createVNode, u as unref, r as reactive, _ as ssrInterpolate, $ as includeBooleanAttr, Z as ssrRenderAttr, a0 as ssrLooseContain, a1 as ssrLooseEqual, ag as ssrRenderDynamicModel, a7 as ssrRenderClass, D as ref, X as useSSRContext } from '../_/vue.mjs';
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

// app/components/admin-setting/JournalForm.vue?vue&type=script&setup=true&lang.ts
var fileClass = "ui-input file:mr-3 file:cursor-pointer file:rounded-full file:border-0 file:bg-brand-50 file:px-4 file:py-1.5 file:text-xs file:font-bold file:text-brand-700";
var ctrlBtn = "flex size-9 items-center justify-center rounded-lg text-ink-700 transition-colors hover:bg-ink-50 hover:text-brand-700 disabled:opacity-30";
var dangerBtn = "inline-flex items-center gap-1.5 rounded-full border border-red-200 px-3 py-1.5 text-xs font-bold text-red-600 transition-colors hover:bg-red-50";
var JournalForm_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "JournalForm",
	__ssrInlineRender: true,
	props: { issue: {} },
	setup(__props) {
		const props = __props;
		const { $apiClient } = useNuxtApp();
		const form = reactive({
			volume: "",
			number: "",
			year: "",
			period: "",
			description: "",
			published_at: "",
			status: "Draft",
			is_current: false,
			...props.issue
		});
		let nextEditorKey = 0;
		const groups = ref([]);
		for (const article of props.issue?.articles || []) {
			let group = groups.value.find((item) => item.category === article.category);
			if (!group) {
				group = {
					key: nextEditorKey++,
					category: article.category,
					articles: []
				};
				groups.value.push(group);
			}
			group.articles.push({
				...article,
				editorKey: nextEditorKey++,
				pdfFile: null,
				remove_pdf: false
			});
		}
		const fields = [
			{
				key: "cover_image",
				label: "Cover image",
				accept: "image/jpeg,image/png,image/webp"
			},
			{
				key: "full_pdf",
				label: "Full issue PDF",
				accept: "application/pdf"
			},
			{
				key: "cover_pdf",
				label: "Cover PDF",
				accept: "application/pdf"
			},
			{
				key: "contents_pdf",
				label: "Contents PDF",
				accept: "application/pdf"
			},
			{
				key: "committee_pdf",
				label: "Editorial Board PDF",
				accept: "application/pdf"
			}
		];
		const removals = reactive({});
		const errors = ref({});
		const message = ref("");
		const saving = ref(false);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<form${ssrRenderAttrs(mergeProps({ class: "min-w-0 space-y-6" }, _attrs))}><p class="text-sm text-ink-600"><span class="font-bold text-red-600" aria-hidden="true">*</span> Required fields</p>`);
			if (unref(message)) _push(`<div role="alert" class="rounded-xl bg-brand-50 px-4 py-3 text-sm font-semibold text-brand-800">${ssrInterpolate(unref(message))}</div>`);
			else _push(`<!---->`);
			if (Object.keys(unref(errors)).length) {
				_push(`<ul role="alert" class="space-y-1 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700"><!--[-->`);
				ssrRenderList(unref(errors), (messages, key) => {
					_push(`<li><strong>${ssrInterpolate(key)}:</strong> ${ssrInterpolate(messages.join(" "))}</li>`);
				});
				_push(`<!--]--></ul>`);
			} else _push(`<!---->`);
			_push(`<fieldset${includeBooleanAttr(unref(saving)) ? " disabled" : ""} class="min-w-0 space-y-6"><section class="ui-card space-y-5 p-5 md:p-8"><h2 class="text-lg font-extrabold text-ink-900">Issue information</h2><div class="grid gap-4 sm:grid-cols-3"><label class="block min-w-0"><span class="ui-label">Volume <span class="text-red-600" aria-hidden="true">*</span></span><input${ssrRenderAttr("value", unref(form).volume)} class="ui-input" type="number" min="1" max="65535" required></label><label class="block min-w-0"><span class="ui-label">Issue number <span class="text-red-600" aria-hidden="true">*</span></span><input${ssrRenderAttr("value", unref(form).number)} class="ui-input" type="number" min="1" max="65535" required></label><label class="block min-w-0"><span class="ui-label">Year <span class="text-red-600" aria-hidden="true">*</span></span><input${ssrRenderAttr("value", unref(form).year)} class="ui-input" type="number" min="1900" max="9999" required></label></div><label class="block min-w-0"><span class="ui-label">Period (without year) <span class="text-red-600" aria-hidden="true">*</span></span><input${ssrRenderAttr("value", unref(form).period)} class="ui-input" maxlength="255" placeholder="January – June" required></label><label class="block min-w-0"><span class="ui-label">Description</span><textarea class="ui-input resize-y" rows="4" maxlength="20000">${ssrInterpolate(unref(form).description)}</textarea></label><div class="grid gap-4 sm:grid-cols-2"><label class="block min-w-0"><span class="ui-label">Status <span class="text-red-600" aria-hidden="true">*</span></span><select class="ui-input" required><option${includeBooleanAttr(Array.isArray(unref(form).status) ? ssrLooseContain(unref(form).status, null) : ssrLooseEqual(unref(form).status, null)) ? " selected" : ""}>Draft</option><option${includeBooleanAttr(Array.isArray(unref(form).status) ? ssrLooseContain(unref(form).status, null) : ssrLooseEqual(unref(form).status, null)) ? " selected" : ""}>Coming soon</option><option${includeBooleanAttr(Array.isArray(unref(form).status) ? ssrLooseContain(unref(form).status, null) : ssrLooseEqual(unref(form).status, null)) ? " selected" : ""}>Published</option></select></label><label class="block min-w-0"><span class="ui-label">Publication date <span class="text-red-600" aria-hidden="true">*</span></span><input${ssrRenderAttr("value", unref(form).published_at)} class="ui-input" type="date"${includeBooleanAttr(unref(form).status === "Published") ? " required" : ""} aria-describedby="publication-date-help"><span id="publication-date-help" class="mt-1 block text-xs text-ink-500">Required when status is Published.</span></label></div><label class="flex items-start gap-3 text-sm font-semibold text-ink-900"><input${ssrRenderDynamicModel("checkbox", unref(form).is_current, void 0)} type="checkbox" class="mt-0.5 size-4 shrink-0 accent-brand-600"${includeBooleanAttr(unref(form).status !== "Published") ? " disabled" : ""}> Pin as Current Issue </label><p class="text-sm text-ink-600"> Only published issues can be pinned. When no issue is pinned, the Current Issue section is hidden. Drafts are private; Coming soon issues appear in the public list. Published issues require a full PDF. </p><p class="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800"><i class="far fa-exclamation-triangle mt-0.5 shrink-0" aria-hidden="true"></i><span><strong>Warning:</strong> Saving this issue as Current Issue will automatically unpin the previously pinned issue. Only one issue can be pinned at a time. </span></p></section><section class="ui-card space-y-5 p-5 md:p-8"><h2 class="text-lg font-extrabold text-ink-900">Issue files</h2><p class="text-sm text-ink-600"> Cover: JPG, PNG or WebP, up to 5 MB. PDFs: up to 100 MB each. Leave a field empty to keep its current file. Total uploads per save: up to 500 MB. </p><!--[-->`);
			ssrRenderList(fields, (field) => {
				_push(`<div class="space-y-2 border-b border-ink-100 pb-4 last:border-0 last:pb-0"><label class="block min-w-0"><span class="ui-label">${ssrInterpolate(field.label)} <span class="text-xs font-normal text-ink-500">(Max ${ssrInterpolate(field.key === "cover_image" ? 5 : 100)} MB)</span>`);
				if (field.key === "full_pdf" && unref(form).status === "Published") _push(`<span class="text-red-600" aria-hidden="true">*</span>`);
				else _push(`<!---->`);
				_push(`</span><input class="${ssrRenderClass(fileClass)}"${ssrRenderAttr("accept", field.accept)} type="file"></label>`);
				if (unref(form)[field.key]) _push(`<div class="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm"><a${ssrRenderAttr("href", unref(form)[field.key])} target="_blank" rel="noopener" class="inline-flex items-center gap-2 font-semibold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800"><i class="far fa-eye" aria-hidden="true"></i> ${ssrInterpolate(field.key === "cover_image" ? "View uploaded image" : "View uploaded PDF")}</a><label class="flex items-center gap-2 font-semibold text-ink-900"><input${ssrRenderDynamicModel("checkbox", unref(removals)[field.key], void 0)} type="checkbox" class="size-4 accent-brand-600">Remove existing file </label></div>`);
				else _push(`<!---->`);
				_push(`</div>`);
			});
			_push(`<!--]--></section><section class="ui-card space-y-5 p-5 md:p-8"><h2 class="text-lg font-extrabold text-ink-900">Article categories</h2><p class="text-sm text-ink-600"> Create a category once, then add all its articles below. For example, add multiple titles under Original Articles. Use the arrows to reorder categories or articles. </p>`);
			if (!unref(groups).length) _push(`<p class="text-sm text-ink-500">No categories yet. Add a category to start entering articles.</p>`);
			else _push(`<!---->`);
			_push(`<datalist id="journal-category-suggestions"><option value="Editorial"></option><option value="Review Article"></option><option value="Original Articles"></option><option value="Case Report"></option><option value="Perspective"></option></datalist><!--[-->`);
			ssrRenderList(unref(groups), (group, groupIndex) => {
				_push(`<section class="overflow-hidden rounded-2xl border border-ink-100 bg-ink-50"><div class="space-y-3 border-b border-ink-100 bg-brand-50 p-4"><div class="flex flex-wrap items-center justify-between gap-3"><h3 class="font-extrabold text-ink-900"> Category ${ssrInterpolate(groupIndex + 1)} <span class="text-sm font-normal text-ink-600">· ${ssrInterpolate(group.articles.length)} articles</span></h3><div class="flex flex-wrap items-center gap-1.5"><button type="button" class="${ssrRenderClass(ctrlBtn)}"${includeBooleanAttr(groupIndex === 0) ? " disabled" : ""}${ssrRenderAttr("aria-label", `Move category ${groupIndex + 1} up`)}><i class="far fa-arrow-up"></i></button><button type="button" class="${ssrRenderClass(ctrlBtn)}"${includeBooleanAttr(groupIndex === unref(groups).length - 1) ? " disabled" : ""}${ssrRenderAttr("aria-label", `Move category ${groupIndex + 1} down`)}><i class="far fa-arrow-down"></i></button><button type="button" class="${ssrRenderClass(dangerBtn)}"><i class="far fa-trash"></i> Remove Category </button></div></div><label class="block min-w-0"><span class="ui-label">Category name <span class="text-red-600" aria-hidden="true">*</span></span><input${ssrRenderAttr("value", group.category)} class="ui-input" list="journal-category-suggestions" required maxlength="100" placeholder="e.g. Original Articles"></label></div><div class="space-y-4 p-3 sm:p-4">`);
				if (!group.articles.length) _push(`<p class="text-sm text-ink-500"> No articles in this category. Add an article or remove the empty category. </p>`);
				else _push(`<!---->`);
				_push(`<!--[-->`);
				ssrRenderList(group.articles, (article, index) => {
					_push(`<div class="space-y-4 rounded-2xl border border-ink-100 bg-white p-4"><div class="flex flex-wrap items-center justify-between gap-3"><h4 class="font-bold text-ink-900">Article ${ssrInterpolate(index + 1)}</h4><div class="flex flex-wrap items-center gap-1.5"><button type="button" class="${ssrRenderClass(ctrlBtn)}"${includeBooleanAttr(index === 0) ? " disabled" : ""}${ssrRenderAttr("aria-label", `Move article ${index + 1} up in ${group.category || "category"}`)}><i class="far fa-arrow-up"></i></button><button type="button" class="${ssrRenderClass(ctrlBtn)}"${includeBooleanAttr(index === group.articles.length - 1) ? " disabled" : ""}${ssrRenderAttr("aria-label", `Move article ${index + 1} down in ${group.category || "category"}`)}><i class="far fa-arrow-down"></i></button><button type="button" class="${ssrRenderClass(dangerBtn)}"><i class="far fa-trash"></i> Remove Article </button></div></div><label class="block min-w-0"><span class="ui-label">Title <span class="text-red-600" aria-hidden="true">*</span></span><input${ssrRenderAttr("value", article.title)} class="ui-input" required maxlength="1000"></label><label class="block min-w-0"><span class="ui-label">Authors</span><textarea class="ui-input resize-y" rows="2" maxlength="10000">${ssrInterpolate(article.authors)}</textarea></label><div class="grid gap-4 sm:grid-cols-2"><label class="block min-w-0"><span class="ui-label">First page</span><input${ssrRenderAttr("value", article.page_start)} class="ui-input" type="number" min="1" max="65535"></label><label class="block min-w-0"><span class="ui-label"> Last page `);
					if (article.page_start) _push(`<span class="text-red-600" aria-hidden="true">*</span>`);
					else _push(`<!---->`);
					_push(`</span><input${ssrRenderAttr("value", article.page_end)} class="ui-input" type="number"${ssrRenderAttr("min", article.page_start || 1)} max="65535"${includeBooleanAttr(!!article.page_start) ? " required" : ""}></label></div><label class="block min-w-0"><span class="ui-label">Article PDF <span class="text-xs font-normal text-ink-500">(Max 100 MB)</span></span><input class="${ssrRenderClass(fileClass)}" type="file" accept="application/pdf"></label>`);
					if (article.pdf) _push(`<div class="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm"><a${ssrRenderAttr("href", article.pdf)} target="_blank" rel="noopener" class="inline-flex items-center gap-2 font-semibold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800"><i class="far fa-eye" aria-hidden="true"></i>View uploaded PDF </a><label class="flex items-center gap-2 font-semibold text-ink-900"><input${ssrRenderDynamicModel("checkbox", article.remove_pdf, void 0)} type="checkbox" class="size-4 accent-brand-600">Remove existing article PDF </label></div>`);
					else _push(`<!---->`);
					_push(`</div>`);
				});
				_push(`<!--]--><button type="button" class="ui-btn-outline max-w-full flex-wrap text-center"><i class="far fa-plus"></i> Add Article`);
				if (group.category.trim()) _push(`<span class="break-all"> to ${ssrInterpolate(group.category)}</span>`);
				else _push(`<!---->`);
				_push(`</button></div></section>`);
			});
			_push(`<!--]--><div class="flex flex-wrap items-center justify-end gap-3"><button type="button" class="ui-btn-outline"><i class="far fa-plus"></i> Add Category</button></div></section><button class="ui-btn-primary w-full sm:w-auto" type="submit">${ssrInterpolate(unref(saving) ? "Saving…" : "Save Issue")}</button></fieldset></form>`);
		};
	}
});
// app/components/admin-setting/JournalForm.vue
var _sfc_setup$1 = JournalForm_vue_vue_type_script_setup_true_lang_default.setup;
JournalForm_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin-setting/JournalForm.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var JournalForm_default = Object.assign(JournalForm_vue_vue_type_script_setup_true_lang_default, { __name: "AdminSettingJournalForm" });
// app/pages/settings/journals/[id].vue?vue&type=script&setup=true&lang.ts
var _id__vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "[id]",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const route = useRoute();
		const { $apiClient } = useNuxtApp();
		const isNew = route.params.id === "add";
		const { data: issue, error, status, refresh } = ([__temp, __restore] = withAsyncContext(async () => useAsyncData(`admin-journal-${route.params.id}`, async () => isNew ? {} : (await $apiClient.get(`/admin/journals/${route.params.id}`)).data)), __temp = await __temp, __restore(), __temp);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full min-w-0 max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: isNew ? "Add Journal Issue" : "Edit Journal Issue",
				crumbs: [
					{
						label: "Admin",
						to: "/admin"
					},
					{
						label: "Settings",
						to: "/settings"
					},
					{
						label: "Journal Issues",
						to: "/settings/journals"
					},
					{ label: isNew ? "Add" : "Edit" }
				]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderNuxtLink(NuxtLink, {
						to: "/settings/journals",
						class: "ui-btn-outline"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`All Issues`);
							else return [createTextVNode("All Issues")];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(NuxtLink, {
						to: "/settings/journals",
						class: "ui-btn-outline"
					}, {
						default: withCtx(() => [createTextVNode("All Issues")]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			if (unref(status) === "pending") _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (unref(error)) _push(ssrRenderComponent(UiEmpty_default, {
				tone: "error",
				icon: "fa-exclamation-triangle",
				message: "Unable to load issue."
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<button type="button" class="ui-btn-outline"${_scopeId}>Retry</button>`);
					else return [createVNode("button", {
						type: "button",
						class: "ui-btn-outline",
						onClick: ($event) => unref(refresh)()
					}, "Retry", 8, ["onClick"])];
				}),
				_: 1
			}, _parent));
			else _push(ssrRenderComponent(JournalForm_default, { issue: unref(issue) }, null, _parent));
			_push(`</div>`);
		};
	}
});
// app/pages/settings/journals/[id].vue
var _sfc_setup = _id__vue_vue_type_script_setup_true_lang_default.setup;
_id__vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/settings/journals/[id].vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var _id__default = _id__vue_vue_type_script_setup_true_lang_default;

export { _id__default as default };
//# sourceMappingURL=_id_-B9uFkCOH.mjs.map
