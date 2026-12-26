import { u as useConferenceAdmin } from './useConferenceAdmin-CX2IG5gg.mjs';
import { u as useNuxtApp } from '../virtual/entry.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { H as Head_default } from './Head-BFc3ch5a.mjs';
import { F as Field_default } from './Field-B5UEEx2S.mjs';
import { I as ImageUpload_default } from './ImageUpload-Dx9DGjDp.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { v as defineComponent, n as inject, r as reactive, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, Z as ssrRenderAttr, u as unref, ac as withDirectives, j as createVNode, ae as vModelText, _ as ssrInterpolate, a7 as ssrRenderClass, $ as includeBooleanAttr, D as ref, X as useSSRContext } from '../_/vue.mjs';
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
import './UiPanelHead-DC94gYEF.mjs';
import './nuxt-link-ssr-render-D8MenVSh.mjs';
import './LaravelErrors-DQXplzNm.mjs';

// app/pages/conference-admin/[id]/journal.vue?vue&type=script&setup=true&lang.ts
var journal_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "journal",
	__ssrInlineRender: true,
	setup(__props) {
		const conference = inject("conference");
		inject("reloadConference");
		const { imageUrl} = useConferenceAdmin();
		const { $swal } = useNuxtApp();
		const saved = conference.value.content || {};
		const form = reactive({
			name: "",
			short_name: "",
			tagline: "",
			about: "",
			latest_issue: "",
			call_for_papers: "",
			submit_url: "",
			email: "",
			website: "",
			qr_image: null,
			cover_image: null,
			...saved.journal ?? {},
			features: (saved.journal?.features ?? []).join("\n"),
			article_types: (saved.journal?.article_types ?? []).join("\n"),
			issue_contents: [...saved.journal?.issue_contents ?? []],
			editors: (saved.journal?.editors ?? []).map((e) => ({
				photo: null,
				...e
			}))
		});
		const uploadingIndex = ref(null);
		const initialsOf = (name) => name.replace(/^(prof|dr|md)\.?\s+/gi, "").trim().split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase() ?? "").join("");
		const saving = ref(false);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-5xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(Head_default, {
				title: "Journal page",
				subtitle: "Journal details and editorial board shown on the public conference website."
			}, null, _parent));
			_push(`<form class="space-y-6"><section class="ui-card space-y-5 p-5 md:p-8"><h2 class="text-lg font-extrabold text-ink-900">Journal page</h2><div class="grid gap-4 md:grid-cols-2">`);
			_push(ssrRenderComponent(Field_default, {
				label: "Journal name",
				class: "md:col-span-2"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<input${ssrRenderAttr("value", unref(form).name)} class="ui-input"${_scopeId}>`);
					else return [withDirectives(createVNode("input", {
						"onUpdate:modelValue": ($event) => unref(form).name = $event,
						class: "ui-input"
					}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).name]])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Field_default, { label: "Short name" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<input${ssrRenderAttr("value", unref(form).short_name)} class="ui-input" placeholder="BJPMR"${_scopeId}>`);
					else return [withDirectives(createVNode("input", {
						"onUpdate:modelValue": ($event) => unref(form).short_name = $event,
						class: "ui-input",
						placeholder: "BJPMR"
					}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).short_name]])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Field_default, { label: "Latest issue" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<input${ssrRenderAttr("value", unref(form).latest_issue)} class="ui-input" placeholder="Volume 2 · Issue 1 · January–June 2026"${_scopeId}>`);
					else return [withDirectives(createVNode("input", {
						"onUpdate:modelValue": ($event) => unref(form).latest_issue = $event,
						class: "ui-input",
						placeholder: "Volume 2 · Issue 1 · January–June 2026"
					}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).latest_issue]])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Field_default, {
				label: "Tagline",
				class: "md:col-span-2"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<input${ssrRenderAttr("value", unref(form).tagline)} class="ui-input"${_scopeId}>`);
					else return [withDirectives(createVNode("input", {
						"onUpdate:modelValue": ($event) => unref(form).tagline = $event,
						class: "ui-input"
					}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).tagline]])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Field_default, {
				label: "About the journal",
				class: "md:col-span-2"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<textarea rows="4" class="ui-input"${_scopeId}>${ssrInterpolate(unref(form).about)}</textarea>`);
					else return [withDirectives(createVNode("textarea", {
						"onUpdate:modelValue": ($event) => unref(form).about = $event,
						rows: "4",
						class: "ui-input"
					}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).about]])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Field_default, {
				label: "Key features",
				hint: "One per line"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<textarea rows="4" class="ui-input"${_scopeId}>${ssrInterpolate(unref(form).features)}</textarea>`);
					else return [withDirectives(createVNode("textarea", {
						"onUpdate:modelValue": ($event) => unref(form).features = $event,
						rows: "4",
						class: "ui-input"
					}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).features]])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Field_default, {
				label: "Article types accepted",
				hint: "One per line"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<textarea rows="4" class="ui-input"${_scopeId}>${ssrInterpolate(unref(form).article_types)}</textarea>`);
					else return [withDirectives(createVNode("textarea", {
						"onUpdate:modelValue": ($event) => unref(form).article_types = $event,
						rows: "4",
						class: "ui-input"
					}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).article_types]])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Field_default, {
				label: "Call for papers",
				class: "md:col-span-2"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<textarea rows="3" class="ui-input"${_scopeId}>${ssrInterpolate(unref(form).call_for_papers)}</textarea>`);
					else return [withDirectives(createVNode("textarea", {
						"onUpdate:modelValue": ($event) => unref(form).call_for_papers = $event,
						rows: "3",
						class: "ui-input"
					}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).call_for_papers]])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Field_default, { label: "Submission link" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<input${ssrRenderAttr("value", unref(form).submit_url)} class="ui-input" placeholder="https://www.banglajol.info"${_scopeId}>`);
					else return [withDirectives(createVNode("input", {
						"onUpdate:modelValue": ($event) => unref(form).submit_url = $event,
						class: "ui-input",
						placeholder: "https://www.banglajol.info"
					}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).submit_url]])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Field_default, { label: "Journal email" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<input${ssrRenderAttr("value", unref(form).email)} class="ui-input"${_scopeId}>`);
					else return [withDirectives(createVNode("input", {
						"onUpdate:modelValue": ($event) => unref(form).email = $event,
						class: "ui-input"
					}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).email]])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Field_default, { label: "Website" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<input${ssrRenderAttr("value", unref(form).website)} class="ui-input"${_scopeId}>`);
					else return [withDirectives(createVNode("input", {
						"onUpdate:modelValue": ($event) => unref(form).website = $event,
						class: "ui-input"
					}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(form).website]])];
				}),
				_: 1
			}, _parent));
			_push(`</div><div class="grid gap-4 md:grid-cols-2">`);
			_push(ssrRenderComponent(ImageUpload_default, {
				modelValue: unref(form).cover_image,
				"onUpdate:modelValue": ($event) => unref(form).cover_image = $event,
				folder: "covers",
				label: "Latest issue cover"
			}, null, _parent));
			_push(ssrRenderComponent(ImageUpload_default, {
				modelValue: unref(form).qr_image,
				"onUpdate:modelValue": ($event) => unref(form).qr_image = $event,
				folder: "covers",
				label: "QR code (Scan to visit BSPMR & BJPMR)"
			}, null, _parent));
			_push(`</div></section><section class="ui-card space-y-5 p-5 md:p-8"><div class="flex items-center justify-between"><h2 class="text-lg font-extrabold text-ink-900">In this issue</h2><button type="button" class="text-sm font-bold text-brand-700 hover:underline"><i class="far fa-plus"></i> Add article</button></div><!--[-->`);
			ssrRenderList(unref(form).issue_contents, (a, i) => {
				_push(`<div class="grid gap-2 md:flex md:items-center"><input${ssrRenderAttr("value", a.type)} class="ui-input md:!w-40 md:shrink-0" placeholder="Original"><input${ssrRenderAttr("value", a.title)} class="ui-input" placeholder="Article title"><button type="button" aria-label="Remove" class="flex size-10 shrink-0 items-center justify-center rounded-xl text-red-600 transition-colors hover:bg-red-50"><i class="far fa-times"></i></button></div>`);
			});
			_push(`<!--]--></section><section class="ui-card space-y-5 p-5 md:p-8"><div class="flex flex-wrap items-center justify-between gap-3"><div><h2 class="text-lg font-extrabold text-ink-900">Editorial board</h2><p class="text-xs text-ink-500">Shown in this order on the public Journal page. Use the arrows to reorder.</p></div><button type="button" class="ui-btn-outline !py-2"><i class="far fa-plus"></i> Add editor </button></div>`);
			if (!unref(form).editors.length) _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-user-edit",
				message: "No editors yet. Click \"Add editor\"."
			}, null, _parent));
			else _push(`<!---->`);
			_push(`<div class="grid gap-4 md:grid-cols-2"><!--[-->`);
			ssrRenderList(unref(form).editors, (e, i) => {
				_push(`<div class="flex gap-4 rounded-xl border border-ink-200 bg-white p-4"><div class="flex shrink-0 flex-col items-center gap-2"><label class="group relative block size-20 cursor-pointer overflow-hidden rounded-full border-2 border-brand-100 bg-brand-50" title="Upload photo">`);
				if (e.photo) _push(`<img${ssrRenderAttr("src", unref(imageUrl)(e.photo) || void 0)} class="size-full object-cover" alt="">`);
				else _push(`<span class="flex size-full items-center justify-center text-xl font-bold text-brand-700">${ssrInterpolate(initialsOf(e.name) || "?")}</span>`);
				_push(`<span class="${ssrRenderClass([unref(uploadingIndex) === i ? "opacity-100" : "opacity-0 group-hover:opacity-100", "absolute inset-0 flex items-center justify-center bg-ink-950/50 text-white transition-opacity"])}"><i class="${ssrRenderClass([unref(uploadingIndex) === i ? "fa-spinner fa-spin" : "fa-camera", "far"])}"></i></span><input type="file" accept="image/*" class="hidden"${includeBooleanAttr(unref(uploadingIndex) === i) ? " disabled" : ""}></label>`);
				if (e.photo) _push(`<button type="button" class="text-xs font-bold text-red-600 hover:underline">Remove photo</button>`);
				else _push(`<span class="text-xs text-ink-400">Click to upload</span>`);
				_push(`</div><div class="min-w-0 flex-1 space-y-2"><input${ssrRenderAttr("value", e.name)} class="ui-input" placeholder="Name, e.g. Prof. Dr. ..."><input${ssrRenderAttr("value", e.role)} class="ui-input" placeholder="Role, e.g. Editor-in-Chief"><div class="flex items-center justify-between pt-1 text-sm"><span class="flex gap-1"><button type="button" class="flex size-9 items-center justify-center rounded-full text-ink-500 hover:bg-ink-100 hover:text-ink-900 disabled:opacity-30"${includeBooleanAttr(i === 0) ? " disabled" : ""} aria-label="Move up" title="Move up"><i class="far fa-arrow-up"></i></button><button type="button" class="flex size-9 items-center justify-center rounded-full text-ink-500 hover:bg-ink-100 hover:text-ink-900 disabled:opacity-30"${includeBooleanAttr(i === unref(form).editors.length - 1) ? " disabled" : ""} aria-label="Move down" title="Move down"><i class="far fa-arrow-down"></i></button></span><button type="button" class="font-bold text-red-600 hover:underline"><i class="far fa-trash"></i> Remove</button></div></div></div>`);
			});
			_push(`<!--]--></div></section><div class="flex justify-end"><button type="submit" class="ui-btn-primary"${includeBooleanAttr(unref(saving)) ? " disabled" : ""}><i class="${ssrRenderClass([unref(saving) ? "fa-spinner fa-spin" : "fa-save", "far"])}"></i> Save journal page </button></div></form></div>`);
		};
	}
});
// app/pages/conference-admin/[id]/journal.vue
var _sfc_setup = journal_vue_vue_type_script_setup_true_lang_default.setup;
journal_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/conference-admin/[id]/journal.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var journal_default = journal_vue_vue_type_script_setup_true_lang_default;

export { journal_default as default };
//# sourceMappingURL=journal-oGJxHiWP.mjs.map
