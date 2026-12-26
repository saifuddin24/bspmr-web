import { b as useRoute, u as useNuxtApp } from '../virtual/entry.mjs';
import { U as UiPageHero_default } from './UiPageHero-B6vsO87w.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { A as A4_default } from './A4-BeQcyoA5.mjs';
import { u as useCertificateStore } from './certificate-_-RyDQXk.mjs';
import { v as defineComponent, g as ssrRenderComponent, y as withCtx, j as createVNode, a2 as createTextVNode, u as unref, D as ref, E as computed, X as useSSRContext } from '../_/vue.mjs';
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
import './render-list-T7RaFHiu.mjs';

// app/pages/certificates/[code].vue?vue&type=script&setup=true&lang.ts
var _code__vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "[code]",
	__ssrInlineRender: true,
	setup(__props) {
		const code = useRoute().params.code;
		const store = useCertificateStore();
		/** ---------- Types (local) ---------- */
		const meta = ref(null);
		const fetched = ref(false);
		const certificateSettings = ref({});
		const loading = computed(() => store.loading);
		const error = computed(() => store.error);
		/** ---------- URL helpers ---------- */
		const { $apiClient } = useNuxtApp();
		const apiBase = computed(() => (($apiClient?.defaults)?.baseURL || "").replace(/\/+$/, ""));
		const baseOrigin = computed(() => {
			try {
				const b = ($apiClient?.defaults)?.baseURL || (void 0).location.origin;
				return new URL(b, (void 0).location.origin).origin;
			} catch {
				return (void 0).location.origin;
			}
		});
		function toAbsUrl(u) {
			if (!u) return null;
			if (/^https?:\/\//i.test(u)) return u;
			const rel = u.startsWith("/") ? u : `/${u}`;
			return `${baseOrigin.value}${rel}`;
		}
		function resolveStorageUrl(path) {
			if (!path) return null;
			if (path.startsWith("/storage/")) return toAbsUrl(path);
			if (path.startsWith("storage/")) return toAbsUrl(`/${path}`);
			return toAbsUrl(`/storage/${path.replace(/^public\//, "")}`);
		}
		const tplFromMeta = computed(() => meta.value?.template || null);
		const bgResolved = computed(() => {
			return toAbsUrl(tplFromMeta.value?.background_image_url || null) || resolveStorageUrl(tplFromMeta.value?.background_image_path || null);
		});
		const tplSigners = computed(() => {
			return [...tplFromMeta.value?.signers || []].map((s) => ({
				...s,
				_img: toAbsUrl(s.signature_image_url || null) || resolveStorageUrl(s.signature_image_path || null)
			})).sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));
		});
		/** ---------- Logo + QR ---------- */
		const logoSrc = ref("/logo.png");
		const qrDataUrl = ref(null);
		const origin = ref("");
		const verifyUrl = computed(() => origin.value ? `${origin.value}/certificates/${code}` : "");
		/** ---------- Actions ---------- */
		function onPrint() {
			(void 0).print();
		}
		const certRef = ref(null);
		async function onExportPdf() {
			const target = certRef.value?.a4El;
			if (!target) return;
			(0, (await import('../_/html2pdf.mjs').then(function (n) { return n.h; })).default)().set({
				margin: 0,
				filename: `certificate-${code}.pdf`,
				image: {
					type: "jpeg",
					quality: .98
				},
				html2canvas: {
					scale: 2,
					useCORS: true,
					proxy: `${apiBase.value}/h2c-proxy`
				},
				jsPDF: {
					unit: "mm",
					format: "a4",
					orientation: "landscape"
				},
				pagebreak: { mode: [
					"avoid-all",
					"css",
					"legacy"
				] }
			}).from(target).save();
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[-->`);
			_push(ssrRenderComponent(UiPageHero_default, {
				eyebrow: "Verification",
				title: "Certificate",
				subtitle: "Official BSPMR event certificate. Scan the QR code on it to verify authenticity.",
				crumbs: [{ label: "Certificate" }]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<button type="button" class="ui-btn-ghost-dark"${_scopeId}><i class="far fa-print"${_scopeId}></i> Print </button><button type="button" class="ui-btn-primary"${_scopeId}><i class="far fa-file-download"${_scopeId}></i> Download PDF </button>`);
					else return [createVNode("button", {
						type: "button",
						class: "ui-btn-ghost-dark",
						onClick: onPrint
					}, [createVNode("i", { class: "far fa-print" }), createTextVNode(" Print ")]), createVNode("button", {
						type: "button",
						class: "ui-btn-primary",
						onClick: onExportPdf
					}, [createVNode("i", { class: "far fa-file-download" }), createTextVNode(" Download PDF ")])];
				}),
				_: 1
			}, _parent));
			_push(`<section class="px-3 py-10 print:p-0">`);
			if (loading.value || !fetched.value) {
				_push(`<div class="wrap">`);
				_push(ssrRenderComponent(common_default, null, null, _parent));
				_push(`</div>`);
			} else if (!meta.value) {
				_push(`<div class="wrap">`);
				_push(ssrRenderComponent(UiEmpty_default, {
					tone: "error",
					icon: "fa-certificate",
					message: error.value || "সার্টিফিকেট পাওয়া যায়নি"
				}, null, _parent));
				_push(`</div>`);
			} else _push(ssrRenderComponent(A4_default, {
				ref_key: "certRef",
				ref: certRef,
				meta: meta.value,
				bgResolved: bgResolved.value,
				signers: tplSigners.value,
				certificateSettings: certificateSettings.value,
				code: unref(code),
				apiBase: apiBase.value,
				logoSrc: logoSrc.value,
				qrDataUrl: qrDataUrl.value,
				verifyUrl: verifyUrl.value,
				landscape: true,
				width: 1123,
				height: 794,
				topOffsetPx: 120
			}, null, _parent));
			_push(`</section><!--]-->`);
		};
	}
});
// app/pages/certificates/[code].vue
var _sfc_setup = _code__vue_vue_type_script_setup_true_lang_default.setup;
_code__vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/certificates/[code].vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var _code__default = _code__vue_vue_type_script_setup_true_lang_default;

export { _code__default as default };
//# sourceMappingURL=_code_-BlhPve10.mjs.map
