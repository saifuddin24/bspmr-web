import { v as defineComponent, x as ssrRenderAttrs, u as unref, a4 as ssrRenderSlot, Z as ssrRenderAttr, _ as ssrInterpolate, E as computed, X as useSSRContext } from '../_/vue.mjs';

// app/components/my-registration/FieldValue.vue?vue&type=script&setup=true&lang.ts
var FieldValue_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "FieldValue",
	__ssrInlineRender: true,
	props: { regData: {
		type: Object,
		required: true,
		default: () => ({})
	} },
	setup(__props) {
		const props = __props;
		const fileIsImageFile = computed(() => {
			if (typeof props.regData.value === "string") return /\.(jpe?g|png|gif|webp|bmp|tiff|svg)$/i.test(props.regData.value);
			return false;
		});
		const filenameIsUrl = computed(() => {
			if (typeof props.regData.value !== "string") return false;
			try {
				const url = new URL(props.regData.value);
				return url.protocol === "http:" || url.protocol === "https:";
			} catch {
				return false;
			}
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(_attrs)}>`);
			if (__props.regData.input_type == "file") {
				_push(`<!--[-->`);
				if (unref(fileIsImageFile)) ssrRenderSlot(_ctx.$slots, "image", { src: __props.regData.value }, () => {
					_push(`<div class="w-full overflow-hidden rounded-xl border border-ink-100 shadow-sm"><img${ssrRenderAttr("src", __props.regData.value)} alt=""></div>`);
				}, _push, _parent);
				else ssrRenderSlot(_ctx.$slots, "url", { url: __props.regData.value }, () => {
					_push(`<div class="break-all">`);
					if (unref(filenameIsUrl)) _push(`<a${ssrRenderAttr("href", __props.regData.value)} target="_blank" class="text-brand-700 hover:underline">${ssrInterpolate(__props.regData.value)}</a>`);
					else _push(`<span>${ssrInterpolate(__props.regData.value)}</span>`);
					_push(`</div>`);
				}, _push, _parent);
				_push(`<!--]-->`);
			} else ssrRenderSlot(_ctx.$slots, "otherValue", { value: __props.regData.value }, () => {
				_push(`<div>${ssrInterpolate(__props.regData.value)}</div>`);
			}, _push, _parent);
			_push(`</div>`);
		};
	}
});
// app/components/my-registration/FieldValue.vue
var _sfc_setup = FieldValue_vue_vue_type_script_setup_true_lang_default.setup;
FieldValue_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/my-registration/FieldValue.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var FieldValue_default = Object.assign(FieldValue_vue_vue_type_script_setup_true_lang_default, { __name: "MyRegistrationFieldValue" });

export { FieldValue_default as F };
//# sourceMappingURL=FieldValue-CczuOXiH.mjs.map
