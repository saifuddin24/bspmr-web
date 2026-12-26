import { u as useVideoStore } from './video-Bo0Kz760.mjs';
import { s as ssrRenderList, r as renderList } from './render-list-T7RaFHiu.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { O as OverlyModal_default } from './OverlyModal-C_SYvKSQ.mjs';
import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, j as createVNode, u as unref, a2 as createTextVNode, _ as ssrInterpolate, Z as ssrRenderAttr, a7 as ssrRenderClass, $ as includeBooleanAttr, a0 as ssrLooseContain, a1 as ssrLooseEqual, a9 as withModifiers, ac as withDirectives, ae as vModelText, aa as openBlock, ab as createBlock, N as createCommentVNode, ad as vModelSelect, Y as Fragment, a3 as toDisplayString, D as ref, X as useSSRContext } from '../_/vue.mjs';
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
import 'pinia';
import 'unhead/utils';
import 'axios';
import './nuxt-link-ssr-render-D8MenVSh.mjs';

// app/pages/settings/videos/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	setup(__props) {
		const videoStore = useVideoStore();
		const successMessage = ref("");
		const errorMessage = ref("");
		const selectedFile = ref(null);
		const isModalOpen = ref(false);
		const editForm = ref({
			id: null,
			title: "",
			link: "",
			thumbnail: "",
			description: "",
			available_for: "",
			status: ""
		});
		const handleFileUpload = (event) => {
			const input = event.target;
			if (input.files && input.files[0]) selectedFile.value = input.files[0];
		};
		const saveVideo = async () => {
			try {
				const formData = new FormData();
				formData.append("id", editForm.value.id || "");
				formData.append("title", editForm.value.title || "");
				formData.append("link", editForm.value.link || "");
				formData.append("description", editForm.value.description || "");
				if (selectedFile.value) formData.append("thumbnail", selectedFile.value);
				formData.append("available_for", editForm.value.available_for || "Public");
				formData.append("status", editForm.value.status || "Pending");
				await videoStore.saveVideoDetails(editForm.value.id, formData);
				isModalOpen.value = false;
				successMessage.value = "Video details updated successfully!";
				editForm.value = {
					id: null,
					title: "",
					link: "",
					thumbnail: "",
					description: "",
					status: ""
				};
			} catch (error) {
				errorMessage.value = "Failed to update video details.";
			}
		};
		const closeModal = () => {
			isModalOpen.value = false;
			editForm.value = {
				id: null,
				title: "",
				link: "",
				thumbnail: "",
				description: "",
				available_for: "",
				status: ""
			};
		};
		const statusTone = (status) => {
			switch (status) {
				case "Pending": return "bg-amber-50 text-amber-700";
				case "Published": return "bg-green-50 text-green-700";
				case "Rejected": return "bg-red-50 text-red-700";
				case "Archived": return "bg-ink-100 text-ink-600";
				default: return "bg-ink-50 text-ink-600";
			}
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-7xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Videos",
				subtitle: "Review and manage videos shown on the website.",
				crumbs: [
					{
						label: "Admin",
						to: "/admin"
					},
					{
						label: "Settings",
						to: "/settings"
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
				icon: "fa-exclamation-triangle",
				message: unref(videoStore).error
			}, null, _parent));
			else if (unref(videoStore).videos.length > 0) {
				_push(`<div class="grid gap-4 md:grid-cols-2 xl:grid-cols-3"><!--[-->`);
				ssrRenderList(unref(videoStore).videos, (video) => {
					_push(`<div class="ui-card flex flex-col overflow-hidden">`);
					if (video.thumbnail) _push(`<img${ssrRenderAttr("src", video.thumbnail)} alt="Thumbnail" class="aspect-video w-full bg-ink-100 object-cover">`);
					else _push(`<div class="flex aspect-video w-full items-center justify-center bg-ink-100 text-ink-300"><i class="far fa-video text-3xl"></i></div>`);
					_push(`<div class="flex flex-1 flex-col space-y-2 p-4 text-sm"><div class="flex items-start justify-between gap-3"><h2 class="min-w-0 text-base font-bold text-ink-900">${ssrInterpolate(video.title || "N/A")}</h2><span class="${ssrRenderClass(["shrink-0 rounded-full px-2.5 py-1 text-xs font-bold", statusTone(video.status)])}">${ssrInterpolate(video.status || "N/A")}</span></div><p class="text-ink-700"><strong class="text-ink-900">Description:</strong> ${ssrInterpolate(video.description || "N/A")}</p><p class="min-w-0 break-all text-ink-700"><strong class="text-ink-900">Link:</strong>`);
					if (video.link) _push(`<a${ssrRenderAttr("href", video.link)} target="_blank" class="font-semibold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800">${ssrInterpolate(video.link)}</a>`);
					else _push(`<span>N/A</span>`);
					_push(`</p><p class="text-ink-700"><strong class="text-ink-900">Visible To:</strong> ${ssrInterpolate(video.available_for)}</p>`);
					if (video?.member?.user) _push(`<p class="text-ink-700"><strong class="text-ink-900">By:</strong> ${ssrInterpolate(video?.member?.user.name)}</p>`);
					else _push(`<!---->`);
					_push(`<div class="mt-auto flex gap-2 border-t border-ink-100 pt-3"><button type="button" class="ui-btn-outline flex-1 px-4 py-2 text-xs"><i class="far fa-edit"></i> Edit </button><button type="button" class="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-red-200 px-4 py-2 text-xs font-bold text-red-600 transition-colors hover:border-red-500 hover:bg-red-50"><i class="far fa-trash"></i> Delete </button></div></div></div>`);
				});
				_push(`<!--]--></div>`);
			} else _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-video",
				message: "No videos found"
			}, null, _parent));
			if (unref(isModalOpen)) _push(ssrRenderComponent(OverlyModal_default, { class: "*:max-w-md" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<form class="space-y-4 p-5 md:p-6"${_scopeId}><h2 class="text-lg font-extrabold text-ink-900"${_scopeId}>Create / Update Form</h2><input${ssrRenderAttr("value", unref(editForm).title)} type="text" placeholder="Title" aria-label="Title" class="ui-input"${_scopeId}><input${ssrRenderAttr("value", unref(editForm).link)} type="url" placeholder="Youtube Link" aria-label="Youtube Link" class="ui-input"${_scopeId}>`);
						if (unref(editForm).thumbnail) _push(`<div${_scopeId}><img${ssrRenderAttr("src", unref(editForm).thumbnail)} alt="Thumbnail" class="aspect-video w-full rounded-xl object-cover"${_scopeId}></div>`);
						else _push(`<!---->`);
						_push(`<input type="file" aria-label="Thumbnail" class="ui-input"${_scopeId}><textarea placeholder="Description" aria-label="Description" rows="3" class="ui-input"${_scopeId}>${ssrInterpolate(unref(editForm).description)}</textarea><select aria-label="Available for" class="ui-input" required${_scopeId}><option value=""${includeBooleanAttr(Array.isArray(unref(editForm).available_for) ? ssrLooseContain(unref(editForm).available_for, "") : ssrLooseEqual(unref(editForm).available_for, "")) ? " selected" : ""}${_scopeId}>--Available For--</option><option value="Public"${includeBooleanAttr(Array.isArray(unref(editForm).available_for) ? ssrLooseContain(unref(editForm).available_for, "Public") : ssrLooseEqual(unref(editForm).available_for, "Public")) ? " selected" : ""}${_scopeId}>Public</option><option value="Member"${includeBooleanAttr(Array.isArray(unref(editForm).available_for) ? ssrLooseContain(unref(editForm).available_for, "Member") : ssrLooseEqual(unref(editForm).available_for, "Member")) ? " selected" : ""}${_scopeId}>Member</option></select><select aria-label="Status" class="ui-input" required${_scopeId}><option value=""${includeBooleanAttr(Array.isArray(unref(editForm).status) ? ssrLooseContain(unref(editForm).status, "") : ssrLooseEqual(unref(editForm).status, "")) ? " selected" : ""}${_scopeId}>--Status--</option><!--[-->`);
						ssrRenderList([
							"Pending",
							"Published",
							"Archived",
							"Rejected"
						], (status) => {
							_push(`<option${ssrRenderAttr("value", status)}${includeBooleanAttr(unref(editForm).status === status) ? " selected" : ""}${includeBooleanAttr(Array.isArray(unref(editForm).status) ? ssrLooseContain(unref(editForm).status, status) : ssrLooseEqual(unref(editForm).status, status)) ? " selected" : ""}${_scopeId}>${ssrInterpolate(status)}</option>`);
						});
						_push(`<!--]--></select><div class="flex justify-end gap-2 pt-2"${_scopeId}><button type="button" class="ui-btn-outline"${_scopeId}>Cancel</button><button type="submit" class="ui-btn-primary"${_scopeId}>Save</button></div></form>`);
					} else return [createVNode("form", {
						class: "space-y-4 p-5 md:p-6",
						onSubmit: withModifiers(saveVideo, ["prevent"])
					}, [
						createVNode("h2", { class: "text-lg font-extrabold text-ink-900" }, "Create / Update Form"),
						withDirectives(createVNode("input", {
							"onUpdate:modelValue": ($event) => unref(editForm).title = $event,
							type: "text",
							placeholder: "Title",
							"aria-label": "Title",
							class: "ui-input"
						}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(editForm).title]]),
						withDirectives(createVNode("input", {
							"onUpdate:modelValue": ($event) => unref(editForm).link = $event,
							type: "url",
							placeholder: "Youtube Link",
							"aria-label": "Youtube Link",
							class: "ui-input"
						}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(editForm).link]]),
						unref(editForm).thumbnail ? (openBlock(), createBlock("div", { key: 0 }, [createVNode("img", {
							src: unref(editForm).thumbnail,
							alt: "Thumbnail",
							class: "aspect-video w-full rounded-xl object-cover"
						}, null, 8, ["src"])])) : createCommentVNode("", true),
						createVNode("input", {
							type: "file",
							"aria-label": "Thumbnail",
							class: "ui-input",
							onChange: handleFileUpload
						}, null, 32),
						withDirectives(createVNode("textarea", {
							"onUpdate:modelValue": ($event) => unref(editForm).description = $event,
							placeholder: "Description",
							"aria-label": "Description",
							rows: "3",
							class: "ui-input"
						}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(editForm).description]]),
						withDirectives(createVNode("select", {
							"onUpdate:modelValue": ($event) => unref(editForm).available_for = $event,
							"aria-label": "Available for",
							class: "ui-input",
							required: ""
						}, [
							createVNode("option", { value: "" }, "--Available For--"),
							createVNode("option", { value: "Public" }, "Public"),
							createVNode("option", { value: "Member" }, "Member")
						], 8, ["onUpdate:modelValue"]), [[vModelSelect, unref(editForm).available_for]]),
						withDirectives(createVNode("select", {
							"onUpdate:modelValue": ($event) => unref(editForm).status = $event,
							"aria-label": "Status",
							class: "ui-input",
							required: ""
						}, [createVNode("option", { value: "" }, "--Status--"), (openBlock(), createBlock(Fragment, null, renderList([
							"Pending",
							"Published",
							"Archived",
							"Rejected"
						], (status) => {
							return createVNode("option", {
								key: status,
								value: status,
								selected: unref(editForm).status === status
							}, toDisplayString(status), 9, ["value", "selected"]);
						}), 64))], 8, ["onUpdate:modelValue"]), [[vModelSelect, unref(editForm).status]]),
						createVNode("div", { class: "flex justify-end gap-2 pt-2" }, [createVNode("button", {
							type: "button",
							class: "ui-btn-outline",
							onClick: closeModal
						}, "Cancel"), createVNode("button", {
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
// app/pages/settings/videos/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/settings/videos/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var videos_default = index_vue_vue_type_script_setup_true_lang_default;

export { videos_default as default };
//# sourceMappingURL=videos-C5x2UFZp.mjs.map
