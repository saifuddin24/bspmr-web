import { b as useRoute, N as NuxtLink } from '../virtual/entry.mjs';
import { u as useEventStore } from './event-BZ3ugBk3.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { u as useEventAbstractStore } from './event-abstract-re4euDrK.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, j as createVNode, u as unref, D as ref, I as watch, _ as ssrInterpolate, Z as ssrRenderAttr, a2 as createTextVNode, X as useSSRContext } from '../_/vue.mjs';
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

// app/components/admin-event-response/Abstracts.vue?vue&type=script&setup=true&lang.ts
var Abstracts_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Abstracts",
	__ssrInlineRender: true,
	props: { event: {
		type: Object,
		required: true
	} },
	setup(__props) {
		const props = __props;
		const loading = ref();
		const eventAbstractStore = useEventAbstractStore();
		watch(() => ({ ...props.event }), async function(event) {
			if (event.id) {
				loading.value = true;
				await eventAbstractStore.fetchAllAbstractResponse(event.id);
				loading.value = false;
			}
		}, { immediate: true });
		const selectedFileName = ref(null);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-4" }, _attrs))}><input type="file" accept=".pdf, .docx, .doc" class="hidden">`);
			if (unref(loading)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (unref(eventAbstractStore).abstract_responses?.length > 0) {
				_push(`<!--[--><div class="ui-card hidden overflow-x-auto md:block"><table class="min-w-full text-sm"><thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600"><tr><th class="px-4 py-3 text-left">#</th><th class="px-4 py-3 text-left">Title</th><th class="px-4 py-3 text-left">Tags</th><th class="px-4 py-3 text-left">Created At</th><th class="px-4 py-3 text-center">Attachment</th><th class="px-4 py-3 text-center">Actions</th></tr></thead><tbody><!--[-->`);
				ssrRenderList(unref(eventAbstractStore).abstract_responses, (eventAbstract, index) => {
					_push(`<tr class="border-t border-ink-100 align-top hover:bg-ink-50"><td class="px-4 py-3 text-ink-600">${ssrInterpolate(index + 1)}</td><td class="px-4 py-3 font-semibold text-ink-900">${ssrInterpolate(eventAbstract.title)}</td><td class="px-4 py-3"><!--[-->`);
					ssrRenderList(eventAbstract.tags, (tag, idx) => {
						_push(`<span class="mb-1 mr-1 inline-block rounded-full bg-brand-50 px-2.5 py-1 text-xs font-bold text-brand-700">${ssrInterpolate(tag)}</span>`);
					});
					_push(`<!--]--></td><td class="whitespace-nowrap px-4 py-3">${ssrInterpolate(new Date(eventAbstract.created_at).toLocaleDateString("en-GB"))}</td><td class="px-4 py-3">`);
					if (eventAbstract.file) _push(`<div class="flex flex-col items-center gap-2"><a${ssrRenderAttr("href", eventAbstract.file)} target="_blank" class="font-bold text-brand-700 hover:underline"> View File </a><button type="button" class="rounded-full border border-ink-200 px-4 py-1.5 text-xs font-bold text-ink-900 transition-colors hover:border-ink-900"> Replace </button></div>`);
					else {
						_push(`<div class="flex flex-col items-center gap-2"><button type="button" class="rounded-full bg-brand-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-brand-700"> Attachment </button>`);
						if (unref(selectedFileName)) _push(`<span class="text-xs text-ink-500">${ssrInterpolate(unref(selectedFileName))}</span>`);
						else _push(`<!---->`);
						_push(`</div>`);
					}
					_push(`</td><td class="px-4 py-3"><div class="flex justify-center">`);
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/event-list/${__props.event.id}/submitted-abstracts/${eventAbstract.id}`,
						class: "inline-flex size-9 items-center justify-center rounded-full border border-ink-200 text-ink-700 transition-colors hover:border-ink-900 hover:text-ink-900",
						title: "View",
						"aria-label": "View abstract"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="fas fa-eye"${_scopeId}></i>`);
							else return [createVNode("i", { class: "fas fa-eye" })];
						}),
						_: 2
					}, _parent));
					_push(`</div></td></tr>`);
				});
				_push(`<!--]--></tbody></table></div><div class="space-y-3 md:hidden"><!--[-->`);
				ssrRenderList(unref(eventAbstractStore).abstract_responses, (eventAbstract, index) => {
					_push(`<article class="ui-card space-y-3 p-4"><div><p class="text-xs font-bold text-ink-500"> #${ssrInterpolate(index + 1)} · ${ssrInterpolate(new Date(eventAbstract.created_at).toLocaleDateString("en-GB"))}</p><h3 class="break-words text-base font-extrabold text-ink-900">${ssrInterpolate(eventAbstract.title)}</h3>`);
					if (eventAbstract.tags?.length) {
						_push(`<div class="mt-2 flex flex-wrap gap-1.5"><!--[-->`);
						ssrRenderList(eventAbstract.tags, (tag, idx) => {
							_push(`<span class="inline-block rounded-full bg-brand-50 px-2.5 py-1 text-xs font-bold text-brand-700">${ssrInterpolate(tag)}</span>`);
						});
						_push(`<!--]--></div>`);
					} else _push(`<!---->`);
					_push(`</div><div class="flex flex-wrap items-center gap-3 border-t border-ink-100 pt-3">`);
					if (eventAbstract.file) _push(`<!--[--><a${ssrRenderAttr("href", eventAbstract.file)} target="_blank" class="text-sm font-bold text-brand-700 hover:underline"> View File </a><button type="button" class="rounded-full border border-ink-200 px-4 py-1.5 text-xs font-bold text-ink-900 transition-colors hover:border-ink-900"> Replace </button><!--]-->`);
					else {
						_push(`<!--[--><button type="button" class="rounded-full bg-brand-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-brand-700"> Attachment </button>`);
						if (unref(selectedFileName)) _push(`<span class="text-xs text-ink-500">${ssrInterpolate(unref(selectedFileName))}</span>`);
						else _push(`<!---->`);
						_push(`<!--]-->`);
					}
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/event-list/${__props.event.id}/submitted-abstracts/${eventAbstract.id}`,
						class: "ml-auto inline-flex size-9 items-center justify-center rounded-full border border-ink-200 text-ink-700 transition-colors hover:border-ink-900 hover:text-ink-900",
						title: "View",
						"aria-label": "View abstract"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="fas fa-eye"${_scopeId}></i>`);
							else return [createVNode("i", { class: "fas fa-eye" })];
						}),
						_: 2
					}, _parent));
					_push(`</div></article>`);
				});
				_push(`<!--]--></div><!--]-->`);
			} else _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-file-alt",
				message: "No articles found"
			}, null, _parent));
			_push(`<div class="flex justify-center">`);
			_push(ssrRenderNuxtLink(NuxtLink, {
				to: `/events/${__props.event.id}/abstracts/form`,
				class: "ui-btn-outline"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<i class="far fa-plus"${_scopeId}></i> Add New Abstract `);
					else return [createVNode("i", { class: "far fa-plus" }), createTextVNode(" Add New Abstract ")];
				}),
				_: 1
			}, _parent));
			_push(`</div></div>`);
		};
	}
});
// app/components/admin-event-response/Abstracts.vue
var _sfc_setup$1 = Abstracts_vue_vue_type_script_setup_true_lang_default.setup;
Abstracts_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin-event-response/Abstracts.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var Abstracts_default = Object.assign(Abstracts_vue_vue_type_script_setup_true_lang_default, { __name: "AdminEventResponseAbstracts" });
// app/pages/event-list/[id]/submitted-abstracts/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	setup(__props) {
		const route = useRoute();
		useEventStore();
		const loading = ref(true);
		const error = ref(null);
		const event = ref(null);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-7xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Event Abstract Responses",
				subtitle: "Abstracts submitted for this event.",
				crumbs: [
					{
						label: "Admin",
						to: "/admin"
					},
					{
						label: "Manage Events",
						to: "/event-list"
					},
					{
						label: "Event",
						to: `/event-list/${unref(route).params.id}/show`
					},
					{ label: "Abstracts" }
				]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(BackButton_default, null, null, _parent, _scopeId));
					else return [createVNode(BackButton_default)];
				}),
				_: 1
			}, _parent));
			if (unref(loading)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (unref(error)) _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-exclamation-circle",
				tone: "error",
				message: unref(error)
			}, null, _parent));
			else if (unref(event)) _push(ssrRenderComponent(Abstracts_default, { event: unref(event) }, null, _parent));
			else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
// app/pages/event-list/[id]/submitted-abstracts/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/event-list/[id]/submitted-abstracts/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var submitted_abstracts_default = index_vue_vue_type_script_setup_true_lang_default;

export { submitted_abstracts_default as default };
//# sourceMappingURL=submitted-abstracts-DFeBFQHk.mjs.map
