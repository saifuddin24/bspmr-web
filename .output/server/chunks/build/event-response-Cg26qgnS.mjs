import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { u as useEventStore } from './event-BZ3ugBk3.mjs';
import { c as composables_exports } from './composables-DlwI-nmj.mjs';
import { d as useAsyncData, N as NuxtLink } from '../virtual/entry.mjs';
import { s as ssrRenderList, r as renderList } from './render-list-T7RaFHiu.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { _ as _sfc_main } from './PrintButton-C1wnJgfq.mjs';
import { T as Table_default } from './Table-BlySVJ2H.mjs';
import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, j as createVNode, u as unref, _ as ssrInterpolate, a3 as toDisplayString, aa as openBlock, ab as createBlock, Y as Fragment, X as useSSRContext } from '../_/vue.mjs';
import 'pinia';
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

// app/pages/print/event-response/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	setup(__props) {
		const eventStore = useEventStore();
		const { events, loading } = (0, composables_exports.storeToRefs)(eventStore);
		useAsyncData("events", async () => {
			return await eventStore.fetchAllEvents() ?? [];
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Event List",
				subtitle: "Pick an event to see and print its registration responses.",
				crumbs: [
					{
						label: "Admin",
						to: "/admin"
					},
					{
						label: "Report & Printing",
						to: "/print"
					},
					{ label: "Events" }
				]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(BackButton_default, null, null, _parent, _scopeId));
						_push(ssrRenderComponent(_sfc_main, null, null, _parent, _scopeId));
					} else return [createVNode(BackButton_default), createVNode(_sfc_main)];
				}),
				_: 1
			}, _parent));
			_push(`<h1 class="hidden text-xl font-bold print:block">Event List</h1><div class="ui-card p-4 md:p-6 print:rounded-none print:border-0 print:p-0">`);
			_push(ssrRenderComponent(Table_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<thead${_scopeId}><tr${_scopeId}><th class="text-center"${_scopeId}>#</th><th class="text-left"${_scopeId}>Title</th><th class="whitespace-nowrap text-center"${_scopeId}>Created At</th><th class="text-center"${_scopeId}>Response</th></tr></thead><tbody${_scopeId}>`);
						if (unref(loading)) _push(`<tr${_scopeId}><td colspan="4" class="text-center"${_scopeId}>Loading...</td></tr>`);
						else if (unref(events).length > 0) {
							_push(`<!--[-->`);
							ssrRenderList(unref(events), (event, index) => {
								_push(`<tr${_scopeId}><td class="text-center"${_scopeId}>${ssrInterpolate(index + 1)}</td><td${_scopeId}>${ssrInterpolate(event.name)}</td><td class="whitespace-nowrap text-center"${_scopeId}>${ssrInterpolate(new Date(event.created_at).toLocaleDateString("en-GB"))}</td><td class="text-center"${_scopeId}>`);
								_push(ssrRenderNuxtLink(NuxtLink, {
									to: `/print/event-response/${event.id}`,
									class: "inline-flex rounded-full bg-brand-50 px-3 py-0.5 text-xs font-bold text-brand-700 transition-colors hover:bg-brand-100 print:bg-transparent print:p-0 print:font-normal print:text-black",
									title: "Registration Responses"
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`<span${_scopeId}>(${ssrInterpolate(event.total_registration)})</span>`);
										else return [createVNode("span", null, "(" + toDisplayString(event.total_registration) + ")", 1)];
									}),
									_: 2
								}, _parent, _scopeId));
								_push(`</td></tr>`);
							});
							_push(`<!--]-->`);
						} else _push(`<tr${_scopeId}><td colspan="4" class="text-center"${_scopeId}>No events found</td></tr>`);
						_push(`</tbody>`);
					} else return [createVNode("thead", null, [createVNode("tr", null, [
						createVNode("th", { class: "text-center" }, "#"),
						createVNode("th", { class: "text-left" }, "Title"),
						createVNode("th", { class: "whitespace-nowrap text-center" }, "Created At"),
						createVNode("th", { class: "text-center" }, "Response")
					])]), createVNode("tbody", null, [unref(loading) ? (openBlock(), createBlock("tr", { key: 0 }, [createVNode("td", {
						colspan: "4",
						class: "text-center"
					}, "Loading...")])) : unref(events).length > 0 ? (openBlock(true), createBlock(Fragment, { key: 1 }, renderList(unref(events), (event, index) => {
						return openBlock(), createBlock("tr", { key: event.id }, [
							createVNode("td", { class: "text-center" }, toDisplayString(index + 1), 1),
							createVNode("td", null, toDisplayString(event.name), 1),
							createVNode("td", { class: "whitespace-nowrap text-center" }, toDisplayString(new Date(event.created_at).toLocaleDateString("en-GB")), 1),
							createVNode("td", { class: "text-center" }, [createVNode(NuxtLink, {
								to: `/print/event-response/${event.id}`,
								class: "inline-flex rounded-full bg-brand-50 px-3 py-0.5 text-xs font-bold text-brand-700 transition-colors hover:bg-brand-100 print:bg-transparent print:p-0 print:font-normal print:text-black",
								title: "Registration Responses"
							}, {
								default: withCtx(() => [createVNode("span", null, "(" + toDisplayString(event.total_registration) + ")", 1)]),
								_: 2
							}, 1032, ["to"])])
						]);
					}), 128)) : (openBlock(), createBlock("tr", { key: 2 }, [createVNode("td", {
						colspan: "4",
						class: "text-center"
					}, "No events found")]))])];
				}),
				_: 1
			}, _parent));
			_push(`</div></div>`);
		};
	}
});
// app/pages/print/event-response/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/print/event-response/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var event_response_default = index_vue_vue_type_script_setup_true_lang_default;

export { event_response_default as default };
//# sourceMappingURL=event-response-Cg26qgnS.mjs.map
