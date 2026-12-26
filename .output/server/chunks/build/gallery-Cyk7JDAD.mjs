import { u as useGalleryStore } from './gallery-Bud07rvt.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { O as OverlyModal_default } from './OverlyModal-C_SYvKSQ.mjs';
import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, j as createVNode, $ as includeBooleanAttr, u as unref, _ as ssrInterpolate, Z as ssrRenderAttr, a0 as ssrLooseContain, a1 as ssrLooseEqual, a9 as withModifiers, ac as withDirectives, ae as vModelText, ad as vModelSelect, D as ref, X as useSSRContext } from '../_/vue.mjs';
import 'pinia';
import '../virtual/entry.mjs';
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

// app/pages/settings/gallery/index.vue?vue&type=script&setup=true&lang.ts
var MAX_SIZE_MB = 8;
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	setup(__props) {
		const galleryStore = useGalleryStore();
		const successMessage = ref("");
		const errorMessage = ref("");
		const selectedFile = ref(null);
		const isEditModalOpen = ref(false);
		const editForm = ref({
			id: null,
			title: "",
			description: "",
			link: "",
			status: ""
		});
		const uploading = ref(false);
		const formatSize = (bytes) => {
			if (bytes < 1048576) return `${(bytes / 1024).toFixed(0)} KB`;
			return `${(bytes / 1048576).toFixed(2)} MB`;
		};
		const savePhotoDetails = async () => {
			try {
				await galleryStore.updatePhotoDetails(editForm.value.id, {
					title: editForm.value.title,
					description: editForm.value.description,
					link: editForm.value.link,
					status: editForm.value.status
				});
				isEditModalOpen.value = false;
				successMessage.value = "Photo details updated successfully!";
			} catch (error) {
				errorMessage.value = "Failed to update photo details.";
			}
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Photo Gallery",
				crumbs: [
					{
						label: "Admin",
						to: "/admin"
					},
					{
						label: "Settings",
						to: "/settings"
					},
					{ label: "Photo Gallery" }
				]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(BackButton_default, null, null, _parent, _scopeId));
					else return [createVNode(BackButton_default)];
				}),
				_: 1
			}, _parent));
			_push(`<div class="ui-card p-5 md:p-8"><span class="ui-label">Upload a photo</span><div class="flex flex-col gap-3 sm:flex-row sm:items-center"><input type="file" accept="image/*" aria-label="Photo" class="ui-input min-w-0 flex-1 file:mr-3 file:cursor-pointer file:rounded-full file:border-0 file:bg-brand-50 file:px-4 file:py-1.5 file:text-xs file:font-bold file:text-brand-700"><button type="button" class="ui-btn-primary shrink-0"${includeBooleanAttr(unref(uploading) || !unref(selectedFile)) ? " disabled" : ""}><i class="far fa-cloud-upload-alt"></i> ${ssrInterpolate(unref(uploading) ? "Uploading..." : "Upload")}</button></div><p class="mt-2 text-xs text-ink-500">Allowed: JPG, PNG, GIF, WebP. Maximum size: ${ssrInterpolate(MAX_SIZE_MB)} MB.</p>`);
			if (unref(selectedFile)) _push(`<p class="mt-1 text-sm font-medium text-ink-700"> Selected: ${ssrInterpolate(unref(selectedFile).name)} (${ssrInterpolate(formatSize(unref(selectedFile).size))}) </p>`);
			else _push(`<!---->`);
			if (unref(successMessage)) _push(`<p class="mt-3 rounded-xl bg-green-50 px-4 py-2.5 text-sm font-semibold text-green-700">${ssrInterpolate(unref(successMessage))}</p>`);
			else _push(`<!---->`);
			if (unref(errorMessage)) _push(`<p class="mt-3 rounded-xl bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-700">${ssrInterpolate(unref(errorMessage))}</p>`);
			else _push(`<!---->`);
			_push(`</div>`);
			if (unref(galleryStore).loading) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (unref(galleryStore).error) _push(ssrRenderComponent(UiEmpty_default, {
				tone: "error",
				icon: "fa-exclamation-triangle",
				message: String(unref(galleryStore).error)
			}, null, _parent));
			else if (unref(galleryStore).photos.length > 0) {
				_push(`<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"><!--[-->`);
				ssrRenderList(unref(galleryStore).photos, (photo) => {
					_push(`<div class="ui-card flex flex-col overflow-hidden"><img${ssrRenderAttr("src", photo.photo)} alt="Photo" class="aspect-video w-full bg-ink-50 object-cover"><div class="flex min-w-0 flex-1 flex-col gap-3 p-4"><dl class="space-y-1.5 text-sm"><div class="flex gap-2"><dt class="shrink-0 font-bold text-ink-900">Title:</dt><dd class="min-w-0 break-words text-ink-700">${ssrInterpolate(photo.title || "N/A")}</dd></div><div class="flex gap-2"><dt class="shrink-0 font-bold text-ink-900">Description:</dt><dd class="min-w-0 break-words text-ink-700">${ssrInterpolate(photo.description || "N/A")}</dd></div><div class="flex gap-2"><dt class="shrink-0 font-bold text-ink-900">Link:</dt><dd class="min-w-0 break-all text-ink-700">`);
					if (photo.link) _push(`<a${ssrRenderAttr("href", photo.link)} target="_blank" class="font-semibold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800">${ssrInterpolate(photo.link)}</a>`);
					else _push(`<span>N/A</span>`);
					_push(`</dd></div></dl><div class="mt-auto flex gap-2 border-t border-ink-100 pt-3"><button type="button" class="ui-btn-outline flex-1"><i class="far fa-edit"></i> Edit </button><button type="button" class="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-red-200 px-5 py-2.5 text-sm font-bold text-red-600 transition-colors hover:bg-red-50"><i class="far fa-trash"></i> Delete </button></div></div></div>`);
				});
				_push(`<!--]--></div>`);
			} else _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-image",
				message: "No photos found"
			}, null, _parent));
			if (unref(isEditModalOpen)) _push(ssrRenderComponent(OverlyModal_default, { onClick: ($event) => isEditModalOpen.value = false }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<form class="space-y-4 p-6"${_scopeId}><h2 class="text-xl font-extrabold text-ink-900"${_scopeId}>Edit Photo Details</h2><input${ssrRenderAttr("value", unref(editForm).title)} type="text" placeholder="Title" aria-label="Title" class="ui-input"${_scopeId}><textarea placeholder="Description" aria-label="Description" rows="3" class="ui-input"${_scopeId}>${ssrInterpolate(unref(editForm).description)}</textarea><input${ssrRenderAttr("value", unref(editForm).link)} type="text" placeholder="Link (optional)" aria-label="Link" class="ui-input"${_scopeId}><select class="ui-input" aria-label="Status"${_scopeId}><option value="Active"${includeBooleanAttr(Array.isArray(unref(editForm).status) ? ssrLooseContain(unref(editForm).status, "Active") : ssrLooseEqual(unref(editForm).status, "Active")) ? " selected" : ""}${_scopeId}>Active</option><option value="Inactive"${includeBooleanAttr(Array.isArray(unref(editForm).status) ? ssrLooseContain(unref(editForm).status, "Inactive") : ssrLooseEqual(unref(editForm).status, "Inactive")) ? " selected" : ""}${_scopeId}>Inactive</option></select><div class="flex justify-end gap-2 pt-2"${_scopeId}><button type="button" class="ui-btn-outline"${_scopeId}>Cancel</button><button type="submit" class="ui-btn-primary"${_scopeId}>Save</button></div></form>`);
					else return [createVNode("form", {
						class: "space-y-4 p-6",
						onSubmit: withModifiers(savePhotoDetails, ["prevent"])
					}, [
						createVNode("h2", { class: "text-xl font-extrabold text-ink-900" }, "Edit Photo Details"),
						withDirectives(createVNode("input", {
							"onUpdate:modelValue": ($event) => unref(editForm).title = $event,
							type: "text",
							placeholder: "Title",
							"aria-label": "Title",
							class: "ui-input"
						}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(editForm).title]]),
						withDirectives(createVNode("textarea", {
							"onUpdate:modelValue": ($event) => unref(editForm).description = $event,
							placeholder: "Description",
							"aria-label": "Description",
							rows: "3",
							class: "ui-input"
						}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(editForm).description]]),
						withDirectives(createVNode("input", {
							"onUpdate:modelValue": ($event) => unref(editForm).link = $event,
							type: "text",
							placeholder: "Link (optional)",
							"aria-label": "Link",
							class: "ui-input"
						}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(editForm).link]]),
						withDirectives(createVNode("select", {
							"onUpdate:modelValue": ($event) => unref(editForm).status = $event,
							class: "ui-input",
							"aria-label": "Status"
						}, [createVNode("option", { value: "Active" }, "Active"), createVNode("option", { value: "Inactive" }, "Inactive")], 8, ["onUpdate:modelValue"]), [[vModelSelect, unref(editForm).status]]),
						createVNode("div", { class: "flex justify-end gap-2 pt-2" }, [createVNode("button", {
							type: "button",
							class: "ui-btn-outline",
							onClick: ($event) => isEditModalOpen.value = false
						}, "Cancel", 8, ["onClick"]), createVNode("button", {
							type: "submit",
							class: "ui-btn-primary"
						}, "Save")])
					], 32)];
				}),
				_: 1
			}, _parent));
			else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
// app/pages/settings/gallery/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/settings/gallery/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var gallery_default = index_vue_vue_type_script_setup_true_lang_default;

export { gallery_default as default };
//# sourceMappingURL=gallery-Cyk7JDAD.mjs.map
