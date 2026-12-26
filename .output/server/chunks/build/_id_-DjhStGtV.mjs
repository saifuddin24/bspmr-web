import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { u as useConferenceAdmin } from './useConferenceAdmin-CX2IG5gg.mjs';
import { u as useNuxtApp, a as useRouter, N as NuxtLink, h as useRuntimeConfig } from '../virtual/entry.mjs';
import { t as toast } from './toast-CyL3Wpg9.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { H as Head_default } from './Head-BFc3ch5a.mjs';
import { v as defineComponent, n as inject, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, a7 as ssrRenderClass, u as unref, _ as ssrInterpolate, j as createVNode, a2 as createTextVNode, a3 as toDisplayString, Z as ssrRenderAttr, E as computed, X as useSSRContext } from '../_/vue.mjs';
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

// app/pages/conference-admin/[id]/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	setup(__props) {
		const conference = inject("conference");
		const stats = inject("conferenceStats");
		const reload = inject("reloadConference");
		const { api, base, errorMessage, formatDateTime, money } = useConferenceAdmin();
		const { $swal } = useNuxtApp();
		useRouter();
		const config = useRuntimeConfig();
		const conferenceUrl = computed(() => config.public.conferenceUrl || "https://conference.bspmr.org");
		const count = (status) => Number(stats.value?.by_status?.[status] || 0);
		const fromEvent = computed(() => stats.value?.source === "event");
		const eventAdminUrl = computed(() => `/event-list/${conference.value.event_id}/response`);
		const byCategory = computed(() => Object.entries(stats.value?.paid_by_category_name || {}));
		const collected = computed(() => Object.entries(stats.value?.collected || {}).map(([currency, total]) => money(total, currency)));
		async function togglePublish() {
			const c = conference.value;
			try {
				await api.put(`${base}/conferences/${c.id}`, {
					...c,
					is_published: !c.is_published
				});
				toast.success(c.is_published ? "Unpublished" : "Published");
				await reload();
			} catch (error) {
				$swal.fire("Error", errorMessage(error), "error");
			}
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(Head_default, { overview: "" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<button type="button" class="ui-btn-primary"${_scopeId}><i class="${ssrRenderClass([unref(conference).is_published ? "fa-eye-slash" : "fa-eye", "far"])}"${_scopeId}></i> ${ssrInterpolate(unref(conference).is_published ? "Unpublish" : "Publish")}</button>`);
					else return [createVNode("button", {
						type: "button",
						class: "ui-btn-primary",
						onClick: togglePublish
					}, [createVNode("i", { class: ["far", unref(conference).is_published ? "fa-eye-slash" : "fa-eye"] }, null, 2), createTextVNode(" " + toDisplayString(unref(conference).is_published ? "Unpublish" : "Publish"), 1)])];
				}),
				_: 1
			}, _parent));
			if (unref(fromEvent)) {
				_push(`<div class="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-brand-200 bg-brand-50 p-4 text-sm text-ink-900"><span class="min-w-0"> Registrations are taken on bspmr.org (event #${ssrInterpolate(unref(conference).event_id)}). Figures below are read live from that event — ${ssrInterpolate(unref(stats).total)} registration(s) in total. </span>`);
				_push(ssrRenderNuxtLink(NuxtLink, {
					to: unref(eventAdminUrl),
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
			_push(`<div class="grid grid-cols-2 gap-4 lg:grid-cols-4"><div class="ui-card p-5"><p class="text-xs font-bold uppercase tracking-wide text-ink-500">${ssrInterpolate(unref(fromEvent) ? "Payment verified" : "Paid registrations")}</p><p class="mt-1 text-3xl font-extrabold text-green-700">${ssrInterpolate(count("paid"))}</p></div><div class="ui-card p-5"><p class="text-xs font-bold uppercase tracking-wide text-ink-500">${ssrInterpolate(unref(fromEvent) ? "Not yet verified" : "Pending payment")}</p><p class="mt-1 text-3xl font-extrabold text-amber-600">${ssrInterpolate(count("pending"))}</p></div><div class="ui-card p-5">`);
			if (unref(fromEvent)) _push(`<!--[--><p class="text-xs font-bold uppercase tracking-wide text-ink-500">Rejected</p><p class="mt-1 text-3xl font-extrabold text-ink-600">${ssrInterpolate(count("cancelled"))}</p><!--]-->`);
			else _push(`<!--[--><p class="text-xs font-bold uppercase tracking-wide text-ink-500">Seats left</p><p class="mt-1 text-3xl font-extrabold text-ink-900">${ssrInterpolate(unref(stats)?.seats_left ?? "∞")}</p><!--]-->`);
			_push(`</div><div class="ui-card p-5"><p class="text-xs font-bold uppercase tracking-wide text-ink-500">Collected</p>`);
			if (!unref(collected).length) _push(`<p class="mt-1 text-3xl font-extrabold text-ink-900">৳0</p>`);
			else _push(`<!---->`);
			_push(`<!--[-->`);
			ssrRenderList(unref(collected), (line) => {
				_push(`<p class="mt-1 text-2xl font-extrabold text-ink-900">${ssrInterpolate(line)}</p>`);
			});
			_push(`<!--]--></div></div>`);
			if (unref(byCategory).length) {
				_push(`<div class="ui-card p-5 md:p-8"><h2 class="mb-3 text-lg font-extrabold text-ink-900">Verified registrations by category</h2><!--[-->`);
				ssrRenderList(unref(byCategory), ([name, total]) => {
					_push(`<div class="flex justify-between gap-3 border-t border-ink-100 py-2 text-sm first:border-t-0"><span class="min-w-0 text-ink-700">${ssrInterpolate(name)}</span><b class="text-ink-900">${ssrInterpolate(total)}</b></div>`);
				});
				_push(`<!--]--></div>`);
			} else _push(`<!---->`);
			_push(`<div class="ui-card space-y-2 p-5 text-sm text-ink-700 md:p-8"><p><b class="text-ink-900">Dates:</b> ${ssrInterpolate(unref(formatDateTime)(unref(conference).starts_at))} – ${ssrInterpolate(unref(formatDateTime)(unref(conference).ends_at))}</p><p><b class="text-ink-900">Venue:</b> ${ssrInterpolate(unref(conference).venue_name || "—")}</p><p><b class="text-ink-900">Early-bird until:</b> ${ssrInterpolate(unref(formatDateTime)(unref(conference).early_bird_deadline))}</p><p><b class="text-ink-900">Registration closes:</b> ${ssrInterpolate(unref(formatDateTime)(unref(conference).registration_closes_at || unref(conference).starts_at))}</p><p class="break-all"><b class="text-ink-900">Public site:</b>${ssrInterpolate(" ")}<a${ssrRenderAttr("href", unref(conferenceUrl))} target="_blank" class="font-semibold text-brand-700 hover:underline">${ssrInterpolate(unref(conferenceUrl))}</a></p></div><div class="flex flex-wrap gap-3"><button type="button" class="ui-btn-outline"><i class="far fa-copy"></i> Create next conference from this</button><button type="button" class="inline-flex items-center justify-center gap-2 rounded-full border border-red-200 bg-white px-5 py-2.5 text-sm font-bold text-red-600 transition-colors hover:bg-red-600 hover:text-white"><i class="far fa-trash"></i> Delete </button></div></div>`);
		};
	}
});
// app/pages/conference-admin/[id]/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/conference-admin/[id]/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var _id__default = index_vue_vue_type_script_setup_true_lang_default;

export { _id__default as default };
//# sourceMappingURL=_id_-DjhStGtV.mjs.map
