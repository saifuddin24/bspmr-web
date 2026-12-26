import { b as useRoute, a as useRouter } from '../virtual/entry.mjs';
import { u as useArticleStore } from './article-MyIinfhn.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, j as createVNode, Z as ssrRenderAttr, u as unref, $ as includeBooleanAttr, _ as ssrInterpolate, D as ref, X as useSSRContext } from '../_/vue.mjs';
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

// app/pages/my-articles/[id]/edit.vue?vue&type=script&setup=true&lang.ts
var edit_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "edit",
	__ssrInlineRender: true,
	setup(__props) {
		useRoute();
		useRouter();
		const articleStore = useArticleStore();
		const title = ref("");
		const description = ref("");
		const tags = ref("");
		const errors = ref(null);
		const loading = ref(false);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-4xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Edit Article",
				crumbs: [
					{
						label: "Dashboard",
						to: "/dashboard"
					},
					{
						label: "My Articles",
						to: "/my-articles"
					},
					{ label: "Edit" }
				]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(BackButton_default, null, null, _parent, _scopeId));
					else return [createVNode(BackButton_default)];
				}),
				_: 1
			}, _parent));
			_push(`<div class="ui-card space-y-5 p-5 md:p-8"><div><label for="title" class="ui-label">Title</label><input id="title"${ssrRenderAttr("value", unref(title))} type="text" class="ui-input" placeholder="Enter article title"${includeBooleanAttr(unref(loading)) ? " disabled" : ""}>`);
			if (unref(errors)?.title) _push(`<p class="mt-1.5 text-sm text-red-600">${ssrInterpolate(unref(errors).title[0])}</p>`);
			else _push(`<!---->`);
			_push(`</div><div><label for="description" class="ui-label">Description</label><textarea id="description" class="ui-input" placeholder="Enter article description" rows="5"${includeBooleanAttr(unref(loading)) ? " disabled" : ""}>${ssrInterpolate(unref(description))}</textarea>`);
			if (unref(errors)?.description) _push(`<p class="mt-1.5 text-sm text-red-600">${ssrInterpolate(unref(errors).description[0])}</p>`);
			else _push(`<!---->`);
			_push(`</div><div><label for="tags" class="ui-label">Tags (comma separated)</label><input id="tags"${ssrRenderAttr("value", unref(tags))} type="text" class="ui-input" placeholder="e.g. Medicine, Rehab, Exercise"${includeBooleanAttr(unref(loading)) ? " disabled" : ""}>`);
			if (unref(errors)?.tags) _push(`<p class="mt-1.5 text-sm text-red-600">${ssrInterpolate(unref(errors).tags[0])}</p>`);
			else _push(`<!---->`);
			_push(`</div><div class="grid gap-5 md:grid-cols-2"><div><p class="ui-label">Current Attachment</p>`);
			if (unref(articleStore)?.article?.file) _push(`<div class="flex items-center gap-4"><span class="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-xl text-brand-600"><i class="far fa-file-alt"></i></span><div><a${ssrRenderAttr("href", unref(articleStore)?.article?.file)} target="_blank" rel="noopener" class="inline-flex items-center gap-2 text-sm font-bold text-brand-700 hover:underline"> Download File <i class="far fa-external-link-alt text-xs"></i></a><p class="mt-0.5 text-xs text-ink-600">Click to view/download</p></div></div>`);
			else _push(`<p class="text-sm font-semibold text-red-600">Attachment not found</p>`);
			_push(`</div><div><label for="file" class="ui-label"> Upload Attachment <span class="text-xs font-normal text-ink-600">(Max Size: 10 mb)</span></label><input id="file" type="file" class="ui-input file:mr-3 file:rounded-full file:border-0 file:bg-brand-50 file:px-3 file:py-1 file:text-xs file:font-bold file:text-brand-700"${includeBooleanAttr(unref(loading)) ? " disabled" : ""}></div></div><div class="flex justify-end pt-2"><button class="ui-btn-primary"${includeBooleanAttr(unref(loading)) ? " disabled" : ""}>`);
			if (unref(loading)) _push(`<span>Updating...</span>`);
			else _push(`<span>Update Article</span>`);
			_push(`</button></div>`);
			if (unref(errors) && typeof unref(errors) === "string") _push(`<div class="text-center text-sm text-red-600">${ssrInterpolate(unref(errors))}</div>`);
			else _push(`<!---->`);
			_push(`</div></div>`);
		};
	}
});
// app/pages/my-articles/[id]/edit.vue
var _sfc_setup = edit_vue_vue_type_script_setup_true_lang_default.setup;
edit_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/my-articles/[id]/edit.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var edit_default = edit_vue_vue_type_script_setup_true_lang_default;

export { edit_default as default };
//# sourceMappingURL=edit-BTyZNCPt.mjs.map
