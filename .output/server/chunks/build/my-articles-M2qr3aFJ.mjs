import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { u as useArticleStore } from './article-MyIinfhn.mjs';
import { d as useAsyncData, N as NuxtLink } from '../virtual/entry.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { S as StatusBadge_default } from './StatusBadge-rFn6CVT_.mjs';
import { v as defineComponent, w as withAsyncContext, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, j as createVNode, a2 as createTextVNode, u as unref, _ as ssrInterpolate, D as ref, Z as ssrRenderAttr, X as useSSRContext } from '../_/vue.mjs';
import 'pinia';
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
import 'unhead/utils';
import 'axios';

// app/components/my-article/Attachment.vue?vue&type=script&setup=true&lang.ts
var Attachment_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Attachment",
	__ssrInlineRender: true,
	props: {
		file: {},
		fileName: {}
	},
	emits: ["pick"],
	setup(__props, { emit: __emit }) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "flex flex-wrap items-center gap-2" }, _attrs))}>`);
			if (__props.file) _push(`<!--[--><a${ssrRenderAttr("href", __props.file)} target="_blank" rel="noopener" class="inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 hover:underline"><i class="far fa-file-alt"></i> View File </a><button type="button" class="rounded-full border border-ink-200 bg-white px-3 py-1 text-xs font-bold text-ink-900 transition-colors hover:border-ink-900"> Replace </button><!--]-->`);
			else {
				_push(`<!--[--><button type="button" class="inline-flex items-center gap-1.5 rounded-full bg-brand-600 px-3 py-1 text-xs font-bold text-white transition-colors hover:bg-brand-700"><i class="far fa-paperclip"></i> Attachment </button>`);
				if (__props.fileName) _push(`<span class="text-xs text-ink-600">${ssrInterpolate(__props.fileName)}</span>`);
				else _push(`<!---->`);
				_push(`<!--]-->`);
			}
			_push(`</div>`);
		};
	}
});
// app/components/my-article/Attachment.vue
var _sfc_setup$1 = Attachment_vue_vue_type_script_setup_true_lang_default.setup;
Attachment_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/my-article/Attachment.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var Attachment_default = Object.assign(Attachment_vue_vue_type_script_setup_true_lang_default, { __name: "MyArticleAttachment" });
// app/pages/my-articles/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const articleStore = useArticleStore();
		const { data } = ([__temp, __restore] = withAsyncContext(async () => useAsyncData("my-articles", async () => {
			return await articleStore.fetchMyArticles() ?? [];
		})), __temp = await __temp, __restore(), __temp);
		if (Array.isArray(data)) articleStore.articles = data;
		const fileInput = ref(null);
		const selectedArticleId = ref(null);
		const selectedFileName = ref(null);
		const triggerFileInput = (articleId) => {
			selectedArticleId.value = articleId;
			fileInput.value?.click();
		};
		const fmtDate = (d) => new Date(d).toLocaleDateString("en-GB");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "My Articles",
				crumbs: [{
					label: "Dashboard",
					to: "/dashboard"
				}, { label: "My Articles" }]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderNuxtLink(NuxtLink, {
						to: "/my-articles/add",
						class: "ui-btn-primary"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-plus"${_scopeId}></i> Add New Article `);
							else return [createVNode("i", { class: "far fa-plus" }), createTextVNode(" Add New Article ")];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(NuxtLink, {
						to: "/my-articles/add",
						class: "ui-btn-primary"
					}, {
						default: withCtx(() => [createVNode("i", { class: "far fa-plus" }), createTextVNode(" Add New Article ")]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(`<input type="file" accept=".pdf, .docx, .doc" class="hidden">`);
			if (unref(articleStore).loading) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (unref(articleStore).error) _push(ssrRenderComponent(UiEmpty_default, {
				tone: "error",
				message: unref(articleStore).error
			}, null, _parent));
			else if (!unref(articleStore).articles.length) _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-newspaper",
				message: "No articles found"
			}, null, _parent));
			else {
				_push(`<!--[--><div class="ui-card hidden overflow-x-auto md:block"><table class="min-w-full text-left text-sm"><thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600"><tr><th class="px-4 py-3">#</th><th class="px-4 py-3">Title</th><th class="px-4 py-3">Tags</th><th class="px-4 py-3">Status</th><th class="px-4 py-3">Created At</th><th class="px-4 py-3">Attachment</th><th class="px-4 py-3">Actions</th></tr></thead><tbody><!--[-->`);
				ssrRenderList(unref(articleStore).articles, (article, index) => {
					_push(`<tr class="border-t border-ink-100 align-top hover:bg-ink-50"><td class="px-4 py-3 text-ink-600">${ssrInterpolate(index + 1)}</td><td class="max-w-xs px-4 py-3 font-semibold text-ink-900">${ssrInterpolate(article.title)}</td><td class="px-4 py-3"><div class="flex flex-wrap gap-1"><!--[-->`);
					ssrRenderList(article.tags, (tag, idx) => {
						_push(`<span class="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700">${ssrInterpolate(tag)}</span>`);
					});
					_push(`<!--]--></div></td><td class="px-4 py-3">`);
					_push(ssrRenderComponent(StatusBadge_default, { status: article.status }, null, _parent));
					_push(`</td><td class="whitespace-nowrap px-4 py-3 text-ink-700">${ssrInterpolate(fmtDate(article.created_at))}</td><td class="px-4 py-3">`);
					_push(ssrRenderComponent(Attachment_default, {
						file: article.file,
						"file-name": unref(selectedFileName),
						onPick: ($event) => triggerFileInput(article.id)
					}, null, _parent));
					_push(`</td><td class="px-4 py-3"><div class="flex gap-2">`);
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/my-articles/${article.id}/show`,
						class: "flex size-9 items-center justify-center rounded-full border border-ink-200 text-ink-900 transition-colors hover:border-brand-600 hover:text-brand-600",
						title: "View",
						"aria-label": "View"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-eye"${_scopeId}></i>`);
							else return [createVNode("i", { class: "far fa-eye" })];
						}),
						_: 2
					}, _parent));
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/my-articles/${article.id}/edit`,
						class: "flex size-9 items-center justify-center rounded-full border border-ink-200 text-ink-900 transition-colors hover:border-brand-600 hover:text-brand-600",
						title: "Edit",
						"aria-label": "Edit"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-edit"${_scopeId}></i>`);
							else return [createVNode("i", { class: "far fa-edit" })];
						}),
						_: 2
					}, _parent));
					_push(`</div></td></tr>`);
				});
				_push(`<!--]--></tbody></table></div><ul class="space-y-3 md:hidden"><!--[-->`);
				ssrRenderList(unref(articleStore).articles, (article) => {
					_push(`<li class="ui-card space-y-3 p-4"><div class="flex items-start justify-between gap-3"><p class="min-w-0 break-words font-extrabold text-ink-900">${ssrInterpolate(article.title)}</p>`);
					_push(ssrRenderComponent(StatusBadge_default, {
						status: article.status,
						class: "shrink-0"
					}, null, _parent));
					_push(`</div><p class="text-xs text-ink-600">${ssrInterpolate(fmtDate(article.created_at))}</p>`);
					if (article.tags?.length) {
						_push(`<div class="flex flex-wrap gap-1"><!--[-->`);
						ssrRenderList(article.tags, (tag, idx) => {
							_push(`<span class="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700">${ssrInterpolate(tag)}</span>`);
						});
						_push(`<!--]--></div>`);
					} else _push(`<!---->`);
					_push(ssrRenderComponent(Attachment_default, {
						file: article.file,
						"file-name": unref(selectedFileName),
						onPick: ($event) => triggerFileInput(article.id)
					}, null, _parent));
					_push(`<div class="flex gap-2 border-t border-ink-100 pt-3">`);
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/my-articles/${article.id}/show`,
						class: "ui-btn-outline flex-1 !py-2"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-eye"${_scopeId}></i> View `);
							else return [createVNode("i", { class: "far fa-eye" }), createTextVNode(" View ")];
						}),
						_: 2
					}, _parent));
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/my-articles/${article.id}/edit`,
						class: "ui-btn-outline flex-1 !py-2"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-edit"${_scopeId}></i> Edit `);
							else return [createVNode("i", { class: "far fa-edit" }), createTextVNode(" Edit ")];
						}),
						_: 2
					}, _parent));
					_push(`</div></li>`);
				});
				_push(`<!--]--></ul><!--]-->`);
			}
			_push(`</div>`);
		};
	}
});
// app/pages/my-articles/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/my-articles/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var my_articles_default = index_vue_vue_type_script_setup_true_lang_default;

export { my_articles_default as default };
//# sourceMappingURL=my-articles-M2qr3aFJ.mjs.map
