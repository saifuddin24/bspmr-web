import { _ as _plugin_vue_export_helper_default, u as useNuxtApp, h as useRuntimeConfig } from '../virtual/entry.mjs';
import { u as useConferenceAdmin } from './useConferenceAdmin-CX2IG5gg.mjs';
import { t as toast } from './toast-CyL3Wpg9.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { H as Head_default } from './Head-BFc3ch5a.mjs';
import { I as ImageUpload_default } from './ImageUpload-Dx9DGjDp.mjs';
import { F as Field_default } from './Field-B5UEEx2S.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { v as defineComponent, n as inject, I as watch, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, $ as includeBooleanAttr, u as unref, a7 as ssrRenderClass, _ as ssrInterpolate, j as createVNode, a2 as createTextVNode, a3 as toDisplayString, Z as ssrRenderAttr, ac as withDirectives, O as isRef, ae as vModelText, ag as ssrRenderDynamicModel, a8 as ssrRenderStyle, E as computed, D as ref, r as reactive, X as useSSRContext } from '../_/vue.mjs';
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
import './UiPanelHead-DC94gYEF.mjs';
import './nuxt-link-ssr-render-D8MenVSh.mjs';
import './LaravelErrors-DQXplzNm.mjs';

// app/pages/conference-admin/[id]/certificates.vue?vue&type=script&setup=true&lang.ts
var certificates_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "certificates",
	__ssrInlineRender: true,
	setup(__props) {
		const conference = inject("conference");
		const config = useRuntimeConfig();
		const { api, base, imageUrl, errorMessage, formatDateTime } = useConferenceAdmin();
		const { $swal } = useNuxtApp();
		const url = computed(() => `${base}/conferences/${conference.value.id}`);
		const site = computed(() => config.public.conferenceUrl || "https://conference.bspmr.org");
		const certificates = ref([]);
		const template = reactive({
			background_image: null,
			settings: {
				name_top: 45,
				name_size: 44,
				name_color: "#0F2340",
				show_reg_no: true
			},
			signers: []
		});
		const saving = ref(false);
		const issuing = ref(false);
		const previewName = ref("Dr. Delegate Name");
		const backgroundFailed = ref(false);
		const backgroundLoading = ref(false);
		const backgroundUrl = computed(() => imageUrl(template.background_image));
		const previewSigners = computed(() => template.signers.filter((signer) => signer.name));
		const cqw = (px) => `${px / 1123 * 100}cqw`;
		watch(backgroundUrl, (value) => {
			backgroundFailed.value = false;
			backgroundLoading.value = !!value;
		});
		async function saveTemplate() {
			saving.value = true;
			try {
				await api.put(`${url.value}/certificate-template`, template);
				toast.success("Template saved");
			} catch (error) {
				$swal.fire("Could not save", errorMessage(error), "error");
			} finally {
				saving.value = false;
			}
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-7xl space-y-6" }, _attrs))} data-v-db66f50e>`);
			_push(ssrRenderComponent(Head_default, {
				title: "Certificates",
				subtitle: "Set your background, personalise the details and preview the certificate before saving."
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<button type="button" class="ui-btn-primary"${includeBooleanAttr(unref(saving) || unref(backgroundLoading) || unref(backgroundFailed)) ? " disabled" : ""} data-v-db66f50e${_scopeId}><i class="${ssrRenderClass([unref(saving) ? "fa-spinner fa-spin" : "fa-save", "far"])}" data-v-db66f50e${_scopeId}></i> ${ssrInterpolate(unref(saving) ? "Saving..." : "Save template")}</button>`);
					else return [createVNode("button", {
						type: "button",
						class: "ui-btn-primary",
						disabled: unref(saving) || unref(backgroundLoading) || unref(backgroundFailed),
						onClick: saveTemplate
					}, [createVNode("i", { class: ["far", unref(saving) ? "fa-spinner fa-spin" : "fa-save"] }, null, 2), createTextVNode(" " + toDisplayString(unref(saving) ? "Saving..." : "Save template"), 1)], 8, ["disabled"])];
				}),
				_: 1
			}, _parent));
			_push(`<section class="ui-card overflow-hidden" data-v-db66f50e><div class="grid xl:grid-cols-[320px_minmax(0,1fr)]" data-v-db66f50e><div class="min-w-0 divide-y divide-ink-100" data-v-db66f50e><section class="space-y-4 p-5" data-v-db66f50e><h3 class="flex items-center gap-2 text-sm font-extrabold text-ink-900" data-v-db66f50e><i class="far fa-image text-brand-600" data-v-db66f50e></i> Background</h3><p class="text-xs leading-relaxed text-ink-500" data-v-db66f50e>A4 landscape · 3508 × 2480 px recommended. Include your logos, title and signature lines in the design.</p>`);
			_push(ssrRenderComponent(ImageUpload_default, {
				modelValue: unref(template).background_image,
				"onUpdate:modelValue": ($event) => unref(template).background_image = $event,
				folder: "certificates",
				label: "Certificate background"
			}, null, _parent));
			_push(`</section><section class="space-y-4 p-5" data-v-db66f50e><h3 class="flex items-center gap-2 text-sm font-extrabold text-ink-900" data-v-db66f50e><i class="far fa-font text-brand-600" data-v-db66f50e></i> Delegate name</h3>`);
			_push(ssrRenderComponent(Field_default, { label: "Preview name" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<input${ssrRenderAttr("value", unref(previewName))} class="ui-input" placeholder="Dr. Delegate Name" data-v-db66f50e${_scopeId}>`);
					else return [withDirectives(createVNode("input", {
						"onUpdate:modelValue": ($event) => isRef(previewName) ? previewName.value = $event : null,
						class: "ui-input",
						placeholder: "Dr. Delegate Name"
					}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(previewName)]])];
				}),
				_: 1
			}, _parent));
			_push(`<div data-v-db66f50e><label for="certificate-name-top" class="mb-2 flex justify-between text-sm font-semibold text-ink-900" data-v-db66f50e> Position from top <span class="text-brand-700" data-v-db66f50e>${ssrInterpolate(unref(template).settings.name_top)}%</span></label><input id="certificate-name-top"${ssrRenderAttr("value", unref(template).settings.name_top)} type="range" min="0" max="100" step="1" class="w-full accent-brand-600" data-v-db66f50e></div><div class="grid grid-cols-2 gap-3" data-v-db66f50e>`);
			_push(ssrRenderComponent(Field_default, { label: "Size (px)" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<input${ssrRenderAttr("value", unref(template).settings.name_size)} type="number" min="10" max="120" class="ui-input" data-v-db66f50e${_scopeId}>`);
					else return [withDirectives(createVNode("input", {
						"onUpdate:modelValue": ($event) => unref(template).settings.name_size = $event,
						type: "number",
						min: "10",
						max: "120",
						class: "ui-input"
					}, null, 8, ["onUpdate:modelValue"]), [[
						vModelText,
						unref(template).settings.name_size,
						void 0,
						{ number: true }
					]])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Field_default, { label: "Colour" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<input${ssrRenderAttr("value", unref(template).settings.name_color)} type="color" class="h-[46px] w-full cursor-pointer rounded-xl border border-ink-200 bg-white p-1" data-v-db66f50e${_scopeId}>`);
					else return [withDirectives(createVNode("input", {
						"onUpdate:modelValue": ($event) => unref(template).settings.name_color = $event,
						type: "color",
						class: "h-[46px] w-full cursor-pointer rounded-xl border border-ink-200 bg-white p-1"
					}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(template).settings.name_color]])];
				}),
				_: 1
			}, _parent));
			_push(`</div><label class="flex items-start gap-2 text-sm text-ink-600" data-v-db66f50e><input${ssrRenderDynamicModel("checkbox", unref(template).settings.show_reg_no, void 0)} type="checkbox" class="mt-0.5 size-4 accent-brand-600" data-v-db66f50e> Print registration ID &amp; verification code </label></section><section class="space-y-4 p-5" data-v-db66f50e><div class="flex items-center justify-between gap-2" data-v-db66f50e><h3 class="text-sm font-extrabold text-ink-900" data-v-db66f50e>Signers</h3><button type="button" class="text-sm font-bold text-brand-700 hover:underline" data-v-db66f50e><i class="far fa-plus" data-v-db66f50e></i> Add signer </button></div><p class="text-xs leading-relaxed text-ink-500" data-v-db66f50e>Add only if signatures are not already part of the background.</p><!--[-->`);
			ssrRenderList(unref(template).signers, (s, i) => {
				_push(`<div class="space-y-3 rounded-xl border border-ink-100 bg-ink-50 p-3" data-v-db66f50e><div class="flex items-center justify-between" data-v-db66f50e><span class="text-xs font-bold uppercase tracking-wide text-ink-500" data-v-db66f50e>Signer ${ssrInterpolate(Number(i) + 1)}</span><button type="button" class="text-sm text-red-600"${ssrRenderAttr("aria-label", `Remove signer ${Number(i) + 1}`)} data-v-db66f50e><i class="far fa-times" data-v-db66f50e></i></button></div><input${ssrRenderAttr("value", s.name)} class="ui-input !bg-white" placeholder="Name"${ssrRenderAttr("aria-label", `Signer ${Number(i) + 1} name`)} data-v-db66f50e><input${ssrRenderAttr("value", s.designation)} class="ui-input !bg-white" placeholder="Designation"${ssrRenderAttr("aria-label", `Signer ${Number(i) + 1} designation`)} data-v-db66f50e>`);
				_push(ssrRenderComponent(ImageUpload_default, {
					modelValue: s.signature_image,
					"onUpdate:modelValue": ($event) => s.signature_image = $event,
					folder: "certificates",
					label: "Signature"
				}, null, _parent));
				_push(`</div>`);
			});
			_push(`<!--]--></section></div><div class="min-w-0 border-t border-ink-100 bg-ink-50 p-5 xl:border-l xl:border-t-0 xl:p-7" data-v-db66f50e><div class="mb-4 flex flex-wrap items-center justify-between gap-2" data-v-db66f50e><h3 class="text-sm font-extrabold text-ink-900" data-v-db66f50e>Live preview</h3><span class="rounded-full border border-ink-200 bg-white px-3 py-1 text-xs font-semibold text-ink-500" data-v-db66f50e>A4 · Landscape</span></div>`);
			if (unref(backgroundFailed)) _push(`<div role="alert" class="mb-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700" data-v-db66f50e> The background could not be loaded. Please use Change to upload the image again. </div>`);
			else _push(`<!---->`);
			if (unref(backgroundLoading)) _push(`<div role="status" class="mb-3 text-sm text-ink-500" data-v-db66f50e><i class="far fa-spinner fa-spin mr-1" data-v-db66f50e></i> Loading background...</div>`);
			else _push(`<!---->`);
			_push(`<div class="certificate-sheet" data-v-db66f50e>`);
			if (unref(backgroundUrl) && !unref(backgroundFailed)) _push(`<img${ssrRenderAttr("src", unref(backgroundUrl))} class="certificate-background" alt="" data-v-db66f50e>`);
			else _push(`<!---->`);
			if (!unref(backgroundUrl)) _push(`<!--[--><div class="sample-border" data-v-db66f50e></div><div class="sample-heading" style="${ssrRenderStyle({
				top: cqw(170),
				fontSize: cqw(40)
			})}" data-v-db66f50e>CERTIFICATE OF PARTICIPATION</div><p class="sample-copy" style="${ssrRenderStyle({
				top: cqw(230),
				fontSize: cqw(18)
			})}" data-v-db66f50e>This is to certify that</p><p class="sample-copy" style="${ssrRenderStyle({
				top: `calc(${unref(template).settings.name_top}% + ${cqw(60)})`,
				fontSize: cqw(17)
			})}" data-v-db66f50e> participated as a delegate in the<br data-v-db66f50e><strong data-v-db66f50e>${ssrInterpolate(unref(conference).title)}</strong></p><!--]-->`);
			else _push(`<!---->`);
			_push(`<p class="certificate-name" style="${ssrRenderStyle({
				top: `${unref(template).settings.name_top}%`,
				color: unref(template).settings.name_color,
				fontSize: cqw(unref(template).settings.name_size)
			})}" data-v-db66f50e>${ssrInterpolate(unref(previewName) || "Dr. Delegate Name")}</p>`);
			if (unref(previewSigners).length) {
				_push(`<div class="certificate-signers" style="${ssrRenderStyle({
					bottom: cqw(70),
					gap: cqw(80)
				})}" data-v-db66f50e><!--[-->`);
				ssrRenderList(unref(previewSigners), (signer, i) => {
					_push(`<div class="certificate-signer" style="${ssrRenderStyle({ width: cqw(220) })}" data-v-db66f50e>`);
					if (signer.signature_image) _push(`<img${ssrRenderAttr("src", unref(imageUrl)(signer.signature_image) || void 0)} alt="" style="${ssrRenderStyle({ height: cqw(50) })}" data-v-db66f50e>`);
					else _push(`<!---->`);
					_push(`<div class="signature-line" data-v-db66f50e></div><strong style="${ssrRenderStyle({ fontSize: cqw(15) })}" data-v-db66f50e>${ssrInterpolate(signer.name)}</strong><span style="${ssrRenderStyle({ fontSize: cqw(12) })}" data-v-db66f50e>${ssrInterpolate(signer.designation)}</span></div>`);
				});
				_push(`<!--]--></div>`);
			} else _push(`<!---->`);
			if (unref(template).settings.show_reg_no) _push(`<div class="certificate-meta" style="${ssrRenderStyle({
				fontSize: cqw(10),
				bottom: cqw(18),
				left: cqw(30),
				right: cqw(30)
			})}" data-v-db66f50e><span data-v-db66f50e>Reg. ID: ${ssrInterpolate(unref(conference).reg_no_prefix || "BSPMR")}-00001</span><span data-v-db66f50e>Verify: ${ssrInterpolate(unref(site))}/certificate/SAMPLE</span></div>`);
			else _push(`<!---->`);
			_push(`</div><p class="mt-4 text-center text-xs leading-relaxed text-ink-500" data-v-db66f50e>Sample details are shown for preview. Each issued certificate uses the delegate&#39;s registered name and verification code.</p></div></div></section><section class="space-y-4" data-v-db66f50e><div class="flex flex-wrap items-center justify-between gap-3" data-v-db66f50e><h2 class="text-lg font-extrabold text-ink-900" data-v-db66f50e>Issued certificates (${ssrInterpolate(unref(certificates).length)})</h2><button type="button" class="ui-btn-primary"${includeBooleanAttr(unref(issuing)) ? " disabled" : ""} data-v-db66f50e><i class="${ssrRenderClass([unref(issuing) ? "fa-spinner fa-spin" : "fa-certificate", "far"])}" data-v-db66f50e></i> Issue to all paid delegates </button></div>`);
			if (!unref(certificates).length) _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-certificate",
				message: "No certificate issued yet."
			}, null, _parent));
			else {
				_push(`<!--[--><div class="ui-card hidden overflow-x-auto md:block" data-v-db66f50e><table class="min-w-full text-sm" data-v-db66f50e><thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600" data-v-db66f50e><tr data-v-db66f50e><th class="px-4 py-3 text-left" data-v-db66f50e>Reg ID</th><th class="px-4 py-3 text-left" data-v-db66f50e>Name on certificate</th><th class="px-4 py-3 text-left" data-v-db66f50e>Issued</th><th class="px-4 py-3" data-v-db66f50e></th></tr></thead><tbody data-v-db66f50e><!--[-->`);
				ssrRenderList(unref(certificates), (cert) => {
					_push(`<tr class="border-t border-ink-100 hover:bg-ink-50" data-v-db66f50e><td class="px-4 py-3 font-mono text-xs" data-v-db66f50e>${ssrInterpolate(cert.registration?.reg_no)}</td><td class="px-4 py-3 font-semibold text-ink-900" data-v-db66f50e>${ssrInterpolate(cert.name_on_certificate)}</td><td class="px-4 py-3" data-v-db66f50e>${ssrInterpolate(unref(formatDateTime)(cert.issued_at))}</td><td class="px-4 py-3" data-v-db66f50e><div class="flex justify-end gap-1" data-v-db66f50e><a${ssrRenderAttr("href", `${unref(site)}/certificate/${cert.code}`)} target="_blank" class="flex size-9 items-center justify-center rounded-full text-ink-600 hover:bg-brand-50 hover:text-brand-700" aria-label="View" title="View" data-v-db66f50e><i class="far fa-eye" data-v-db66f50e></i></a><button type="button" class="flex size-9 items-center justify-center rounded-full text-ink-600 hover:bg-brand-50 hover:text-brand-700" aria-label="Edit name" title="Edit name" data-v-db66f50e><i class="far fa-edit" data-v-db66f50e></i></button><button type="button" class="flex size-9 items-center justify-center rounded-full text-red-600 hover:bg-red-50" aria-label="Revoke" title="Revoke" data-v-db66f50e><i class="far fa-ban" data-v-db66f50e></i></button></div></td></tr>`);
				});
				_push(`<!--]--></tbody></table></div><div class="space-y-3 md:hidden" data-v-db66f50e><!--[-->`);
				ssrRenderList(unref(certificates), (cert) => {
					_push(`<div class="ui-card space-y-2 p-4" data-v-db66f50e><p class="font-bold text-ink-900" data-v-db66f50e>${ssrInterpolate(cert.name_on_certificate)}</p><p class="flex justify-between gap-2 text-xs text-ink-500" data-v-db66f50e><span class="font-mono" data-v-db66f50e>${ssrInterpolate(cert.registration?.reg_no)}</span><span data-v-db66f50e>${ssrInterpolate(unref(formatDateTime)(cert.issued_at))}</span></p><div class="flex gap-2" data-v-db66f50e><a${ssrRenderAttr("href", `${unref(site)}/certificate/${cert.code}`)} target="_blank" class="ui-btn-outline flex-1 !py-2" data-v-db66f50e><i class="far fa-eye" data-v-db66f50e></i> View</a><button type="button" class="ui-btn-outline flex-1 !py-2" data-v-db66f50e><i class="far fa-edit" data-v-db66f50e></i> Edit</button><button type="button" class="ui-btn-outline !py-2 !text-red-600" aria-label="Revoke" data-v-db66f50e><i class="far fa-ban" data-v-db66f50e></i></button></div></div>`);
				});
				_push(`<!--]--></div><!--]-->`);
			}
			_push(`</section></div>`);
		};
	}
});
// app/pages/conference-admin/[id]/certificates.vue
var _sfc_setup = certificates_vue_vue_type_script_setup_true_lang_default.setup;
certificates_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/conference-admin/[id]/certificates.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var certificates_default = /*#__PURE__*/ _plugin_vue_export_helper_default(certificates_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-db66f50e"]]);

export { certificates_default as default };
//# sourceMappingURL=certificates-HroqwJYC.mjs.map
