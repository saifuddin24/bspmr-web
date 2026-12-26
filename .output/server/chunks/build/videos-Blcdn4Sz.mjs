import { u as useVideoStore } from './video-Bo0Kz760.mjs';
import { u as useNuxtApp } from '../virtual/entry.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, j as createVNode, u as unref, a2 as createTextVNode, _ as ssrInterpolate, Z as ssrRenderAttr, $ as includeBooleanAttr, a0 as ssrLooseContain, a1 as ssrLooseEqual, D as ref, X as useSSRContext } from '../_/vue.mjs';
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
import './nuxt-link-ssr-render-D8MenVSh.mjs';

// app/pages/my-activities/videos/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	setup(__props) {
		const videoStore = useVideoStore();
		const { $swal } = useNuxtApp();
		const successMessage = ref("");
		const errorMessage = ref("");
		const isModalOpen = ref(false);
		const editForm = ref({
			id: null,
			title: "",
			link: "",
			thumbnail: "",
			description: "",
			available_for: ""
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Videos",
				crumbs: [
					{
						label: "Dashboard",
						to: "/dashboard"
					},
					{
						label: "My Activities",
						to: "/my-activities"
					},
					{ label: "Videos" }
				]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(BackButton_default, null, null, _parent, _scopeId));
						_push(`<button type="button" class="ui-btn-primary"${_scopeId}><i class="far fa-plus"${_scopeId}></i> Add </button>`);
					} else return [createVNode(BackButton_default), createVNode("button", {
						type: "button",
						class: "ui-btn-primary",
						onClick: ($event) => isModalOpen.value = !unref(isModalOpen)
					}, [createVNode("i", { class: "far fa-plus" }), createTextVNode(" Add ")], 8, ["onClick"])];
				}),
				_: 1
			}, _parent));
			if (unref(successMessage) || unref(errorMessage)) {
				_push(`<div class="space-y-2">`);
				if (unref(successMessage)) _push(`<p class="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-semibold text-green-700">${ssrInterpolate(unref(successMessage))}</p>`);
				else _push(`<!---->`);
				if (unref(errorMessage)) _push(`<p class="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">${ssrInterpolate(unref(errorMessage))}</p>`);
				else _push(`<!---->`);
				_push(`</div>`);
			} else _push(`<!---->`);
			if (unref(videoStore).loading) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (unref(videoStore).error) _push(ssrRenderComponent(UiEmpty_default, {
				tone: "error",
				message: unref(videoStore).error
			}, null, _parent));
			else if (unref(videoStore).videos.length > 0) {
				_push(`<div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"><!--[-->`);
				ssrRenderList(unref(videoStore).videos, (video) => {
					_push(`<article class="ui-card flex flex-col overflow-hidden">`);
					if (video.thumbnail) _push(`<img${ssrRenderAttr("src", video.thumbnail)} alt="Thumbnail" class="aspect-video w-full object-cover">`);
					else _push(`<div class="flex aspect-video w-full items-center justify-center bg-ink-100 text-3xl text-ink-300"><i class="far fa-video"></i></div>`);
					_push(`<div class="flex flex-1 flex-col gap-3 p-5"><dl class="min-w-0 flex-1 space-y-1.5 text-sm text-ink-700"><div><dt class="mr-1 inline font-bold text-ink-900">Title:</dt><dd class="inline break-words">${ssrInterpolate(video.title || "N/A")}</dd></div><div><dt class="mr-1 inline font-bold text-ink-900">Description:</dt><dd class="inline break-words">${ssrInterpolate(video.description || "N/A")}</dd></div><div><dt class="mr-1 inline font-bold text-ink-900">Link:</dt><dd class="inline break-all">`);
					if (video.link) _push(`<a${ssrRenderAttr("href", video.link)} target="_blank" rel="noopener" class="font-semibold text-brand-700 hover:underline">${ssrInterpolate(video.link)}</a>`);
					else _push(`<span>N/A</span>`);
					_push(`</dd></div><div><dt class="mr-1 inline font-bold text-ink-900">Visible To:</dt><dd class="inline">${ssrInterpolate(video.available_for)}</dd></div></dl><div class="flex gap-2 border-t border-ink-100 pt-3"><button type="button" class="ui-btn-outline flex-1 !py-2"><i class="far fa-edit"></i> Edit </button><button type="button" class="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-red-200 bg-red-50 px-5 py-2 text-sm font-bold text-red-700 transition-colors hover:bg-red-600 hover:text-white"><i class="far fa-trash"></i> Delete </button></div></div></article>`);
				});
				_push(`<!--]--></div>`);
			} else _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-video",
				message: "No videos found"
			}, null, _parent));
			if (unref(isModalOpen)) {
				_push(`<div class="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/60 p-4 backdrop-blur-xs"><form class="max-h-full w-full max-w-md space-y-4 overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl md:p-8"><h2 class="text-xl font-extrabold text-ink-900">Create / Update Form</h2><input${ssrRenderAttr("value", unref(editForm).title)} type="text" placeholder="Title" aria-label="Title" class="ui-input"><input${ssrRenderAttr("value", unref(editForm).link)} type="url" placeholder="Youtube Link" aria-label="Youtube Link" class="ui-input">`);
				if (unref(editForm).thumbnail) _push(`<img${ssrRenderAttr("src", unref(editForm).thumbnail)} alt="Thumbnail" class="aspect-video w-full rounded-xl object-cover">`);
				else _push(`<!---->`);
				_push(`<input type="file" aria-label="Thumbnail" class="ui-input file:mr-3 file:rounded-full file:border-0 file:bg-brand-50 file:px-3 file:py-1 file:text-xs file:font-bold file:text-brand-700"><textarea placeholder="Description" aria-label="Description" rows="3" class="ui-input">${ssrInterpolate(unref(editForm).description)}</textarea><select class="ui-input" aria-label="Available For" required><option value=""${includeBooleanAttr(Array.isArray(unref(editForm).available_for) ? ssrLooseContain(unref(editForm).available_for, "") : ssrLooseEqual(unref(editForm).available_for, "")) ? " selected" : ""}>--Available For--</option><option value="Public"${includeBooleanAttr(Array.isArray(unref(editForm).available_for) ? ssrLooseContain(unref(editForm).available_for, "Public") : ssrLooseEqual(unref(editForm).available_for, "Public")) ? " selected" : ""}>Public</option><option value="Member"${includeBooleanAttr(Array.isArray(unref(editForm).available_for) ? ssrLooseContain(unref(editForm).available_for, "Member") : ssrLooseEqual(unref(editForm).available_for, "Member")) ? " selected" : ""}>Member</option></select><div class="flex justify-end gap-3 pt-2"><button class="ui-btn-outline" type="button">Cancel</button><button class="ui-btn-primary" type="submit">Save</button></div></form></div>`);
			} else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
// app/pages/my-activities/videos/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/my-activities/videos/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var videos_default = index_vue_vue_type_script_setup_true_lang_default;

export { videos_default as default };
//# sourceMappingURL=videos-Blcdn4Sz.mjs.map
