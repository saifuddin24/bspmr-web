import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { _ as _sfc_main } from './TextEditor-ZIA6xwm1.mjs';
import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, Z as ssrRenderAttr, g as ssrRenderComponent, u as unref, a7 as ssrRenderClass, _ as ssrInterpolate, $ as includeBooleanAttr, a0 as ssrLooseContain, a1 as ssrLooseEqual, D as ref, E as computed, X as useSSRContext } from '../_/vue.mjs';

// app/components/admin-content/PublicationForm.vue?vue&type=script&setup=true&lang.ts
var PublicationForm_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "PublicationForm",
	__ssrInlineRender: true,
	props: {
		formData: {},
		isEdit: { type: Boolean },
		onSubmit: { type: Function }
	},
	setup(__props) {
		const props = __props;
		const isDragging = ref(false);
		const filePreviews = computed(() => {
			const previews = [];
			if (Array.isArray(props.formData.existingContents)) props.formData.existingContents.forEach((url) => {
				previews.push({
					name: url.split("/").pop() || "File",
					url,
					isExisting: true
				});
			});
			if (Array.isArray(props.formData.contents)) props.formData.contents.forEach((file) => {
				if (file instanceof File) previews.push({
					name: file.name,
					url: URL.createObjectURL(file),
					isExisting: false
				});
			});
			return previews;
		});
		const thumbnailPreview = computed(() => {
			if (props.formData.thumbnail instanceof File) return URL.createObjectURL(props.formData.thumbnail);
			return props.formData.thumbnailUrl || null;
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "ui-card space-y-6 p-5 md:p-8" }, _attrs))}><div><label for="pub-title" class="ui-label">Title</label><input id="pub-title"${ssrRenderAttr("value", __props.formData.title)} class="ui-input" type="text"></div><div><span class="ui-label">Description</span>`);
			_push(ssrRenderComponent(_sfc_main, {
				modelValue: __props.formData.description,
				"onUpdate:modelValue": ($event) => __props.formData.description = $event
			}, null, _parent));
			_push(`</div><div class="grid gap-6 md:grid-cols-2"><div><label for="pub-thumb" class="ui-label">Thumbnail</label><input id="pub-thumb" type="file" accept="image/*" class="ui-input">`);
			if (unref(thumbnailPreview)) _push(`<div class="mt-3"><img${ssrRenderAttr("src", unref(thumbnailPreview))} alt="thumbnail" class="size-24 rounded-xl border border-ink-100 object-cover"></div>`);
			else _push(`<!---->`);
			_push(`</div><div><label for="pub-price" class="ui-label">Price</label><input id="pub-price"${ssrRenderAttr("value", __props.formData.price)} type="number" class="ui-input"></div></div><div><span class="ui-label">Files (PDF, DOC, Images)</span><div role="button" tabindex="0" class="${ssrRenderClass([unref(isDragging) ? "border-brand-500 bg-brand-50" : "border-ink-200 bg-ink-50 hover:border-brand-400", "cursor-pointer rounded-2xl border-2 border-dashed p-6 text-center transition-all"])}"><input type="file" multiple class="hidden" accept=".jpg,.jpeg,.png,.gif,.webp,.pdf,.doc,.docx"><div class="flex flex-col items-center justify-center gap-2"><i class="far fa-file-upload text-3xl text-brand-600"></i><p class="text-sm text-ink-700"><span class="font-bold text-brand-700">Click to upload</span> or drag and drop </p><p class="text-xs text-ink-500">PDF, DOC, Images (Max 100MB)</p></div></div>`);
			if (unref(filePreviews).length > 0) {
				_push(`<div class="mt-4"><h4 class="mb-2 text-sm font-semibold text-ink-900"> Selected Files (${ssrInterpolate(unref(filePreviews).length)}) </h4><ul class="space-y-2"><!--[-->`);
				ssrRenderList(unref(filePreviews), (file, index) => {
					_push(`<li class="flex items-center justify-between gap-3 rounded-xl border border-ink-100 bg-ink-50 px-3 py-2">`);
					if (file.url) _push(`<a${ssrRenderAttr("href", file.url)} target="_blank" class="min-w-0 truncate text-sm font-semibold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800">${ssrInterpolate(file.name)}</a>`);
					else _push(`<span class="min-w-0 truncate text-sm">${ssrInterpolate(file.name)}</span>`);
					_push(`<button type="button" aria-label="Remove file" class="flex size-8 shrink-0 items-center justify-center rounded-full border border-red-200 text-red-600 transition-colors hover:border-red-500 hover:bg-red-50"><i class="far fa-trash"></i></button></li>`);
				});
				_push(`<!--]--></ul></div>`);
			} else _push(`<!---->`);
			_push(`</div><div><label for="pub-status" class="ui-label">Status</label><select id="pub-status" class="ui-input"><option value="" disabled${includeBooleanAttr(Array.isArray(__props.formData.status) ? ssrLooseContain(__props.formData.status, "") : ssrLooseEqual(__props.formData.status, "")) ? " selected" : ""}>Select Status</option><option value="Active"${includeBooleanAttr(Array.isArray(__props.formData.status) ? ssrLooseContain(__props.formData.status, "Active") : ssrLooseEqual(__props.formData.status, "Active")) ? " selected" : ""}>Active</option><option value="Inactive"${includeBooleanAttr(Array.isArray(__props.formData.status) ? ssrLooseContain(__props.formData.status, "Inactive") : ssrLooseEqual(__props.formData.status, "Inactive")) ? " selected" : ""}>Inactive</option></select></div><div class="flex justify-end border-t border-ink-100 pt-5"><button type="button" class="ui-btn-primary">${ssrInterpolate(__props.isEdit ? "Update Publication" : "Create Publication")}</button></div></div>`);
		};
	}
});
// app/components/admin-content/PublicationForm.vue
var _sfc_setup = PublicationForm_vue_vue_type_script_setup_true_lang_default.setup;
PublicationForm_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin-content/PublicationForm.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var PublicationForm_default = Object.assign(PublicationForm_vue_vue_type_script_setup_true_lang_default, { __name: "AdminContentPublicationForm" });

export { PublicationForm_default as P };
//# sourceMappingURL=PublicationForm-m1FqQPmh.mjs.map
