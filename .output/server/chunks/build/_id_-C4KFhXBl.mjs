import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { b as useRoute, N as NuxtLink } from '../virtual/entry.mjs';
import { u as usePublicationStore } from './publication-Bw5iqHYh.mjs';
import { u as useAuthState } from './useAuthState-MHVa3w4j.mjs';
import { U as UiPageHero_default } from './UiPageHero-B6vsO87w.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { v as defineComponent, g as ssrRenderComponent, u as unref, Z as ssrRenderAttr, _ as ssrInterpolate, a7 as ssrRenderClass, y as withCtx, a2 as createTextVNode, a3 as toDisplayString, D as ref, x as ssrRenderAttrs, q as mergeProps, X as useSSRContext } from '../_/vue.mjs';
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

// app/components/publication/Files.vue?vue&type=script&setup=true&lang.ts
var Files_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Files",
	__ssrInlineRender: true,
	props: { files: {} },
	setup(__props) {
		const isImage = (url) => /\.(jpeg|jpg|png|webp|gif)$/i.test(url);
		const isPdf = (url) => /\.pdf$/i.test(url);
		const isDoc = (url) => /\.(doc|docx)$/i.test(url);
		return (_ctx, _push, _parent, _attrs) => {
			if (__props.files?.length) {
				_push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-4" }, _attrs))}><!--[-->`);
				ssrRenderList(__props.files, (file, i) => {
					_push(`<div class="overflow-hidden rounded-xl border border-ink-100">`);
					if (isImage(file)) _push(`<img${ssrRenderAttr("src", file)} class="max-h-[400px] w-full object-contain">`);
					else if (isPdf(file)) _push(`<iframe${ssrRenderAttr("src", file)} class="h-[500px] w-full" frameborder="0"></iframe>`);
					else if (isDoc(file)) _push(`<iframe${ssrRenderAttr("src", `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(file)}`)} class="h-[500px] w-full" frameborder="0"></iframe>`);
					else _push(`<a${ssrRenderAttr("href", file)} target="_blank" class="flex items-center gap-2 px-4 py-3 text-sm font-bold text-brand-700 hover:underline"><i class="far fa-file-download"></i> Download File </a>`);
					_push(`</div>`);
				});
				_push(`<!--]--></div>`);
			} else _push(`<p${ssrRenderAttrs(mergeProps({ class: "text-sm text-ink-600" }, _attrs))}>No files available.</p>`);
		};
	}
});
// app/components/publication/Files.vue
var _sfc_setup$1 = Files_vue_vue_type_script_setup_true_lang_default.setup;
Files_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/publication/Files.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var Files_default = Object.assign(Files_vue_vue_type_script_setup_true_lang_default, { __name: "PublicationFiles" });
// app/pages/publications/[id].vue?vue&type=script&setup=true&lang.ts
var _id__vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "[id]",
	__ssrInlineRender: true,
	setup(__props) {
		useRoute();
		const publicationStore = usePublicationStore();
		useAuthState();
		const publication = ref(null);
		const myOrder = ref(null);
		const loaded = ref(false);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[-->`);
			_push(ssrRenderComponent(UiPageHero_default, {
				eyebrow: "Publications",
				title: "Publication Details",
				crumbs: [{
					label: "Publications",
					to: "/publications"
				}, { label: "Details" }]
			}, null, _parent));
			_push(`<section class="py-16"><div class="wrap">`);
			if (unref(publicationStore).loading || !unref(loaded)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (unref(publication)) {
				_push(`<article class="ui-card mx-auto max-w-5xl p-6 md:p-10"><div class="grid gap-8 lg:grid-cols-[18rem_1fr]"><div class="mx-auto aspect-[3/4] w-full max-w-xs overflow-hidden rounded-xl border border-ink-100 bg-ink-50 lg:max-w-none">`);
				if (unref(publication).thumbnail) _push(`<img${ssrRenderAttr("src", unref(publication).thumbnail)}${ssrRenderAttr("alt", unref(publication).title)} class="size-full object-cover">`);
				else _push(`<div class="flex size-full flex-col items-center justify-center gap-2 text-ink-300"><i class="far fa-book text-5xl"></i><span class="text-sm font-semibold text-ink-400">No Thumbnail</span></div>`);
				_push(`</div><div class="min-w-0"><div class="flex flex-wrap items-start justify-between gap-3"><h2 class="min-w-0 text-2xl font-bold text-ink-900 md:text-3xl">${ssrInterpolate(unref(publication).title)}</h2><span class="${ssrRenderClass([unref(publication).price > 0 ? "bg-brand-50 text-brand-700" : "bg-green-100 text-green-700", "rounded-full px-4 py-1.5 text-base font-bold"])}">${ssrInterpolate(unref(publication).price > 0 ? `৳ ${unref(publication).price}` : "Free")}</span></div><div class="prose-bspmr mt-4">${unref(publication).description ?? ""}</div></div></div><div class="mt-10 border-t border-ink-100 pt-8">`);
				if (unref(publication).price == 0 || unref(myOrder)?.status === "approved") _push(ssrRenderComponent(Files_default, { files: unref(publication).contents }, null, _parent));
				else {
					_push(`<!--[-->`);
					if (unref(publication).my_order?.status === "approved") _push(ssrRenderComponent(Files_default, { files: unref(publication).contents }, null, _parent));
					else {
						_push(`<div class="${ssrRenderClass([unref(myOrder)?.status === "pending" ? "border-green-200 bg-green-50" : unref(myOrder)?.status === "rejected" ? "border-red-200 bg-red-50" : "border-amber-200 bg-amber-50", "flex flex-col gap-4 rounded-2xl border p-6 sm:flex-row sm:items-center sm:justify-between"])}">`);
						if (unref(myOrder)?.status === "pending") _push(`<div class="font-medium text-green-700"> Your payment is <b>pending</b>. Please wait for admin approval. </div>`);
						else if (unref(myOrder)?.status === "rejected") _push(`<div class="font-medium text-red-700"> Your payment was <b>rejected</b>. Please resubmit payment. </div>`);
						else _push(`<div class="font-medium text-amber-700">Please pay first to access this content.</div>`);
						_push(ssrRenderNuxtLink(NuxtLink, {
							to: `/settings/publications/${unref(publication).id}/payment`,
							class: "ui-btn-primary shrink-0"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`${ssrInterpolate(unref(myOrder)?.status === "pending" ? "Edit Payment" : "Pay now")}`);
								else return [createTextVNode(toDisplayString(unref(myOrder)?.status === "pending" ? "Edit Payment" : "Pay now"), 1)];
							}),
							_: 1
						}, _parent));
						_push(`</div>`);
					}
					_push(`<!--]-->`);
				}
				_push(`</div></article>`);
			} else _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-book",
				message: "Publication is not available"
			}, null, _parent));
			_push(`</div></section><!--]-->`);
		};
	}
});
// app/pages/publications/[id].vue
var _sfc_setup = _id__vue_vue_type_script_setup_true_lang_default.setup;
_id__vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/publications/[id].vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var _id__default = _id__vue_vue_type_script_setup_true_lang_default;

export { _id__default as default };
//# sourceMappingURL=_id_-C4KFhXBl.mjs.map
