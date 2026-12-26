import { u as useConferenceAdmin } from './useConferenceAdmin-CX2IG5gg.mjs';
import { u as useNuxtApp } from '../virtual/entry.mjs';
import { v as defineComponent, x as ssrRenderAttrs, _ as ssrInterpolate, Z as ssrRenderAttr, u as unref, a7 as ssrRenderClass, $ as includeBooleanAttr, D as ref, X as useSSRContext } from '../_/vue.mjs';

// app/components/conf-admin/ImageUpload.vue?vue&type=script&setup=true&lang.ts
var ImageUpload_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "ImageUpload",
	__ssrInlineRender: true,
	props: {
		modelValue: {},
		folder: {},
		label: {}
	},
	emits: ["update:modelValue"],
	setup(__props, { emit: __emit }) {
		const { imageUrl} = useConferenceAdmin();
		const { $swal } = useNuxtApp();
		const uploading = ref(false);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(_attrs)}>`);
			if (__props.label) _push(`<span class="ui-label">${ssrInterpolate(__props.label)}</span>`);
			else _push(`<!---->`);
			_push(`<div class="flex flex-wrap items-center gap-3">`);
			if (__props.modelValue) _push(`<img${ssrRenderAttr("src", unref(imageUrl)(__props.modelValue) || void 0)} class="size-16 rounded-xl border border-ink-200 object-cover" alt="">`);
			else _push(`<!---->`);
			_push(`<label class="ui-btn-outline cursor-pointer !px-4 !py-2"><i class="${ssrRenderClass([unref(uploading) ? "fa-spinner fa-spin" : "fa-upload", "far"])}"></i> ${ssrInterpolate(unref(uploading) ? "Uploading..." : __props.modelValue ? "Change" : "Upload")} <input type="file" accept="image/*" class="hidden"${includeBooleanAttr(unref(uploading)) ? " disabled" : ""}></label>`);
			if (__props.modelValue) _push(`<button type="button" class="text-sm font-bold text-red-600 hover:underline"> Remove </button>`);
			else _push(`<!---->`);
			_push(`</div></div>`);
		};
	}
});
// app/components/conf-admin/ImageUpload.vue
var _sfc_setup = ImageUpload_vue_vue_type_script_setup_true_lang_default.setup;
ImageUpload_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/conf-admin/ImageUpload.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var ImageUpload_default = Object.assign(ImageUpload_vue_vue_type_script_setup_true_lang_default, { __name: "ConfAdminImageUpload" });

export { ImageUpload_default as I };
//# sourceMappingURL=ImageUpload-Dx9DGjDp.mjs.map
