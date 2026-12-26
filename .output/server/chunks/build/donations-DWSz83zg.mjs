import { u as useConferenceAdmin } from './useConferenceAdmin-CX2IG5gg.mjs';
import { u as useNuxtApp } from '../virtual/entry.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { H as Head_default } from './Head-BFc3ch5a.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { P as Pager_default } from './Pager-C523Anqp.mjs';
import { v as defineComponent, n as inject, I as watch, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, _ as ssrInterpolate, u as unref, Z as ssrRenderAttr, $ as includeBooleanAttr, a0 as ssrLooseContain, a1 as ssrLooseEqual, a7 as ssrRenderClass, r as reactive, D as ref, X as useSSRContext } from '../_/vue.mjs';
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

// app/pages/conference-admin/[id]/donations.vue?vue&type=script&setup=true&lang.ts
var donations_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "donations",
	__ssrInlineRender: true,
	setup(__props) {
		const conference = inject("conference");
		const { api, base, errorMessage, formatDateTime, money } = useConferenceAdmin();
		const { $swal } = useNuxtApp();
		const filters = reactive({
			search: "",
			status: "",
			page: 1
		});
		const result = ref(null);
		const totals = ref({
			count: 0,
			amount: 0
		});
		const loading = ref(false);
		const statusClass = {
			paid: "bg-green-50 text-green-700",
			pending: "bg-amber-50 text-amber-700",
			failed: "bg-red-50 text-red-700",
			cancelled: "bg-ink-100 text-ink-600"
		};
		async function load() {
			loading.value = true;
			try {
				const { data } = await api.get(`${base}/conferences/${conference.value.id}/donations`, { params: filters });
				result.value = data.donations;
				totals.value = data.totals;
			} catch (error) {
				$swal.fire("Error", errorMessage(error), "error");
			} finally {
				loading.value = false;
			}
		}
		let searchTimer;
		watch(() => filters.status, () => {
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
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(Head_default, { title: "Donations" }, null, _parent));
			_push(`<div class="grid gap-4 sm:grid-cols-2"><div class="ui-card p-5"><p class="text-xs font-bold uppercase tracking-wide text-ink-500">Received online</p><p class="mt-1 text-3xl font-extrabold text-ink-900">${ssrInterpolate(unref(money)(unref(totals).amount))}</p></div><div class="ui-card p-5"><p class="text-xs font-bold uppercase tracking-wide text-ink-500">Successful donations</p><p class="mt-1 text-3xl font-extrabold text-ink-900">${ssrInterpolate(unref(totals).count)}</p></div></div><div class="ui-card flex flex-wrap items-center gap-3 p-4"><input${ssrRenderAttr("value", unref(filters).search)} class="ui-input min-w-0 flex-1 basis-60" placeholder="Search name, mobile, transaction ID"><select class="ui-input md:!w-44"><option value=""${includeBooleanAttr(Array.isArray(unref(filters).status) ? ssrLooseContain(unref(filters).status, "") : ssrLooseEqual(unref(filters).status, "")) ? " selected" : ""}>All status</option><option value="paid"${includeBooleanAttr(Array.isArray(unref(filters).status) ? ssrLooseContain(unref(filters).status, "paid") : ssrLooseEqual(unref(filters).status, "paid")) ? " selected" : ""}>Paid</option><option value="pending"${includeBooleanAttr(Array.isArray(unref(filters).status) ? ssrLooseContain(unref(filters).status, "pending") : ssrLooseEqual(unref(filters).status, "pending")) ? " selected" : ""}>Pending</option><option value="failed"${includeBooleanAttr(Array.isArray(unref(filters).status) ? ssrLooseContain(unref(filters).status, "failed") : ssrLooseEqual(unref(filters).status, "failed")) ? " selected" : ""}>Failed</option><option value="cancelled"${includeBooleanAttr(Array.isArray(unref(filters).status) ? ssrLooseContain(unref(filters).status, "cancelled") : ssrLooseEqual(unref(filters).status, "cancelled")) ? " selected" : ""}>Cancelled</option></select></div>`);
			if (unref(loading) && !unref(result)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (unref(result) && !unref(result).data.length) _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-hand-holding-heart",
				message: "No donation yet."
			}, null, _parent));
			else if (unref(result)) {
				_push(`<!--[--><div class="ui-card hidden overflow-x-auto md:block"><table class="min-w-full text-sm"><thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600"><tr><th class="px-4 py-3 text-left">Donor</th><th class="px-4 py-3 text-left">Fund</th><th class="px-4 py-3 text-right">Amount</th><th class="px-4 py-3 text-left">Status</th><th class="px-4 py-3 text-left">Transaction</th><th class="px-4 py-3 text-left">Date</th></tr></thead><tbody><!--[-->`);
				ssrRenderList(unref(result).data, (d) => {
					_push(`<tr class="border-t border-ink-100 hover:bg-ink-50"><td class="px-4 py-3"><p class="font-bold text-ink-900">${ssrInterpolate(d.name)} `);
					if (d.is_anonymous) _push(`<span class="text-xs font-normal text-ink-500">(anonymous)</span>`);
					else _push(`<!---->`);
					_push(`</p><p class="text-xs text-ink-600">${ssrInterpolate([
						d.phone,
						d.email,
						d.institution,
						d.membership_no
					].filter(Boolean).join(" · "))}</p>`);
					if (d.message) _push(`<p class="text-xs italic text-ink-500">“${ssrInterpolate(d.message)}”</p>`);
					else _push(`<!---->`);
					_push(`</td><td class="px-4 py-3">${ssrInterpolate(d.fund || "General")}</td><td class="whitespace-nowrap px-4 py-3 text-right font-semibold text-ink-900">${ssrInterpolate(unref(money)(d.amount, d.currency))}</td><td class="px-4 py-3"><span class="${ssrRenderClass([statusClass[d.status], "rounded-full px-2.5 py-1 text-xs font-bold capitalize"])}">${ssrInterpolate(d.status)}</span></td><td class="px-4 py-3 font-mono text-xs">${ssrInterpolate(d.tran_id)}<br>${ssrInterpolate(d.card_type)}</td><td class="whitespace-nowrap px-4 py-3">${ssrInterpolate(unref(formatDateTime)(d.paid_at || d.created_at))}</td></tr>`);
				});
				_push(`<!--]--></tbody></table></div><div class="space-y-3 md:hidden"><!--[-->`);
				ssrRenderList(unref(result).data, (d) => {
					_push(`<div class="ui-card space-y-2 p-4"><div class="flex items-start justify-between gap-3"><div class="min-w-0"><p class="font-bold text-ink-900">${ssrInterpolate(d.name)} `);
					if (d.is_anonymous) _push(`<span class="text-xs font-normal text-ink-500">(anonymous)</span>`);
					else _push(`<!---->`);
					_push(`</p><p class="break-words text-xs text-ink-600">${ssrInterpolate([
						d.phone,
						d.email,
						d.institution,
						d.membership_no
					].filter(Boolean).join(" · "))}</p></div><span class="${ssrRenderClass([statusClass[d.status], "shrink-0 rounded-full px-2.5 py-1 text-xs font-bold capitalize"])}">${ssrInterpolate(d.status)}</span></div>`);
					if (d.message) _push(`<p class="text-xs italic text-ink-500">“${ssrInterpolate(d.message)}”</p>`);
					else _push(`<!---->`);
					_push(`<div class="flex flex-wrap items-center justify-between gap-2 text-sm"><span class="text-ink-600">${ssrInterpolate(d.fund || "General")}</span><b class="text-ink-900">${ssrInterpolate(unref(money)(d.amount, d.currency))}</b></div><p class="break-all font-mono text-xs text-ink-500">${ssrInterpolate(d.tran_id)} ${ssrInterpolate(d.card_type)}</p><p class="text-xs text-ink-500">${ssrInterpolate(unref(formatDateTime)(d.paid_at || d.created_at))}</p></div>`);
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
// app/pages/conference-admin/[id]/donations.vue
var _sfc_setup = donations_vue_vue_type_script_setup_true_lang_default.setup;
donations_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/conference-admin/[id]/donations.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var donations_default = donations_vue_vue_type_script_setup_true_lang_default;

export { donations_default as default };
//# sourceMappingURL=donations-DWSz83zg.mjs.map
