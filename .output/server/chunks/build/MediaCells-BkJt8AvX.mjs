import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { v as defineComponent, Z as ssrRenderAttr, _ as ssrInterpolate, X as useSSRContext } from '../_/vue.mjs';

// app/components/my-activity/MediaCells.vue?vue&type=script&setup=true&lang.ts
var MediaCells_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "MediaCells",
	__ssrInlineRender: true,
	props: {
		item: {},
		part: {}
	},
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			if (__props.part === "images") {
				_push(`<!--[-->`);
				if (__props.item.images?.length) {
					_push(`<div class="flex flex-wrap gap-1.5"><!--[-->`);
					ssrRenderList(__props.item.images, (img, i) => {
						_push(`<img${ssrRenderAttr("src", img)} alt="Uploaded image" class="size-10 rounded-lg border border-ink-100 object-cover">`);
					});
					_push(`<!--]--></div>`);
				} else _push(`<span class="text-ink-500">N/A</span>`);
				_push(`<!--]-->`);
			} else {
				_push(`<!--[-->`);
				if (__props.item.videos?.length) {
					_push(`<ul class="space-y-1"><!--[-->`);
					ssrRenderList(__props.item.videos, (link, i) => {
						_push(`<li><a${ssrRenderAttr("href", link)} target="_blank" class="font-semibold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800"> Video ${ssrInterpolate(i + 1)}</a></li>`);
					});
					_push(`<!--]--></ul>`);
				} else _push(`<span class="text-ink-500">N/A</span>`);
				_push(`<!--]-->`);
			}
		};
	}
});
// app/components/my-activity/MediaCells.vue
var _sfc_setup = MediaCells_vue_vue_type_script_setup_true_lang_default.setup;
MediaCells_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/my-activity/MediaCells.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var MediaCells_default = Object.assign(MediaCells_vue_vue_type_script_setup_true_lang_default, { __name: "MyActivityMediaCells" });

export { MediaCells_default as M };
//# sourceMappingURL=MediaCells-BkJt8AvX.mjs.map
