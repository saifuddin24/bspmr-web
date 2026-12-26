import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { u as useConferenceAdmin } from './useConferenceAdmin-CX2IG5gg.mjs';
import { u as useNuxtApp, N as NuxtLink } from '../virtual/entry.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { H as Head_default } from './Head-BFc3ch5a.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { P as Pager_default } from './Pager-C523Anqp.mjs';
import { v as defineComponent, n as inject, I as watch, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, $ as includeBooleanAttr, u as unref, a7 as ssrRenderClass, j as createVNode, a2 as createTextVNode, _ as ssrInterpolate, Z as ssrRenderAttr, a0 as ssrLooseContain, a1 as ssrLooseEqual, r as reactive, D as ref, E as computed, X as useSSRContext } from '../_/vue.mjs';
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

// app/pages/conference-admin/[id]/registrations/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	setup(__props) {
		const conference = inject("conference");
		const { api, base, errorMessage, formatDateTime, money } = useConferenceAdmin();
		const { $swal } = useNuxtApp();
		const filters = reactive({
			search: "",
			status: "",
			category_id: "",
			page: 1
		});
		const result = ref(null);
		const categories = ref([]);
		const loading = ref(false);
		const exporting = ref(false);
		const url = computed(() => `${base}/conferences/${conference.value.id}`);
		async function load() {
			loading.value = true;
			try {
				const { data } = await api.get(`${url.value}/registrations`, { params: filters });
				result.value = data;
			} catch (error) {
				$swal.fire("Error", errorMessage(error), "error");
			} finally {
				loading.value = false;
			}
		}
		const fromEvent = computed(() => !!conference.value.event_id);
		const categoryOptions = computed(() => fromEvent.value ? result.value?.categories || [] : categories.value);
		const statusOptions = computed(() => fromEvent.value ? [
			["approved", "Approved"],
			["pending", "Pending"],
			["rejected", "Rejected"]
		] : [
			["paid", "Paid"],
			["pending", "Pending"],
			["cancelled", "Cancelled"]
		]);
		let searchTimer;
		watch(() => [filters.status, filters.category_id], () => {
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
		async function exportCsv() {
			exporting.value = true;
			try {
				const { data } = await api.get(`${url.value}/registrations-export`, {
					params: {
						search: filters.search,
						status: filters.status,
						category_id: filters.category_id
					},
					responseType: "blob"
				});
				const link = (void 0).createElement("a");
				link.href = URL.createObjectURL(data);
				link.download = `${conference.value.slug}-registrations.csv`;
				link.click();
				URL.revokeObjectURL(link.href);
			} catch (error) {
				$swal.fire("Export failed", errorMessage(error), "error");
			} finally {
				exporting.value = false;
			}
		}
		const statusClass = {
			paid: "bg-green-50 text-green-700",
			approved: "bg-green-50 text-green-700",
			verified: "bg-green-50 text-green-700",
			pending: "bg-amber-50 text-amber-700",
			submitted: "bg-brand-50 text-brand-700",
			unpaid: "bg-ink-100 text-ink-600",
			cancelled: "bg-ink-100 text-ink-600",
			rejected: "bg-red-50 text-red-700"
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-7xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(Head_default, { title: "Registrations" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<button type="button" class="ui-btn-outline"${includeBooleanAttr(unref(exporting)) ? " disabled" : ""}${_scopeId}><i class="${ssrRenderClass([unref(exporting) ? "fa-spinner fa-spin" : "fa-file-csv", "far"])}"${_scopeId}></i> Export CSV </button>`);
					else return [createVNode("button", {
						type: "button",
						class: "ui-btn-outline",
						disabled: unref(exporting),
						onClick: exportCsv
					}, [createVNode("i", { class: ["far", unref(exporting) ? "fa-spinner fa-spin" : "fa-file-csv"] }, null, 2), createTextVNode(" Export CSV ")], 8, ["disabled"])];
				}),
				_: 1
			}, _parent));
			if (unref(fromEvent)) {
				_push(`<div class="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-brand-200 bg-brand-50 p-4 text-sm text-ink-900"><span class="min-w-0"> These are the registrations of bspmr.org event #${ssrInterpolate(unref(conference).event_id)} (read-only). Verify payments and issue certificates on the event page. </span>`);
				_push(ssrRenderNuxtLink(NuxtLink, {
					to: `/event-list/${unref(conference).event_id}/response`,
					class: "ui-btn-outline shrink-0 !py-2"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<i class="far fa-external-link-alt"${_scopeId}></i> Manage on event page`);
						else return [createVNode("i", { class: "far fa-external-link-alt" }), createTextVNode(" Manage on event page")];
					}),
					_: 1
				}, _parent));
				_push(`</div>`);
			} else _push(`<!---->`);
			_push(`<div class="ui-card flex flex-wrap items-center gap-3 p-4"><input${ssrRenderAttr("value", unref(filters).search)} class="ui-input min-w-0 flex-1 basis-60" placeholder="Search name, ID, mobile, email"><select class="ui-input md:!w-44"><option value=""${includeBooleanAttr(Array.isArray(unref(filters).status) ? ssrLooseContain(unref(filters).status, "") : ssrLooseEqual(unref(filters).status, "")) ? " selected" : ""}>All status</option><!--[-->`);
			ssrRenderList(unref(statusOptions), ([value, label]) => {
				_push(`<option${ssrRenderAttr("value", value)}${includeBooleanAttr(Array.isArray(unref(filters).status) ? ssrLooseContain(unref(filters).status, value) : ssrLooseEqual(unref(filters).status, value)) ? " selected" : ""}>${ssrInterpolate(label)}</option>`);
			});
			_push(`<!--]--></select><select class="ui-input md:!w-56"><option value=""${includeBooleanAttr(Array.isArray(unref(filters).category_id) ? ssrLooseContain(unref(filters).category_id, "") : ssrLooseEqual(unref(filters).category_id, "")) ? " selected" : ""}>All categories</option><!--[-->`);
			ssrRenderList(unref(categoryOptions), (c) => {
				_push(`<option${ssrRenderAttr("value", c.id)}${includeBooleanAttr(Array.isArray(unref(filters).category_id) ? ssrLooseContain(unref(filters).category_id, c.id) : ssrLooseEqual(unref(filters).category_id, c.id)) ? " selected" : ""}>${ssrInterpolate(c.name)}</option>`);
			});
			_push(`<!--]--></select></div>`);
			if (unref(loading) && !unref(result)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (unref(result) && !unref(result).data.length) _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-id-badge",
				message: "No registration found."
			}, null, _parent));
			else if (unref(result)) {
				_push(`<!--[--><div class="ui-card hidden overflow-x-auto md:block"><table class="min-w-full text-sm"><thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600"><tr><th class="px-4 py-3 text-left">Reg ID</th><th class="px-4 py-3 text-left">Name</th><th class="px-4 py-3 text-left">Mobile</th><th class="px-4 py-3 text-left">Category</th><th class="px-4 py-3 text-right">Fee</th><th class="px-4 py-3 text-left">Status</th>`);
				if (unref(fromEvent)) _push(`<th class="px-4 py-3 text-left">Payment</th>`);
				else _push(`<!---->`);
				if (unref(fromEvent)) _push(`<th class="px-4 py-3 text-left">Certificate</th>`);
				else _push(`<!---->`);
				_push(`<th class="px-4 py-3 text-left">Registered</th></tr></thead><tbody><!--[-->`);
				ssrRenderList(unref(result).data, (r) => {
					_push(`<tr class="${ssrRenderClass([unref(fromEvent) ? "" : "cursor-pointer hover:bg-ink-50", "border-t border-ink-100"])}"><td class="whitespace-nowrap px-4 py-3 font-mono text-xs">`);
					if (r.reg_no) _push(`<!--[-->${ssrInterpolate(r.reg_no)}<!--]-->`);
					else _push(`<span class="font-sans text-xs text-ink-400">Not generated</span>`);
					_push(`</td><td class="px-4 py-3"><p class="font-bold text-ink-900">${ssrInterpolate(r.name)}</p>`);
					if (r.bmdc_no) _push(`<p class="text-xs text-ink-600">BMDC: ${ssrInterpolate(r.bmdc_no)}</p>`);
					else if (r.institution || r.designation) _push(`<p class="text-xs text-ink-600">${ssrInterpolate([r.designation, r.institution].filter(Boolean).join(", "))}</p>`);
					else _push(`<!---->`);
					_push(`</td><td class="px-4 py-3">${ssrInterpolate(r.phone)}</td><td class="px-4 py-3">${ssrInterpolate(r.category?.name)}</td><td class="whitespace-nowrap px-4 py-3 text-right font-semibold text-ink-900">${ssrInterpolate(unref(money)(r.fee, r.currency))}</td><td class="px-4 py-3"><span class="${ssrRenderClass([statusClass[r.status], "rounded-full px-2.5 py-1 text-xs font-bold capitalize"])}">${ssrInterpolate(r.status)}</span></td>`);
					if (unref(fromEvent)) _push(`<td class="px-4 py-3"><span class="${ssrRenderClass([statusClass[r.payment_status], "rounded-full px-2.5 py-1 text-xs font-bold capitalize"])}">${ssrInterpolate(r.payment_status)}</span></td>`);
					else _push(`<!---->`);
					if (unref(fromEvent)) _push(`<td class="px-4 py-3 text-xs">${ssrInterpolate(r.certificate_code ? "Issued" : "Not issued")}</td>`);
					else _push(`<!---->`);
					_push(`<td class="whitespace-nowrap px-4 py-3">${ssrInterpolate(unref(formatDateTime)(r.created_at))}</td></tr>`);
				});
				_push(`<!--]--></tbody></table></div><div class="space-y-3 md:hidden"><!--[-->`);
				ssrRenderList(unref(result).data, (r) => {
					_push(`<div class="${ssrRenderClass([unref(fromEvent) ? "" : "cursor-pointer", "ui-card space-y-2 p-4"])}"><div class="flex items-start justify-between gap-3"><div class="min-w-0"><p class="font-bold text-ink-900">${ssrInterpolate(r.name)}</p>`);
					if (r.bmdc_no) _push(`<p class="text-xs text-ink-600">BMDC: ${ssrInterpolate(r.bmdc_no)}</p>`);
					else if (r.institution || r.designation) _push(`<p class="text-xs text-ink-600">${ssrInterpolate([r.designation, r.institution].filter(Boolean).join(", "))}</p>`);
					else _push(`<!---->`);
					_push(`</div><span class="${ssrRenderClass([statusClass[r.status], "shrink-0 rounded-full px-2.5 py-1 text-xs font-bold capitalize"])}">${ssrInterpolate(r.status)}</span></div><p class="font-mono text-xs text-ink-700">`);
					if (r.reg_no) _push(`<!--[-->${ssrInterpolate(r.reg_no)}<!--]-->`);
					else _push(`<span class="font-sans text-ink-400">Not generated</span>`);
					_push(`</p><div class="flex flex-wrap items-center justify-between gap-2 text-sm"><span class="text-ink-700">${ssrInterpolate(r.category?.name)}</span><b class="text-ink-900">${ssrInterpolate(unref(money)(r.fee, r.currency))}</b></div>`);
					if (unref(fromEvent)) _push(`<div class="flex flex-wrap items-center gap-2 text-xs"><span class="${ssrRenderClass([statusClass[r.payment_status], "rounded-full px-2.5 py-1 font-bold capitalize"])}">${ssrInterpolate(r.payment_status)}</span><span class="text-ink-600">Certificate: ${ssrInterpolate(r.certificate_code ? "Issued" : "Not issued")}</span></div>`);
					else _push(`<!---->`);
					_push(`<p class="flex justify-between gap-2 text-xs text-ink-500"><span>${ssrInterpolate(r.phone)}</span><span>${ssrInterpolate(unref(formatDateTime)(r.created_at))}</span></p></div>`);
				});
				_push(`<!--]--></div><!--]-->`);
			} else _push(`<!---->`);
			_push(ssrRenderComponent(Pager_default, {
				result: unref(result),
				onGo: goTo
			}, null, _parent));
			_push(`</div>`);
		};
	}
});
// app/pages/conference-admin/[id]/registrations/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/conference-admin/[id]/registrations/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var registrations_default = index_vue_vue_type_script_setup_true_lang_default;

export { registrations_default as default };
//# sourceMappingURL=registrations-938w57Jh.mjs.map
