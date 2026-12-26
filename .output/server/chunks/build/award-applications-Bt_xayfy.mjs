import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { u as useConferenceAdmin } from './useConferenceAdmin-CX2IG5gg.mjs';
import { u as useNuxtApp, N as NuxtLink } from '../virtual/entry.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { H as Head_default } from './Head-BFc3ch5a.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { P as Pager_default } from './Pager-C523Anqp.mjs';
import { v as defineComponent, n as inject, I as watch, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, u as unref, j as createVNode, a2 as createTextVNode, Z as ssrRenderAttr, $ as includeBooleanAttr, a0 as ssrLooseContain, a1 as ssrLooseEqual, _ as ssrInterpolate, a7 as ssrRenderClass, r as reactive, D as ref, E as computed, X as useSSRContext } from '../_/vue.mjs';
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

// app/pages/conference-admin/[id]/award-applications.vue?vue&type=script&setup=true&lang.ts
var award_applications_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "award-applications",
	__ssrInlineRender: true,
	setup(__props) {
		const conference = inject("conference");
		const { api, base, errorMessage, formatDateTime } = useConferenceAdmin();
		const { $swal } = useNuxtApp();
		const filters = reactive({
			search: "",
			status: "",
			award: "",
			page: 1
		});
		const result = ref(null);
		const awards = ref([]);
		const loading = ref(false);
		const selected = ref(null);
		const saving = ref(false);
		const url = computed(() => `${base}/conferences/${conference.value.id}`);
		const statuses = [
			"submitted",
			"shortlisted",
			"rejected",
			"winner"
		];
		const statusClass = {
			submitted: "bg-brand-50 text-brand-700",
			shortlisted: "bg-amber-50 text-amber-700",
			rejected: "bg-ink-100 text-ink-600",
			winner: "bg-green-50 text-green-700"
		};
		async function load() {
			loading.value = true;
			try {
				const { data } = await api.get(`${url.value}/award-applications`, { params: filters });
				result.value = data;
			} catch (error) {
				$swal.fire("Error", errorMessage(error), "error");
			} finally {
				loading.value = false;
			}
		}
		let searchTimer;
		watch(() => [filters.status, filters.award], () => {
			filters.page = 1;
			load();
		});
		watch(() => filters.search, () => {
			clearTimeout(searchTimer);
			searchTimer = setTimeout(() => {
				filters.page = 1;
				load();
			}, 400);
		});
		function goTo(page) {
			filters.page = page;
			load();
		}
		const isUrl = (value) => typeof value === "string" && /^https?:\/\//.test(value);
		const reference = (a) => `AWD-${String(a.id).padStart(5, "0")}`;
		const textAnswers = computed(() => (selected.value?.answers || []).filter((a) => a.type !== "file"));
		const fileAnswers = computed(() => (selected.value?.answers || []).filter((a) => a.type === "file"));
		const extension = (url) => (url.split("?")[0].split(".").pop() || "").toLowerCase();
		const fileType = (url) => `${extension(url).toUpperCase()} file`;
		const fileIcon = (value) => {
			if (typeof value !== "string" || !value) return "fa-file";
			const ext = extension(value);
			if (ext === "pdf") return "fa-file-pdf";
			if (["doc", "docx"].includes(ext)) return "fa-file-word";
			if ([
				"jpg",
				"jpeg",
				"png"
			].includes(ext)) return "fa-file-image";
			return "fa-file";
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(Head_default, { title: "Award applications" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderNuxtLink(NuxtLink, {
						to: `/conference-admin/${unref(conference).id}/awards`,
						class: "ui-btn-outline"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-trophy"${_scopeId}></i> Prizes &amp; awards`);
							else return [createVNode("i", { class: "far fa-trophy" }), createTextVNode(" Prizes & awards")];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(NuxtLink, {
						to: `/conference-admin/${unref(conference).id}/awards`,
						class: "ui-btn-outline"
					}, {
						default: withCtx(() => [createVNode("i", { class: "far fa-trophy" }), createTextVNode(" Prizes & awards")]),
						_: 1
					}, 8, ["to"])];
				}),
				_: 1
			}, _parent));
			_push(`<div class="ui-card flex flex-wrap items-center gap-3 p-4"><input${ssrRenderAttr("value", unref(filters).search)} class="ui-input min-w-0 flex-1 basis-60" placeholder="Search name, mobile, email"><select class="ui-input md:!w-64"><option value=""${includeBooleanAttr(Array.isArray(unref(filters).award) ? ssrLooseContain(unref(filters).award, "") : ssrLooseEqual(unref(filters).award, "")) ? " selected" : ""}>All awards</option><!--[-->`);
			ssrRenderList(unref(awards), (a) => {
				_push(`<option${ssrRenderAttr("value", a.id)}${includeBooleanAttr(Array.isArray(unref(filters).award) ? ssrLooseContain(unref(filters).award, a.id) : ssrLooseEqual(unref(filters).award, a.id)) ? " selected" : ""}>${ssrInterpolate(a.name)}</option>`);
			});
			_push(`<!--]--></select><select class="ui-input md:!w-44"><option value=""${includeBooleanAttr(Array.isArray(unref(filters).status) ? ssrLooseContain(unref(filters).status, "") : ssrLooseEqual(unref(filters).status, "")) ? " selected" : ""}>All status</option><!--[-->`);
			ssrRenderList(statuses, (s) => {
				_push(`<option${ssrRenderAttr("value", s)} class="capitalize"${includeBooleanAttr(Array.isArray(unref(filters).status) ? ssrLooseContain(unref(filters).status, s) : ssrLooseEqual(unref(filters).status, s)) ? " selected" : ""}>${ssrInterpolate(s)}</option>`);
			});
			_push(`<!--]--></select></div>`);
			if (unref(loading) && !unref(result)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (unref(result) && !unref(result).data.length) _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-inbox",
				message: "No application yet."
			}, null, _parent));
			else if (unref(result)) {
				_push(`<!--[--><div class="ui-card hidden overflow-x-auto md:block"><table class="min-w-full text-sm"><thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600"><tr><th class="px-4 py-3 text-left">Ref</th><th class="px-4 py-3 text-left">Applicant</th><th class="px-4 py-3 text-left">Award</th><th class="px-4 py-3 text-left">Status</th><th class="px-4 py-3 text-left">Submitted</th></tr></thead><tbody><!--[-->`);
				ssrRenderList(unref(result).data, (a) => {
					_push(`<tr class="cursor-pointer border-t border-ink-100 hover:bg-ink-50"><td class="whitespace-nowrap px-4 py-3 font-mono text-xs">${ssrInterpolate(reference(a))}</td><td class="px-4 py-3"><p class="font-bold text-ink-900">${ssrInterpolate(a.name)}</p><p class="text-xs text-ink-600">${ssrInterpolate(a.phone)} · ${ssrInterpolate(a.email)}</p></td><td class="px-4 py-3">${ssrInterpolate(a.category?.name)}</td><td class="px-4 py-3"><span class="${ssrRenderClass([statusClass[a.status], "rounded-full px-2.5 py-1 text-xs font-bold capitalize"])}">${ssrInterpolate(a.status)}</span></td><td class="whitespace-nowrap px-4 py-3">${ssrInterpolate(unref(formatDateTime)(a.created_at))}</td></tr>`);
				});
				_push(`<!--]--></tbody></table></div><div class="space-y-3 md:hidden"><!--[-->`);
				ssrRenderList(unref(result).data, (a) => {
					_push(`<button type="button" class="ui-card block w-full space-y-2 p-4 text-left"><div class="flex items-start justify-between gap-3"><div class="min-w-0"><p class="font-bold text-ink-900">${ssrInterpolate(a.name)}</p><p class="break-words text-xs text-ink-600">${ssrInterpolate(a.phone)} · ${ssrInterpolate(a.email)}</p></div><span class="${ssrRenderClass([statusClass[a.status], "shrink-0 rounded-full px-2.5 py-1 text-xs font-bold capitalize"])}">${ssrInterpolate(a.status)}</span></div><p class="text-sm text-ink-700">${ssrInterpolate(a.category?.name)}</p><p class="flex justify-between gap-2 text-xs text-ink-500"><span class="font-mono">${ssrInterpolate(reference(a))}</span><span>${ssrInterpolate(unref(formatDateTime)(a.created_at))}</span></p></button>`);
				});
				_push(`<!--]--></div><!--]-->`);
			} else _push(`<!---->`);
			_push(ssrRenderComponent(Pager_default, {
				result: unref(result),
				onGo: goTo
			}, null, _parent));
			if (unref(selected)) {
				_push(`<div class="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/60 p-4 backdrop-blur-xs"><div class="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl shadow-ink-950/30"><div class="flex items-start justify-between gap-4 bg-ink-900 px-5 py-5 text-white md:px-6"><div class="min-w-0"><p class="text-xs font-bold uppercase tracking-wide text-brand-300">${ssrInterpolate(unref(selected).category?.name)}</p><h3 class="truncate text-xl font-extrabold">${ssrInterpolate(unref(selected).name)}</h3><p class="mt-1 text-sm text-ink-200"><span class="font-mono">${ssrInterpolate(reference(unref(selected)))}</span> · Submitted ${ssrInterpolate(unref(formatDateTime)(unref(selected).created_at))}</p></div><div class="flex shrink-0 items-center gap-3"><span class="${ssrRenderClass([statusClass[unref(selected).status], "hidden rounded-full px-2.5 py-1 text-xs font-bold capitalize sm:inline-block"])}">${ssrInterpolate(unref(selected).status)}</span><button type="button" class="flex size-9 items-center justify-center rounded-full bg-white/10 hover:bg-white/20" aria-label="Close"><i class="far fa-times"></i></button></div></div><div class="flex-1 space-y-5 overflow-y-auto p-5 md:p-6"><section><h4 class="mb-2 text-xs font-bold uppercase tracking-wide text-ink-500">Applicant</h4><div class="grid gap-3 rounded-xl border border-ink-100 bg-ink-50 p-4 text-sm sm:grid-cols-3"><div><p class="text-xs text-ink-500">Mobile</p><a${ssrRenderAttr("href", `tel:${unref(selected).phone}`)} class="font-semibold text-ink-900 hover:text-brand-700">${ssrInterpolate(unref(selected).phone)}</a></div><div class="min-w-0"><p class="text-xs text-ink-500">Email</p><a${ssrRenderAttr("href", `mailto:${unref(selected).email}`)} class="block truncate font-semibold text-ink-900 hover:text-brand-700">${ssrInterpolate(unref(selected).email)}</a></div><div><p class="text-xs text-ink-500">BMDC no.</p><p class="font-semibold text-ink-900">${ssrInterpolate(unref(selected).bmdc_no || "—")}</p></div></div></section>`);
				if (unref(textAnswers).length) {
					_push(`<section><h4 class="mb-2 text-xs font-bold uppercase tracking-wide text-ink-500">Application details</h4><div class="divide-y divide-ink-100 rounded-xl border border-ink-100 text-sm"><!--[-->`);
					ssrRenderList(unref(textAnswers), (answer) => {
						_push(`<div class="grid gap-1 px-4 py-3 sm:grid-cols-3 sm:gap-4"><p class="text-ink-500">${ssrInterpolate(answer.label)}</p>`);
						if (answer.value === null || answer.value === "") _push(`<p class="text-ink-400 sm:col-span-2">Not provided</p>`);
						else _push(`<p class="whitespace-pre-line break-words font-medium text-ink-900 sm:col-span-2">${ssrInterpolate(answer.value)}</p>`);
						_push(`</div>`);
					});
					_push(`<!--]--></div></section>`);
				} else _push(`<!---->`);
				if (unref(fileAnswers).length) {
					_push(`<section><h4 class="mb-2 text-xs font-bold uppercase tracking-wide text-ink-500">Documents</h4><div class="grid gap-3 sm:grid-cols-2"><!--[-->`);
					ssrRenderList(unref(fileAnswers), (answer) => {
						_push(`<div class="${ssrRenderClass([isUrl(answer.value) ? "" : "bg-ink-50", "flex items-center gap-3 rounded-xl border border-ink-100 p-3"])}"><span class="${ssrRenderClass([isUrl(answer.value) ? "bg-brand-50 text-brand-700" : "bg-ink-100 text-ink-400", "flex size-10 shrink-0 items-center justify-center rounded-lg text-lg"])}"><i class="${ssrRenderClass([fileIcon(answer.value), "far"])}"></i></span><div class="min-w-0 flex-1"><p class="truncate text-sm font-semibold text-ink-900">${ssrInterpolate(answer.label)}</p><p class="text-xs text-ink-500">${ssrInterpolate(isUrl(answer.value) ? fileType(answer.value) : "Not uploaded")}</p></div>`);
						if (isUrl(answer.value)) _push(`<a${ssrRenderAttr("href", answer.value)} target="_blank" rel="noopener" class="ui-btn-outline shrink-0 !px-3 !py-1.5"><i class="far fa-external-link-alt"></i> View </a>`);
						else _push(`<!---->`);
						_push(`</div>`);
					});
					_push(`<!--]--></div></section>`);
				} else _push(`<!---->`);
				_push(`<section class="space-y-3"><h4 class="text-xs font-bold uppercase tracking-wide text-ink-500">Review</h4><div class="flex flex-wrap gap-2"><!--[-->`);
				ssrRenderList(statuses, (s) => {
					_push(`<button type="button" class="${ssrRenderClass([unref(selected).status === s ? "border-brand-600 bg-brand-600 text-white" : "border-ink-200 text-ink-700 hover:border-ink-900", "rounded-full border px-4 py-1.5 text-sm font-bold capitalize transition-colors"])}">${ssrInterpolate(s)}</button>`);
				});
				_push(`<!--]--></div><textarea rows="3" class="ui-input" placeholder="Internal note (not shown to the applicant)">${ssrInterpolate(unref(selected).admin_note)}</textarea></section></div><div class="flex items-center justify-between gap-2 border-t border-ink-100 bg-ink-50 px-5 py-3 md:px-6"><button type="button" class="text-sm font-bold text-red-600 hover:underline"><i class="far fa-trash"></i> Delete</button><div class="flex gap-2"><button type="button" class="ui-btn-outline">Close</button><button type="button" class="ui-btn-primary"${includeBooleanAttr(unref(saving)) ? " disabled" : ""}><i class="${ssrRenderClass([unref(saving) ? "fa-spinner fa-spin" : "fa-save", "far"])}"></i> Save </button></div></div></div></div>`);
			} else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
// app/pages/conference-admin/[id]/award-applications.vue
var _sfc_setup = award_applications_vue_vue_type_script_setup_true_lang_default.setup;
award_applications_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/conference-admin/[id]/award-applications.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var award_applications_default = award_applications_vue_vue_type_script_setup_true_lang_default;

export { award_applications_default as default };
//# sourceMappingURL=award-applications-Bt_xayfy.mjs.map
