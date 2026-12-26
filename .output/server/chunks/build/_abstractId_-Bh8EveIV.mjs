import { b as useRoute } from '../virtual/entry.mjs';
import { u as useEventAbstractStore } from './event-abstract-re4euDrK.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, j as createVNode, u as unref, D as ref, _ as ssrInterpolate, a3 as toDisplayString, Z as ssrRenderAttr, X as useSSRContext } from '../_/vue.mjs';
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

// app/components/admin-event-response/AbstractShow.vue?vue&type=script&setup=true&lang.ts
var AbstractShow_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "AbstractShow",
	__ssrInlineRender: true,
	props: {
		abstractResponse: {},
		loading: { type: Boolean },
		error: {}
	},
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(_attrs)}>`);
			if (__props.loading) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (__props.error) _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-exclamation-circle",
				tone: "error",
				message: "Error loading article"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<p class="text-sm"${_scopeId}>${ssrInterpolate(__props.error)}</p>`);
					else return [createVNode("p", { class: "text-sm" }, toDisplayString(__props.error), 1)];
				}),
				_: 1
			}, _parent));
			else if (__props.abstractResponse) {
				_push(`<div class="ui-card mx-auto max-w-4xl space-y-6 p-5 md:p-8"><div class="border-b border-ink-100 pb-4"><h2 class="break-words text-2xl font-extrabold leading-tight text-ink-900 md:text-3xl">${ssrInterpolate(__props.abstractResponse.title)}</h2><p class="mt-2 text-sm text-ink-600"><i class="far fa-calendar-alt mr-1.5 text-brand-600"></i> ${ssrInterpolate(new Date(__props.abstractResponse.created_at).toLocaleDateString("en-GB"))}</p></div><p class="whitespace-pre-line break-words text-lg leading-relaxed text-ink-700">${ssrInterpolate(__props.abstractResponse.description)}</p>`);
				if (__props.abstractResponse.tags && __props.abstractResponse.tags.length > 0) {
					_push(`<div><h3 class="mb-3 flex items-center text-base font-extrabold text-ink-900"><i class="fas fa-tags mr-2 text-brand-600"></i> Tags </h3><div class="flex flex-wrap gap-2"><!--[-->`);
					ssrRenderList(__props.abstractResponse.tags, (tag, index) => {
						_push(`<span class="inline-flex items-center rounded-full bg-brand-50 px-3 py-1 text-sm font-bold text-brand-700"><i class="fas fa-hashtag mr-1 text-brand-400"></i> ${ssrInterpolate(tag)}</span>`);
					});
					_push(`<!--]--></div></div>`);
				} else _push(`<!---->`);
				if (__props.abstractResponse.note) _push(`<div class="rounded-xl border border-amber-200 bg-amber-50 p-4"><h3 class="mb-2 flex items-center text-base font-extrabold text-ink-900"><i class="fas fa-sticky-note mr-2 text-amber-500"></i> Admin Note </h3><p class="italic text-ink-700">${ssrInterpolate(__props.abstractResponse.note)}</p></div>`);
				else _push(`<!---->`);
				_push(`<div><h3 class="mb-3 flex items-center text-base font-extrabold text-ink-900"><i class="fas fa-paperclip mr-2 text-ink-500"></i> Attachment </h3>`);
				if (__props.abstractResponse.file) _push(`<div class="flex items-center"><div class="shrink-0 rounded-xl bg-brand-50 p-3"><i class="fas fa-file-alt text-xl text-brand-600"></i></div><div class="ml-4"><a${ssrRenderAttr("href", __props.abstractResponse.file)} target="_blank" class="flex items-center font-bold text-brand-700 hover:underline"> Download File <i class="fas fa-external-link-alt ml-2 text-xs"></i></a><p class="mt-1 text-sm text-ink-500">Click to view/download</p></div></div>`);
				else _push(`<div class="rounded-xl bg-ink-50 p-4 text-center"><p class="flex items-center justify-center text-ink-500"><i class="far fa-folder-open mr-2"></i> No file attached </p></div>`);
				_push(`</div><div class="border-t border-ink-100 pt-4 text-sm text-ink-500"><p class="mb-2 font-bold uppercase tracking-wide">Author</p><div class="flex items-center gap-3">`);
				if (__props.abstractResponse.user?.photo) _push(`<img${ssrRenderAttr("src", __props.abstractResponse.user?.photo)}${ssrRenderAttr("alt", __props.abstractResponse.user?.name || "Author")} class="size-12 shrink-0 overflow-hidden rounded-full border border-ink-100 object-cover">`);
				else _push(`<div class="flex size-12 shrink-0 items-center justify-center rounded-full bg-ink-100 text-ink-400"><i class="fas fa-user"></i></div>`);
				_push(`<div class="min-w-0"><p class="break-words text-base font-extrabold text-ink-900">${ssrInterpolate(__props.abstractResponse.user?.name || "Unknown Author")}</p><p>${ssrInterpolate(__props.abstractResponse.user?.designation || "Unknown Author")}</p><p>${ssrInterpolate(__props.abstractResponse.user?.institute?.name || "Unknown Author")}</p></div></div></div></div>`);
			} else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
// app/components/admin-event-response/AbstractShow.vue
var _sfc_setup$1 = AbstractShow_vue_vue_type_script_setup_true_lang_default.setup;
AbstractShow_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin-event-response/AbstractShow.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var AbstractShow_default = Object.assign(AbstractShow_vue_vue_type_script_setup_true_lang_default, { __name: "AdminEventResponseAbstractShow" });
// app/pages/event-list/[id]/submitted-abstracts/[abstractId]/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	setup(__props) {
		const route = useRoute();
		useEventAbstractStore();
		const loading = ref(true);
		const error = ref(null);
		const abstract_response = ref(null);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Abstracts Details",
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
					{
						label: "Abstracts",
						to: `/event-list/${unref(route).params.id}/submitted-abstracts`
					},
					{ label: "Details" }
				]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(BackButton_default, null, null, _parent, _scopeId));
					else return [createVNode(BackButton_default)];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(AbstractShow_default, {
				abstractResponse: unref(abstract_response),
				loading: unref(loading),
				error: unref(error)
			}, null, _parent));
			_push(`</div>`);
		};
	}
});
// app/pages/event-list/[id]/submitted-abstracts/[abstractId]/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/event-list/[id]/submitted-abstracts/[abstractId]/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var _abstractId__default = index_vue_vue_type_script_setup_true_lang_default;

export { _abstractId__default as default };
//# sourceMappingURL=_abstractId_-Bh8EveIV.mjs.map
