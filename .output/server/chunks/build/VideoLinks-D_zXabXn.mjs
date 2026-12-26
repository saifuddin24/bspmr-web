import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { v as defineComponent, x as ssrRenderAttrs, a7 as ssrRenderClass, u as unref, _ as ssrInterpolate, Z as ssrRenderAttr, D as ref, E as computed, X as useSSRContext } from '../_/vue.mjs';

// app/components/my-activity/ImageDrop.vue?vue&type=script&setup=true&lang.ts
var ImageDrop_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "ImageDrop",
	__ssrInlineRender: true,
	props: { formData: {} },
	setup(__props) {
		const props = __props;
		const isDragging = ref(false);
		const imagePreviews = computed(() => {
			const previews = [];
			if (Array.isArray(props.formData.existingImages)) props.formData.existingImages.forEach((url) => {
				previews.push({
					src: url,
					isExisting: true
				});
			});
			if (Array.isArray(props.formData.images)) props.formData.images.forEach((img) => {
				if (img instanceof File) previews.push({
					src: URL.createObjectURL(img),
					isExisting: false
				});
			});
			return previews;
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(_attrs)}><span class="ui-label">Images</span><div role="button" tabindex="0" class="${ssrRenderClass(["cursor-pointer rounded-2xl border-2 border-dashed p-6 text-center transition-colors focus:outline-hidden focus-visible:ring-4 focus-visible:ring-brand-100", unref(isDragging) ? "border-brand-500 bg-brand-50" : "border-ink-200 bg-ink-50 hover:border-brand-400"])}"><input type="file" multiple class="hidden" accept="image/*"><div class="flex flex-col items-center justify-center gap-2"><span class="flex size-12 items-center justify-center rounded-full bg-white text-xl text-brand-600 shadow-sm"><i class="far fa-cloud-upload-alt"></i></span><p class="text-sm text-ink-600"><span class="font-bold text-brand-700">Click to upload</span> or drag and drop </p><p class="text-xs text-ink-500">PNG, JPG, GIF (Max 10MB)</p></div></div>`);
			if (unref(imagePreviews).length > 0) {
				_push(`<div class="mt-4"><p class="mb-2 text-sm font-bold text-ink-900">Selected Images (${ssrInterpolate(unref(imagePreviews).length)})</p><div class="flex flex-wrap gap-3"><!--[-->`);
				ssrRenderList(unref(imagePreviews), (image, index) => {
					_push(`<div class="relative"><div class="size-20 overflow-hidden rounded-xl border border-ink-100 bg-ink-50"><img${ssrRenderAttr("src", image.src)} alt="Selected image" class="size-full object-cover"></div>`);
					if (image.isExisting) _push(`<button type="button" aria-label="Remove image" class="absolute -right-2 -top-2 flex size-6 items-center justify-center rounded-full bg-brand-600 text-white shadow transition-colors hover:bg-brand-700"><i class="far fa-times text-xs"></i></button>`);
					else _push(`<button type="button" aria-label="Remove image" class="absolute -right-2 -top-2 flex size-6 items-center justify-center rounded-full bg-brand-600 text-white shadow transition-colors hover:bg-brand-700"><i class="far fa-times text-xs"></i></button>`);
					_push(`</div>`);
				});
				_push(`<!--]--></div></div>`);
			} else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
// app/components/my-activity/ImageDrop.vue
var _sfc_setup$1 = ImageDrop_vue_vue_type_script_setup_true_lang_default.setup;
ImageDrop_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/my-activity/ImageDrop.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var ImageDrop_default = Object.assign(ImageDrop_vue_vue_type_script_setup_true_lang_default, { __name: "MyActivityImageDrop" });
// app/components/my-activity/VideoLinks.vue?vue&type=script&setup=true&lang.ts
var VideoLinks_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "VideoLinks",
	__ssrInlineRender: true,
	props: { formData: {} },
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(_attrs)}><div class="mb-1.5 flex items-center justify-between gap-3"><span class="text-sm font-semibold text-ink-900">Video Links</span><button type="button" class="inline-flex items-center gap-1.5 rounded-full border border-ink-200 px-3 py-1.5 text-xs font-bold text-ink-900 transition-colors hover:border-brand-500 hover:text-brand-700"><i class="far fa-plus"></i> Add link </button></div><div class="space-y-2"><!--[-->`);
			ssrRenderList(__props.formData.videos, (link, index) => {
				_push(`<div class="flex items-center gap-2"><input${ssrRenderAttr("value", __props.formData.videos[index])} class="ui-input min-w-0 flex-1" type="text" placeholder="Video link"><button type="button" aria-label="Remove video link" class="flex size-11 shrink-0 items-center justify-center rounded-xl border border-ink-200 text-brand-600 transition-colors hover:border-brand-500 hover:bg-brand-50"><i class="far fa-trash"></i></button></div>`);
			});
			_push(`<!--]--></div></div>`);
		};
	}
});
// app/components/my-activity/VideoLinks.vue
var _sfc_setup = VideoLinks_vue_vue_type_script_setup_true_lang_default.setup;
VideoLinks_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/my-activity/VideoLinks.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var VideoLinks_default = Object.assign(VideoLinks_vue_vue_type_script_setup_true_lang_default, { __name: "MyActivityVideoLinks" });

export { ImageDrop_default as I, VideoLinks_default as V };
//# sourceMappingURL=VideoLinks-D_zXabXn.mjs.map
