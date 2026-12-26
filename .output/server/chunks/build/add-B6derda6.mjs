import { a as useRouter } from '../virtual/entry.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { u as useArticleStore } from './article-MyIinfhn.mjs';
import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, j as createVNode, u as unref, Z as ssrRenderAttr, _ as ssrInterpolate, $ as includeBooleanAttr, D as ref, X as useSSRContext } from '../_/vue.mjs';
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

// app/components/my-article/Form.vue?vue&type=script&setup=true&lang.ts
var Form_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Form",
	__ssrInlineRender: true,
	props: { onSuccess: {
		type: Function,
		required: true
	} },
	setup(__props) {
		useArticleStore();
		const title = ref("");
		const description = ref("");
		const tags = ref("");
		const errors = ref(null);
		const loading = ref(false);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "ui-card space-y-5 p-5 md:p-8" }, _attrs))}><div><label for="title" class="ui-label">Title</label><input id="title"${ssrRenderAttr("value", unref(title))} type="text" class="ui-input" placeholder="Enter article title">`);
			if (unref(errors)?.title) _push(`<p class="mt-1.5 text-sm text-red-600">${ssrInterpolate(unref(errors).title[0])}</p>`);
			else _push(`<!---->`);
			_push(`</div><div><label for="description" class="ui-label">Description</label><textarea id="description" class="ui-input" placeholder="Enter article description" rows="5">${ssrInterpolate(unref(description))}</textarea>`);
			if (unref(errors)?.description) _push(`<p class="mt-1.5 text-sm text-red-600">${ssrInterpolate(unref(errors).description[0])}</p>`);
			else _push(`<!---->`);
			_push(`</div><div><label for="tags" class="ui-label">Tags (comma separated)</label><input id="tags"${ssrRenderAttr("value", unref(tags))} type="text" class="ui-input" placeholder="e.g. Medicine, Rehab, Exercise">`);
			if (unref(errors)?.tags) _push(`<p class="mt-1.5 text-sm text-red-600">${ssrInterpolate(unref(errors).tags[0])}</p>`);
			else _push(`<!---->`);
			_push(`</div><div><label for="file" class="ui-label">Attachment File (PDF/DOCX, Max: 100MB)</label><input id="file" type="file" accept=".pdf,.docx" class="ui-input file:mr-3 file:rounded-full file:border-0 file:bg-brand-50 file:px-3 file:py-1 file:text-xs file:font-bold file:text-brand-700">`);
			if (unref(errors)?.file) _push(`<p class="mt-1.5 text-sm text-red-600">${ssrInterpolate(unref(errors).file[0])}</p>`);
			else _push(`<!---->`);
			_push(`</div><div class="flex justify-end pt-2"><button class="ui-btn-primary"${includeBooleanAttr(unref(loading)) ? " disabled" : ""}>`);
			if (unref(loading)) _push(`<span>Saving...</span>`);
			else _push(`<span>Save Article</span>`);
			_push(`</button></div>`);
			if (unref(errors) && typeof unref(errors) === "string") _push(`<div class="text-center text-sm text-red-600">${ssrInterpolate(unref(errors))}</div>`);
			else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
// app/components/my-article/Form.vue
var _sfc_setup$1 = Form_vue_vue_type_script_setup_true_lang_default.setup;
Form_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/my-article/Form.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var Form_default = Object.assign(Form_vue_vue_type_script_setup_true_lang_default, { __name: "MyArticleForm" });
// app/pages/my-articles/add.vue?vue&type=script&setup=true&lang.ts
var add_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "add",
	__ssrInlineRender: true,
	setup(__props) {
		const router = useRouter();
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-4xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Create New Article",
				crumbs: [
					{
						label: "Dashboard",
						to: "/dashboard"
					},
					{
						label: "My Articles",
						to: "/my-articles"
					},
					{ label: "Add" }
				]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(BackButton_default, null, null, _parent, _scopeId));
					else return [createVNode(BackButton_default)];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Form_default, { "on-success": () => unref(router).push("/my-articles") }, null, _parent));
			_push(`</div>`);
		};
	}
});
// app/pages/my-articles/add.vue
var _sfc_setup = add_vue_vue_type_script_setup_true_lang_default.setup;
add_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/my-articles/add.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var add_default = add_vue_vue_type_script_setup_true_lang_default;

export { add_default as default };
//# sourceMappingURL=add-B6derda6.mjs.map
