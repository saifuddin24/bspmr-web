import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { u as useNuxtApp, d as useAsyncData, N as NuxtLink } from '../virtual/entry.mjs';
import { u as useEventStore } from './event-BZ3ugBk3.mjs';
import { c as composables_exports } from './composables-DlwI-nmj.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, j as createVNode, a2 as createTextVNode, u as unref, _ as ssrInterpolate, $ as includeBooleanAttr, a3 as toDisplayString, D as ref, X as useSSRContext } from '../_/vue.mjs';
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

// app/pages/event-list/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	setup(__props) {
		const { $swal } = useNuxtApp();
		const eventStore = useEventStore();
		const publishLoading = ref(false);
		const { events, loading } = (0, composables_exports.storeToRefs)(eventStore);
		useAsyncData("events", async () => {
			return await eventStore.fetchAllEvents() ?? [];
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-7xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Manage Events",
				subtitle: "Create, publish and manage events and their registrations.",
				crumbs: [{
					label: "Admin",
					to: "/admin"
				}, { label: "Manage Events" }]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderNuxtLink(NuxtLink, {
						to: "/event-list/add",
						class: "ui-btn-primary"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-plus"${_scopeId}></i> Add Event`);
							else return [createVNode("i", { class: "far fa-plus" }), createTextVNode(" Add Event")];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(NuxtLink, {
						to: "/event-list/add",
						class: "ui-btn-primary"
					}, {
						default: withCtx(() => [createVNode("i", { class: "far fa-plus" }), createTextVNode(" Add Event")]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			if (unref(loading)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (unref(events).length > 0) {
				_push(`<!--[--><div class="ui-card hidden overflow-x-auto 2xl:block"><table class="min-w-full text-sm"><thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600"><tr><th class="px-4 py-3 text-left">#</th><th class="px-4 py-3 text-left">Title</th><th class="whitespace-nowrap px-4 py-3 text-left">Created At</th><th class="whitespace-nowrap px-4 py-3 text-left">Start Date</th><th class="whitespace-nowrap px-4 py-3 text-left">Duration</th><th class="whitespace-nowrap px-4 py-3 text-center">Seats / Available</th><th class="whitespace-nowrap px-4 py-3 text-left">Publish</th><th class="px-4 py-3 text-center">Certificate</th><th class="px-4 py-3 text-center">Actions</th></tr></thead><tbody><!--[-->`);
				ssrRenderList(unref(events), (event, index) => {
					_push(`<tr class="border-t border-ink-100 align-top hover:bg-ink-50"><td class="px-4 py-3 text-ink-600">${ssrInterpolate(index + 1)}</td><td class="min-w-48 px-4 py-3 font-semibold text-ink-900">${ssrInterpolate(event.name)}</td><td class="whitespace-nowrap px-4 py-3">${ssrInterpolate(new Date(event.created_at).toLocaleDateString("en-GB"))}</td><td class="whitespace-nowrap px-4 py-3">${ssrInterpolate(event.started_date)}</td><td class="whitespace-nowrap px-4 py-3 text-ink-600">`);
					if (event.duration_months > 0) _push(`<span>${ssrInterpolate(event.duration_months)} month${ssrInterpolate(event.duration_months > 1 ? "s" : "")}</span>`);
					else _push(`<!---->`);
					_push(` ${ssrInterpolate(" ")} `);
					if (event.duration_days > 0) _push(`<span>${ssrInterpolate(event.duration_days)} day${ssrInterpolate(event.duration_days > 1 ? "s" : "")}</span>`);
					else _push(`<!---->`);
					_push(`</td><td class="whitespace-nowrap px-4 py-3 text-center">`);
					if (event.capacity) _push(`<div>${ssrInterpolate(event.capacity)} / ${ssrInterpolate(event.available_seats || "N/A")}</div>`);
					else _push(`<p>Unlimited</p>`);
					_push(`</td><td class="px-4 py-3"><div class="mb-2">`);
					if (event.published_at) _push(`<span class="inline-block rounded-full bg-green-50 px-2.5 py-1 text-xs font-bold text-green-700">${ssrInterpolate(event.published_at)}</span>`);
					else _push(`<span class="inline-block rounded-full bg-red-50 px-2.5 py-1 text-xs font-bold text-red-700"> Not Published </span>`);
					_push(`</div>`);
					if (!event.published_at) {
						_push(`<div class="flex flex-wrap gap-2"><button type="button" class="ui-btn-primary whitespace-nowrap px-3 py-1.5 text-xs"${includeBooleanAttr(unref(publishLoading)) ? " disabled" : ""}>${ssrInterpolate(unref(publishLoading) ? "Publishing..." : "Publish Now")}</button>`);
						_push(ssrRenderNuxtLink(NuxtLink, {
							class: "ui-btn-outline whitespace-nowrap px-3 py-1.5 text-xs",
							to: unref(publishLoading) ? `` : `/event-list/${event.id}/publish-on-date`
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(` Schedule to Publish `);
								else return [createTextVNode(" Schedule to Publish ")];
							}),
							_: 2
						}, _parent));
						_push(`</div>`);
					} else _push(`<div class="flex gap-2"><button type="button" class="ui-btn-outline whitespace-nowrap px-3 py-1.5 text-xs"${includeBooleanAttr(unref(publishLoading)) ? " disabled" : ""}>${ssrInterpolate(unref(publishLoading) ? "Publishing..." : "Unpublish Now")}</button></div>`);
					_push(`</td><td class="px-4 py-3 text-center">`);
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/event-list/${event.id}/certificate-template`,
						class: "ui-btn-outline whitespace-nowrap px-3 py-1.5 text-xs",
						title: "Certificate Template"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-certificate"${_scopeId}></i> Settings `);
							else return [createVNode("i", { class: "far fa-certificate" }), createTextVNode(" Settings ")];
						}),
						_: 2
					}, _parent));
					_push(`</td><td class="px-4 py-3"><div class="flex items-center justify-center gap-1.5">`);
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/event-list/${event.id}/show`,
						class: "flex size-9 items-center justify-center rounded-full text-green-600 transition-colors hover:bg-green-50",
						title: "Show",
						"aria-label": "Show"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-eye"${_scopeId}></i>`);
							else return [createVNode("i", { class: "far fa-eye" })];
						}),
						_: 2
					}, _parent));
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/event-list/${event.id}/edit`,
						class: "flex size-9 items-center justify-center rounded-full text-brand-700 transition-colors hover:bg-brand-50",
						title: "Edit",
						"aria-label": "Edit"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-edit"${_scopeId}></i>`);
							else return [createVNode("i", { class: "far fa-edit" })];
						}),
						_: 2
					}, _parent));
					if (event.has_abstract_submission) _push(ssrRenderNuxtLink(NuxtLink, {
						to: `/event-list/${event.id}/submitted-abstracts`,
						class: "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-ink-50 px-3 py-1.5 text-xs font-bold text-ink-800 transition-colors hover:bg-brand-50 hover:text-brand-700",
						title: "Submitted Abstracts"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-file-alt"${_scopeId}></i> (${ssrInterpolate(event?.total_abstract)}) `);
							else return [createVNode("i", { class: "far fa-file-alt" }), createTextVNode(" (" + toDisplayString(event?.total_abstract) + ") ", 1)];
						}),
						_: 2
					}, _parent));
					else _push(`<!---->`);
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/event-list/${event.id}/response`,
						class: "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-ink-50 px-3 py-1.5 text-xs font-bold text-ink-800 transition-colors hover:bg-brand-50 hover:text-brand-700",
						title: "Registration Responses"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-user-plus"${_scopeId}></i> (${ssrInterpolate(event.total_registration)}) `);
							else return [createVNode("i", { class: "far fa-user-plus" }), createTextVNode(" (" + toDisplayString(event.total_registration) + ") ", 1)];
						}),
						_: 2
					}, _parent));
					_push(`</div></td></tr>`);
				});
				_push(`<!--]--></tbody></table></div><div class="space-y-3 2xl:hidden"><!--[-->`);
				ssrRenderList(unref(events), (event) => {
					_push(`<div class="ui-card p-4"><div class="flex items-start justify-between gap-3"><h2 class="min-w-0 break-words text-base font-extrabold text-ink-900">${ssrInterpolate(event.name)}</h2>`);
					if (event.published_at) _push(`<span class="shrink-0 rounded-full bg-green-50 px-2.5 py-1 text-xs font-bold text-green-700"> Published </span>`);
					else _push(`<span class="shrink-0 rounded-full bg-red-50 px-2.5 py-1 text-xs font-bold text-red-700"> Not Published </span>`);
					_push(`</div>`);
					if (event.published_at) _push(`<p class="mt-1 text-xs text-ink-500">${ssrInterpolate(event.published_at)}</p>`);
					else _push(`<!---->`);
					_push(`<div class="mt-3 grid grid-cols-2 gap-3 text-sm"><div class="rounded-xl bg-ink-50 px-3 py-2"><div class="text-[11px] font-semibold uppercase text-ink-500">Start Date</div><div class="font-semibold text-ink-900">${ssrInterpolate(event.started_date)}</div></div><div class="rounded-xl bg-ink-50 px-3 py-2"><div class="text-[11px] font-semibold uppercase text-ink-500">Duration</div><div class="font-semibold text-ink-900">`);
					if (event.duration_months > 0) _push(`<span>${ssrInterpolate(event.duration_months)} month${ssrInterpolate(event.duration_months > 1 ? "s" : "")}</span>`);
					else _push(`<!---->`);
					_push(` ${ssrInterpolate(" ")} `);
					if (event.duration_days > 0) _push(`<span>${ssrInterpolate(event.duration_days)} day${ssrInterpolate(event.duration_days > 1 ? "s" : "")}</span>`);
					else _push(`<!---->`);
					_push(`</div></div><div class="rounded-xl bg-ink-50 px-3 py-2"><div class="text-[11px] font-semibold uppercase text-ink-500">Seats / Available</div><div class="font-semibold text-ink-900">`);
					if (event.capacity) _push(`<!--[-->${ssrInterpolate(event.capacity)} / ${ssrInterpolate(event.available_seats || "N/A")}<!--]-->`);
					else _push(`<!--[-->Unlimited<!--]-->`);
					_push(`</div></div><div class="rounded-xl bg-ink-50 px-3 py-2"><div class="text-[11px] font-semibold uppercase text-ink-500">Created At</div><div class="font-semibold text-ink-900">${ssrInterpolate(new Date(event.created_at).toLocaleDateString("en-GB"))}</div></div></div><div class="mt-3 flex flex-wrap gap-2">`);
					if (!event.published_at) {
						_push(`<!--[--><button type="button" class="ui-btn-primary px-4 py-2 text-xs"${includeBooleanAttr(unref(publishLoading)) ? " disabled" : ""}>${ssrInterpolate(unref(publishLoading) ? "Publishing..." : "Publish Now")}</button>`);
						_push(ssrRenderNuxtLink(NuxtLink, {
							class: "ui-btn-outline px-4 py-2 text-xs",
							to: unref(publishLoading) ? `` : `/event-list/${event.id}/publish-on-date`
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(` Schedule to Publish `);
								else return [createTextVNode(" Schedule to Publish ")];
							}),
							_: 2
						}, _parent));
						_push(`<!--]-->`);
					} else _push(`<button type="button" class="ui-btn-outline px-4 py-2 text-xs"${includeBooleanAttr(unref(publishLoading)) ? " disabled" : ""}>${ssrInterpolate(unref(publishLoading) ? "Publishing..." : "Unpublish Now")}</button>`);
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/event-list/${event.id}/certificate-template`,
						class: "ui-btn-outline px-4 py-2 text-xs"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-certificate"${_scopeId}></i> Certificate `);
							else return [createVNode("i", { class: "far fa-certificate" }), createTextVNode(" Certificate ")];
						}),
						_: 2
					}, _parent));
					_push(`</div><div class="mt-3 flex flex-wrap items-center gap-2 border-t border-ink-100 pt-3">`);
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/event-list/${event.id}/show`,
						class: "inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1.5 text-xs font-bold text-green-700"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-eye"${_scopeId}></i> Show `);
							else return [createVNode("i", { class: "far fa-eye" }), createTextVNode(" Show ")];
						}),
						_: 2
					}, _parent));
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/event-list/${event.id}/edit`,
						class: "inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1.5 text-xs font-bold text-brand-700"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-edit"${_scopeId}></i> Edit `);
							else return [createVNode("i", { class: "far fa-edit" }), createTextVNode(" Edit ")];
						}),
						_: 2
					}, _parent));
					if (event.has_abstract_submission) _push(ssrRenderNuxtLink(NuxtLink, {
						to: `/event-list/${event.id}/submitted-abstracts`,
						class: "inline-flex items-center gap-1.5 rounded-full bg-ink-50 px-3 py-1.5 text-xs font-bold text-ink-800"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-file-alt"${_scopeId}></i> Abstracts (${ssrInterpolate(event?.total_abstract)}) `);
							else return [createVNode("i", { class: "far fa-file-alt" }), createTextVNode(" Abstracts (" + toDisplayString(event?.total_abstract) + ") ", 1)];
						}),
						_: 2
					}, _parent));
					else _push(`<!---->`);
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/event-list/${event.id}/response`,
						class: "inline-flex items-center gap-1.5 rounded-full bg-ink-50 px-3 py-1.5 text-xs font-bold text-ink-800"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-user-plus"${_scopeId}></i> Registrations (${ssrInterpolate(event.total_registration)}) `);
							else return [createVNode("i", { class: "far fa-user-plus" }), createTextVNode(" Registrations (" + toDisplayString(event.total_registration) + ") ", 1)];
						}),
						_: 2
					}, _parent));
					_push(`</div></div>`);
				});
				_push(`<!--]--></div><!--]-->`);
			} else _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-copy",
				message: "No events found"
			}, null, _parent));
			_push(`</div>`);
		};
	}
});
// app/pages/event-list/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/event-list/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var event_list_default = index_vue_vue_type_script_setup_true_lang_default;

export { event_list_default as default };
//# sourceMappingURL=event-list-C0PY5JsT.mjs.map
