import { _ as _plugin_vue_export_helper_default, g as useHead } from '../virtual/entry.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, a8 as ssrRenderStyle, Z as ssrRenderAttr, u as unref, _ as ssrInterpolate, D as ref, E as computed, X as useSSRContext } from '../_/vue.mjs';

// app/libs/event-certificates-right-logs.ts
var rightLogos = {
	34: "/bmuLogo.png",
	35: "/bmuLogo.png"
};
// app/components/certificate/A4.vue?vue&type=script&setup=true&lang.ts
var A4_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "A4",
	__ssrInlineRender: true,
	props: {
		meta: {},
		bgResolved: {},
		signers: {},
		certificateSettings: {},
		code: {},
		apiBase: {},
		logoSrc: {},
		verifyUrl: {},
		qrDataUrl: {},
		landscape: { type: Boolean },
		width: {},
		height: {},
		topOffsetPx: {}
	},
	setup(__props, { expose: __expose }) {
		useHead({ link: [
			{
				key: "gvibes-preconnect-1",
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				key: "gvibes-preconnect-2",
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossorigin: ""
			},
			{
				key: "gvibes-stylesheet",
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap"
			}
		] });
		/** ---------- Types (same as your page) ---------- */
		const props = __props;
		const A4 = {
			w: props.width ?? 1123,
			h: props.height ?? 794
		};
		const a4Ref = ref(null);
		const a4Scale = ref(1);
		const a4WrapperStyle = computed(() => ({
			width: `${A4.w}px`,
			height: `${A4.h}px`,
			transform: `scale(${a4Scale.value})`,
			transformOrigin: "top left"
		}));
		function computeScale() {
			const vw = (void 0).innerWidth - 24;
			const usedTop = (props.topOffsetPx ?? 120) + 24;
			const vh = (void 0).innerHeight - usedTop;
			const s = Math.min(vw / A4.w, vh / A4.h, 1);
			a4Scale.value = Number.isFinite(s) && s > 0 ? s : 1;
		}
		/** Expose inner A4 element for html2pdf target */
		__expose({
			a4El: a4Ref,
			reflow: computeScale,
			scale: a4Scale
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({
				class: "relative w-full overflow-hidden print:block",
				style: { minHeight: "calc(100vh - 120px)" }
			}, _attrs))} data-v-e78674cb><div class="a4-wrapper relative box-border mx-auto" style="${ssrRenderStyle(a4WrapperStyle.value)}" data-v-e78674cb><section class="a4-canvas overflow-hidden bg-white shadow-xl shadow-ink-900/10 print:shadow-none border border-ink-200" style="${ssrRenderStyle(__props.bgResolved ? `background-image: url('${__props.apiBase}/s3-file?url=${encodeURIComponent(__props.bgResolved)}'); background-size: contain;` : "")}" data-v-e78674cb>`);
			if (!__props.bgResolved) _push(`<div class="absolute inset-0 bg-white pointer-events-none" data-v-e78674cb><div class="absolute inset-4 rounded-2xl border border-brand-300" data-v-e78674cb></div><div class="absolute inset-0 bg-linear-to-br from-brand-50 via-white to-ink-100" data-v-e78674cb></div><div class="absolute inset-10 rounded-xl border-4 border-dashed border-brand-200" data-v-e78674cb></div></div>`);
			else _push(`<!---->`);
			_push(`<div class="absolute w-full inset-0" data-v-e78674cb><div class="flex w-full justify-between pt-14 px-20" data-v-e78674cb>`);
			if (__props.logoSrc) _push(`<img${ssrRenderAttr("src", __props.logoSrc || "/logo.png")} alt="Logo" class="size-20" data-v-e78674cb>`);
			else _push(`<!---->`);
			_push(`<div class="inline-flex gap-2" data-v-e78674cb>`);
			if (__props.qrDataUrl && __props.verifyUrl) _push(`<a${ssrRenderAttr("href", __props.verifyUrl)} target="_blank" rel="noopener" class="text-center" data-v-e78674cb><img${ssrRenderAttr("src", __props.qrDataUrl)} alt="Scan to verify" class="size-20 bg-white p-2 mx-auto" data-v-e78674cb><p class="text-xs text-ink-500" data-v-e78674cb>Scan to verify</p></a>`);
			else _push(`<!---->`);
			if (unref(rightLogos)[__props.meta?.event?.id]) _push(`<img${ssrRenderAttr("src", unref(rightLogos)[__props.meta?.event?.id])} alt="Logo" class="w-24" data-v-e78674cb>`);
			else _push(`<!---->`);
			_push(`</div></div></div><div class="absolute top-10 inset-0 p-14" data-v-e78674cb><div class="grid gap-4 text-center w-full" data-v-e78674cb><div data-v-e78674cb><h2 class="text-center text-6xl font-bold text-ink-700 uppercase" data-v-e78674cb> Certificate </h2></div><p class="text-center text-xl font-bold text-ink-900" data-v-e78674cb>${ssrInterpolate(__props.certificateSettings && __props.certificateSettings.participation_text || "For Participation")}</p><p data-v-e78674cb>${ssrInterpolate(__props.certificateSettings && __props.certificateSettings.presented_to_text || "This certificate is proudly presented to:")}</p><div data-v-e78674cb><div class="name-fancy text-5xl text-ink-950" data-v-e78674cb>${ssrInterpolate(__props.meta.name_on_certificate)}</div><p class="text-ink-300" data-v-e78674cb> __________________________________________________________ </p></div><div data-v-e78674cb><p class="text-sm tracking-wider text-ink-600" data-v-e78674cb>${ssrInterpolate(__props.certificateSettings && __props.certificateSettings.recognition_text || "In recognition of participation in the event")}</p><h4 class="text-2xl font-bold text-ink-950" data-v-e78674cb>${ssrInterpolate(__props.meta.event?.name || "")}</h4></div><div class="flex justify-center gap-2 text-sm text-ink-600" data-v-e78674cb><i class="fas fa-calendar-alt" data-v-e78674cb></i><p data-v-e78674cb>${ssrInterpolate(__props.meta.event?.started_date ? new Date(__props.meta.event.started_date).toLocaleDateString("en-GB") : "")}</p></div><p class="text-ink-300" data-v-e78674cb> __________________________________________________________ </p><div class="text-center" data-v-e78674cb><p data-v-e78674cb>Arranged by:</p><p class="font-bold" data-v-e78674cb>${ssrInterpolate(__props.certificateSettings && __props.certificateSettings.arranged_by_text || "Bangladesh Society of Physical Medicine and Rehabilitation (BSPMR)")}</p></div></div></div><div class="absolute left-8 right-8 top-[155mm]" data-v-e78674cb><div class="flex flex-wrap items-start justify-evenly gap-4" data-v-e78674cb><!--[-->`);
			ssrRenderList(__props.signers, (s, i) => {
				_push(`<div class="w-[50mm] text-center" data-v-e78674cb>`);
				if (s._img) _push(`<img${ssrRenderAttr("src", `${__props.apiBase}/s3-file?url=${encodeURIComponent(s._img)}`)} alt="Signature" class="mx-auto h-14 object-contain" data-v-e78674cb>`);
				else _push(`<div class="mx-auto h-14 flex items-center justify-center text-xs text-ink-400" data-v-e78674cb> Signature </div>`);
				_push(`<div class="mt-2 border-b border-ink-500/70" data-v-e78674cb></div><div class="mt-1 font-semibold text-ink-900 text-sm" data-v-e78674cb>${ssrInterpolate(s.name)}</div><div class="text-xs text-ink-600" data-v-e78674cb>${ssrInterpolate(s.designation || "")}</div></div>`);
			});
			_push(`<!--]--></div></div><div class="absolute bottom-4 w-full text-xs flex justify-between px-14 text-ink-500" data-v-e78674cb><p class="text-xs" data-v-e78674cb> Verification Code: <span class="ml-1 font-mono tracking-wider" data-v-e78674cb>${ssrInterpolate(__props.meta.code)}</span></p><p data-v-e78674cb>This certificate is generated by BSPMR website: www.bspmr.org</p></div></section></div></div>`);
		};
	}
});
// app/components/certificate/A4.vue
var _sfc_setup = A4_vue_vue_type_script_setup_true_lang_default.setup;
A4_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/certificate/A4.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var A4_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(A4_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-e78674cb"]]), { __name: "CertificateA4" });

export { A4_default as A };
//# sourceMappingURL=A4-BeQcyoA5.mjs.map
