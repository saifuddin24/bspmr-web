import { b as useRoute, u as useNuxtApp } from '../virtual/entry.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { A as A4_default } from './A4-BeQcyoA5.mjs';
import { u as useCertificateStore } from './certificate-_-RyDQXk.mjs';
import { u as useEventStore } from './event-BZ3ugBk3.mjs';
import { storeToRefs } from 'pinia';
import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, $ as includeBooleanAttr, u as unref, _ as ssrInterpolate, j as createVNode, a2 as createTextVNode, a3 as toDisplayString, Z as ssrRenderAttr, D as ref, r as reactive, E as computed, X as useSSRContext } from '../_/vue.mjs';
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

// app/pages/event-list/[id]/certificate-template.vue?vue&type=script&setup=true&lang.ts
var certificate_template_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "certificate-template",
	__ssrInlineRender: true,
	setup(__props) {
		const eventId = useRoute().params.id;
		const store = useCertificateStore();
		const eventStore = useEventStore();
		const { event: activeEvent } = storeToRefs(eventStore);
		const textIsEditable = ref(false);
		const bgFile = ref(null);
		const bgPreview = ref(null);
		const signers = reactive([]);
		const demoName = ref("Participant Name");
		const eventTitle = computed(() => activeEvent.value?.name ?? "");
		const previewSigners = computed(() => [...signers].sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0)));
		const defaultSettings = {
			participation_text: "Participation Certificate",
			presented_to_text: "This certificate is proudly presented to:",
			recognition_text: "In recognition of participation in the event",
			arranged_by_text: "Bangladesh Society of Physical Medicine and Rehabilitation (BSPMR)"
		};
		const certificateSettings = reactive({ ...defaultSettings });
		const serverSnapshot = ref({ ...defaultSettings });
		async function saveTemplate() {
			const payload = {
				backgroundFile: bgFile.value || void 0,
				signers: signers.map((s) => ({
					name: s.name,
					designation: s.designation || "",
					sort_order: s.sort_order ?? 0,
					signatureFile: s.signatureFile || void 0,
					signature_image_path: s.signature_image_path || void 0
				})),
				settings: certificateSettings
			};
			await store.upsertTemplate(eventId, payload);
			textIsEditable.value = false;
			const res = await store.fetchTemplate(eventId);
			bgPreview.value = res.template?.background_image_url || null;
			signers.splice(0);
			(res.signers || []).forEach((s) => signers.push({
				name: s.name,
				designation: s.designation || "",
				sort_order: s.sort_order ?? 0,
				signatureFile: null,
				signature_image_path: s.signature_image_path || null,
				signature_image_url: s.signature_image_url || null
			}));
			const incoming = {
				...defaultSettings,
				...res?.settings || {}
			};
			Object.keys(defaultSettings).forEach((k) => {
				certificateSettings[k] = incoming[k];
			});
			serverSnapshot.value = { ...incoming };
		}
		const { $apiClient } = useNuxtApp();
		const apiBase = computed(() => (($apiClient?.defaults)?.baseURL || "").replace(/\/+$/, ""));
		const logoSrc = ref("/logo.png");
		const qrDataUrl = ref(null);
		const isHttpUrl = (u) => !!u && /^https?:\/\//i.test(u);
		const bgResolvedForComponent = computed(() => {
			return isHttpUrl(bgPreview.value) ? bgPreview.value : null;
		});
		const signersResolvedForComponent = computed(() => previewSigners.value.map((s) => ({
			name: s.name,
			designation: s.designation || "",
			sort_order: s.sort_order ?? 0,
			_img: isHttpUrl(s.signature_image_url) ? s.signature_image_url : null
		})));
		const previewMeta = computed(() => ({
			code: "XXXX-XXXX",
			event: {
				id: activeEvent.value?.id ?? 0,
				name: eventTitle.value,
				started_date: activeEvent.value?.started_date ?? null
			},
			name_on_certificate: demoName.value,
			issued_at: null,
			has_file: false,
			download_url: "",
			template: void 0
		}));
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Certificate Template",
				subtitle: unref(activeEvent)?.name,
				crumbs: [
					{
						label: "Admin",
						to: "/admin"
					},
					{
						label: "Manage Events",
						to: "/event-list"
					},
					{ label: "Certificate Template" }
				]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(BackButton_default, null, null, _parent, _scopeId));
						_push(`<button type="button" class="ui-btn-primary"${includeBooleanAttr(unref(store).tplSaving) ? " disabled" : ""}${_scopeId}><i class="far fa-save"${_scopeId}></i> ${ssrInterpolate(unref(store).tplSaving ? "Saving..." : "Save Template")}</button>`);
					} else return [createVNode(BackButton_default), createVNode("button", {
						type: "button",
						class: "ui-btn-primary",
						disabled: unref(store).tplSaving,
						onClick: saveTemplate
					}, [createVNode("i", { class: "far fa-save" }), createTextVNode(" " + toDisplayString(unref(store).tplSaving ? "Saving..." : "Save Template"), 1)], 8, ["disabled"])];
				}),
				_: 1
			}, _parent));
			_push(`<section class="ui-card p-5 md:p-8"><div class="mb-5 flex flex-wrap items-center justify-between gap-3"><h2 class="text-lg font-extrabold text-ink-900">Texts</h2><div class="flex flex-wrap items-center gap-2"><button type="button" class="ui-btn-outline px-4 py-2 text-xs" title="Revert to last saved values from server"> Reset Changes </button><button type="button" class="ui-btn-outline px-4 py-2 text-xs" title="Use BSPMR defaults"> Use Defaults </button></div></div><div class="grid gap-5"><div><label for="ct-participation" class="ui-label">Participation Title</label><input id="ct-participation"${ssrRenderAttr("value", certificateSettings.participation_text)} type="text" class="ui-input text-center" placeholder="Participation Certificate"><p class="mt-1 text-xs text-ink-500"> হেডলাইনে যায় (e.g., “Participation Certificate”, “Certificate of Appreciation”) </p></div><div><label for="ct-presented" class="ui-label">Presented To</label><input id="ct-presented"${ssrRenderAttr("value", certificateSettings.presented_to_text)} type="text" class="ui-input text-center" placeholder="This certificate is proudly presented to:"><p class="mt-1 text-xs text-ink-500">নাম লাইনের উপরের সাবহেড</p></div><div><label for="ct-recognition" class="ui-label">Recognition Line</label><input id="ct-recognition"${ssrRenderAttr("value", certificateSettings.recognition_text)} type="text" class="ui-input text-center" placeholder="In recognition of participation in the event"><p class="mt-1 text-xs text-ink-500">ইভেন্টের শিরোনামের আগে ছোট লাইন</p></div><div><label for="ct-arranged" class="ui-label">Arranged By</label><input id="ct-arranged"${ssrRenderAttr("value", certificateSettings.arranged_by_text)} type="text" class="ui-input text-center" placeholder="Bangladesh Society of Physical Medicine and Rehabilitation (BSPMR)"><p class="mt-1 text-xs text-ink-500">সাইনেচারের আগে আয়োজকের নাম</p></div></div></section><section class="ui-card p-5 md:p-8"><div class="mb-5 flex flex-wrap items-center justify-between gap-3"><h2 class="text-lg font-extrabold text-ink-900">Signers</h2><button type="button" class="ui-btn-outline px-4 py-2"><i class="far fa-plus"></i> Add signer </button></div>`);
			if (signers.length === 0) _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-signature",
				message: "No signers yet. Click “Add signer”."
			}, null, _parent));
			else {
				_push(`<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"><!--[-->`);
				ssrRenderList(signers, (s, i) => {
					_push(`<div class="min-w-0 space-y-3 rounded-xl border border-ink-100 bg-ink-50 p-4"><div class="flex flex-col items-center justify-center gap-2"><div class="flex h-24 w-full items-center justify-center overflow-hidden rounded-lg border border-ink-200 bg-white">`);
					if (s.signature_image_url) _push(`<img${ssrRenderAttr("src", s.signature_image_url)} alt="Signature" class="max-h-24 object-contain">`);
					else _push(`<span class="text-xs text-ink-400">No signature</span>`);
					_push(`</div><input type="file" accept="image/*" class="block w-full text-xs text-ink-600 file:mr-2 file:rounded-full file:border-0 file:bg-ink-900 file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-white"></div><div><label class="ui-label">Name</label><input${ssrRenderAttr("value", s.name)} type="text" class="ui-input bg-white" placeholder="e.g., Dr. Jane Doe"></div><div><label class="ui-label">Designation</label><input${ssrRenderAttr("value", s.designation)} type="text" class="ui-input bg-white" placeholder="e.g., Convener"></div><div><label class="ui-label">Sort order</label><input${ssrRenderAttr("value", s.sort_order)} type="number" min="0" class="ui-input bg-white"></div><div class="flex justify-end"><button type="button" class="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-4 py-2 text-sm font-bold text-red-600 transition-colors hover:bg-red-100"><i class="far fa-trash-alt"></i> Remove </button></div></div>`);
				});
				_push(`<!--]--></div>`);
			}
			_push(`</section><section class="ui-card p-5 md:p-8"><h2 class="mb-5 text-lg font-extrabold text-ink-900">Background</h2><div class="grid grid-cols-1 gap-5 sm:grid-cols-[260px_1fr]"><div class="aspect-video w-full overflow-hidden rounded-xl border border-ink-100 bg-ink-50">`);
			if (bgPreview.value) _push(`<img${ssrRenderAttr("src", bgPreview.value)} alt="Background" class="size-full object-cover">`);
			else _push(`<div class="flex size-full items-center justify-center px-3 text-center text-sm text-ink-400"> No background selected </div>`);
			_push(`</div><div class="flex min-w-0 flex-col justify-between gap-3"><input type="file" accept="image/*" class="block w-full text-sm text-ink-600 file:mr-3 file:rounded-full file:border-0 file:bg-ink-900 file:px-4 file:py-2 file:text-sm file:font-bold file:text-white hover:file:bg-ink-800"><p class="text-xs text-ink-500">সুপারিশ: 3508×2480px (A4 @300dpi), PNG/JPG.</p><p class="rounded-xl bg-amber-50 px-3 py-2 text-xs text-amber-700"> Note: লোকাল ফাইল সিলেক্ট করলে কম্পোনেন্টে fallback দেখাবে; Save দিলে server URL এ আপডেট হলে প্রিভিউতে ব্যাকগ্রাউন্ড/সিগনেচার দেখা যাবে। </p></div></div></section><section class="ui-card p-5 md:p-8"><h2 class="mb-5 text-lg font-extrabold text-ink-900">Live Preview (A4)</h2><div class="overflow-x-auto">`);
			_push(ssrRenderComponent(A4_default, {
				meta: previewMeta.value,
				"bg-resolved": bgResolvedForComponent.value,
				signers: signersResolvedForComponent.value,
				"certificate-settings": certificateSettings,
				code: previewMeta.value.code,
				"api-base": apiBase.value,
				"logo-src": logoSrc.value,
				"qr-data-url": qrDataUrl.value,
				"verify-url": "",
				landscape: true,
				width: 1123,
				height: 794,
				"top-offset-px": 200
			}, null, _parent));
			_push(`</div></section></div>`);
		};
	}
});
// app/pages/event-list/[id]/certificate-template.vue
var _sfc_setup = certificate_template_vue_vue_type_script_setup_true_lang_default.setup;
certificate_template_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/event-list/[id]/certificate-template.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var certificate_template_default = certificate_template_vue_vue_type_script_setup_true_lang_default;

export { certificate_template_default as default };
//# sourceMappingURL=certificate-template-C8LL_8Wa.mjs.map
