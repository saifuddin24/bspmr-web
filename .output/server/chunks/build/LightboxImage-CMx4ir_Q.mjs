import { v as defineComponent, D as ref, I as watch, a4 as ssrRenderSlot, Z as ssrRenderAttr, a7 as ssrRenderClass, af as ssrRenderTeleport, _ as ssrInterpolate, X as useSSRContext } from '../_/vue.mjs';

// app/components/LightboxImage.vue?vue&type=script&setup=true&lang.ts
var LightboxImage_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "LightboxImage",
	__ssrInlineRender: true,
	props: {
		src: {},
		thumbClass: { default: "size-28 rounded-xl object-cover ring-1 ring-ink-200 hover:ring-brand-500 transition" },
		overlayImgClass: { default: "" },
		alt: { default: "Image" },
		caption: { default: "" },
		showOriginalLink: {
			type: Boolean,
			default: true
		},
		defaultOpen: {
			type: Boolean,
			default: false
		}
	},
	setup(__props, { expose: __expose }) {
		const isOpen = ref(!!__props.defaultOpen);
		function open() {
			isOpen.value = true;
		}
		function close() {
			isOpen.value = false;
		}
		watch(isOpen, (v) => {});
		__expose({
			open,
			close
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[--><span class="inline-block">`);
			ssrRenderSlot(_ctx.$slots, "default", {}, () => {
				if (__props.src) _push(`<img${ssrRenderAttr("src", __props.src)}${ssrRenderAttr("alt", __props.alt || "Image")} class="${ssrRenderClass([__props.thumbClass, "cursor-zoom-in"])}" draggable="false">`);
				else _push(`<!---->`);
			}, _push, _parent);
			_push(`</span>`);
			ssrRenderTeleport(_push, (_push) => {
				if (isOpen.value) {
					_push(`<div class="fixed inset-0 z-1000 bg-ink-950/80 backdrop-blur-xs print:hidden" role="dialog" aria-modal="true"><button class="absolute right-4 top-4 flex size-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/20 focus:outline-hidden focus-visible:ring-4 focus-visible:ring-white/30" aria-label="Close"><i class="far fa-times"></i></button>`);
					if (__props.showOriginalLink && __props.src) _push(`<a${ssrRenderAttr("href", __props.src)} target="_blank" rel="noopener" class="absolute right-16 top-4 flex h-9 items-center rounded-full border border-white/25 bg-white/10 px-4 text-sm font-bold text-white transition-colors hover:bg-white/20 focus:outline-hidden focus-visible:ring-4 focus-visible:ring-white/30"> Open original </a>`);
					else _push(`<!---->`);
					_push(`<div class="h-full w-full flex items-center justify-center p-4">`);
					if (__props.src) _push(`<img${ssrRenderAttr("src", __props.src)}${ssrRenderAttr("alt", __props.caption || __props.alt || "Image preview")} class="${ssrRenderClass([__props.overlayImgClass, "max-h-[90vh] max-w-[90vw] object-contain rounded-xl shadow-2xl"])}" draggable="false">`);
					else _push(`<!---->`);
					_push(`</div>`);
					if (__props.caption) _push(`<p class="absolute bottom-6 left-1/2 max-w-[90vw] -translate-x-1/2 rounded-full bg-ink-950/60 px-4 py-1.5 text-sm text-white/90">${ssrInterpolate(__props.caption)}</p>`);
					else _push(`<!---->`);
					_push(`</div>`);
				} else _push(`<!---->`);
			}, "body", false, _parent);
			_push(`<!--]-->`);
		};
	}
});
// app/components/LightboxImage.vue
var _sfc_setup = LightboxImage_vue_vue_type_script_setup_true_lang_default.setup;
LightboxImage_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/LightboxImage.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var LightboxImage_default = Object.assign(LightboxImage_vue_vue_type_script_setup_true_lang_default, { __name: "LightboxImage" });

export { LightboxImage_default as L };
//# sourceMappingURL=LightboxImage-CMx4ir_Q.mjs.map
