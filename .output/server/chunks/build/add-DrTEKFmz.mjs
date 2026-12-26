import { a as useRouter } from '../virtual/entry.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { u as useResearchStore } from './research-F2Zb8r2q.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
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

// app/components/my-research/Form.vue?vue&type=script&setup=true&lang.ts
var Form_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Form",
	__ssrInlineRender: true,
	props: { onSuccess: {
		type: Function,
		required: true
	} },
	setup(__props) {
		useResearchStore();
		const title = ref("");
		const description = ref("");
		const tags = ref("");
		const category = ref("");
		const errors = ref(null);
		const loading = ref(false);
		const where_publish = ref("");
		const published_at = ref("");
		const reference_link = ref("");
		const categoryList = ref([]);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "ui-card space-y-5 p-5 md:p-8" }, _attrs))}><div><label for="r-title" class="ui-label">Title</label><input id="r-title"${ssrRenderAttr("value", unref(title))} class="ui-input" type="text" placeholder="Enter research title">`);
			if (unref(errors)?.title) _push(`<p class="mt-1.5 text-sm text-red-600">${ssrInterpolate(unref(errors).title[0])}</p>`);
			else _push(`<!---->`);
			_push(`</div><div><label for="r-desc" class="ui-label">Description</label><textarea id="r-desc" class="ui-input" rows="5" placeholder="Write details here...">${ssrInterpolate(unref(description))}</textarea>`);
			if (unref(errors)?.description) _push(`<p class="mt-1.5 text-sm text-red-600">${ssrInterpolate(unref(errors).description[0])}</p>`);
			else _push(`<!---->`);
			_push(`</div><div><label for="r-tags" class="ui-label">Tags (comma separated)</label><input id="r-tags"${ssrRenderAttr("value", unref(tags))} class="ui-input" type="text" placeholder="e.g. Medicine, Therapy">`);
			if (unref(errors)?.tags) _push(`<p class="mt-1.5 text-sm text-red-600">${ssrInterpolate(unref(errors).tags[0])}</p>`);
			else _push(`<!---->`);
			_push(`</div><div><label for="r-category" class="ui-label">Category</label><input id="r-category"${ssrRenderAttr("value", unref(category))} list="research-categories" class="ui-input" type="text" placeholder="Enter or select category">`);
			if (unref(categoryList).length) {
				_push(`<datalist id="research-categories"><!--[-->`);
				ssrRenderList(unref(categoryList), (cat) => {
					_push(`<option${ssrRenderAttr("value", cat)}></option>`);
				});
				_push(`<!--]--></datalist>`);
			} else _push(`<!---->`);
			if (unref(errors)?.category) _push(`<p class="mt-1.5 text-sm text-red-600">${ssrInterpolate(unref(errors).category[0])}</p>`);
			else _push(`<!---->`);
			_push(`</div><div class="grid gap-5 border-t border-ink-100 pt-5 md:grid-cols-2"><div><label for="r-where" class="ui-label">Where Published</label><input id="r-where"${ssrRenderAttr("value", unref(where_publish))} class="ui-input" type="text" placeholder="e.g. BMRC, WHO, Journal of Rehab"></div><div><label for="r-pubat" class="ui-label">Published At (Date)</label><input id="r-pubat"${ssrRenderAttr("value", unref(published_at))} class="ui-input" type="datetime-local"></div><div class="md:col-span-2"><label for="r-ref" class="ui-label">Reference Link (optional)</label><input id="r-ref"${ssrRenderAttr("value", unref(reference_link))} class="ui-input" type="url" placeholder="https://your-journal.org/link"></div></div><div><label for="r-file" class="ui-label">Attachment File (PDF/DOCX)</label><input id="r-file" class="ui-input file:mr-3 file:rounded-full file:border-0 file:bg-brand-50 file:px-3 file:py-1 file:text-xs file:font-bold file:text-brand-700" type="file" accept=".pdf,.doc,.docx">`);
			if (unref(errors)?.file) _push(`<p class="mt-1.5 text-sm text-red-600">${ssrInterpolate(unref(errors).file[0])}</p>`);
			else _push(`<!---->`);
			_push(`</div><div class="flex justify-end pt-2"><button class="ui-btn-primary"${includeBooleanAttr(unref(loading)) ? " disabled" : ""}>`);
			if (unref(loading)) _push(`<span>Saving...</span>`);
			else _push(`<span>Save Research</span>`);
			_push(`</button></div>`);
			if (unref(errors) && typeof unref(errors) === "string") _push(`<div class="text-center text-sm text-red-600">${ssrInterpolate(unref(errors))}</div>`);
			else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
// app/components/my-research/Form.vue
var _sfc_setup$1 = Form_vue_vue_type_script_setup_true_lang_default.setup;
Form_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/my-research/Form.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var Form_default = Object.assign(Form_vue_vue_type_script_setup_true_lang_default, { __name: "MyResearchForm" });
// app/pages/my-activities/researches/add.vue?vue&type=script&setup=true&lang.ts
var add_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "add",
	__ssrInlineRender: true,
	setup(__props) {
		const router = useRouter();
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-4xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Create New Research",
				crumbs: [
					{
						label: "Dashboard",
						to: "/dashboard"
					},
					{
						label: "My Activities",
						to: "/my-activities"
					},
					{
						label: "Researches",
						to: "/my-activities/researches"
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
			_push(ssrRenderComponent(Form_default, { "on-success": () => unref(router).push("/my-activities/researches") }, null, _parent));
			_push(`</div>`);
		};
	}
});
// app/pages/my-activities/researches/add.vue
var _sfc_setup = add_vue_vue_type_script_setup_true_lang_default.setup;
add_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/my-activities/researches/add.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var add_default = add_vue_vue_type_script_setup_true_lang_default;

export { add_default as default };
//# sourceMappingURL=add-DrTEKFmz.mjs.map
