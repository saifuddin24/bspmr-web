import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { u as usePublicationStore } from './publication-Bw5iqHYh.mjs';
import { c as composables_exports } from './composables-DlwI-nmj.mjs';
import { d as useAsyncData, N as NuxtLink } from '../virtual/entry.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { v as defineComponent, w as withAsyncContext, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, u as unref, _ as ssrInterpolate, a7 as ssrRenderClass, y as withCtx, j as createVNode, a2 as createTextVNode, X as useSSRContext } from '../_/vue.mjs';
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

// app/pages/my-publication/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const publicationStore = usePublicationStore();
		const { publicationList, loading } = (0, composables_exports.storeToRefs)(publicationStore);
		[__temp, __restore] = withAsyncContext(async () => useAsyncData("my-publications", async () => {
			await publicationStore.fetchMyPublications();
			return publicationList.value;
		})), await __temp, __restore();
		const statusClass = (status) => ({
			"bg-amber-50 text-amber-700": status === "pending",
			"bg-green-50 text-green-700": status === "approved",
			"bg-red-50 text-red-700": status === "rejected",
			"bg-ink-100 text-ink-700": ![
				"pending",
				"approved",
				"rejected"
			].includes(status)
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "My Publications",
				subtitle: "Publications you have ordered or purchased.",
				crumbs: [{
					label: "Dashboard",
					to: "/dashboard"
				}, { label: "My Publications" }]
			}, null, _parent));
			if (unref(loading)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (unref(publicationList).length > 0) {
				_push(`<!--[--><div class="ui-card hidden overflow-x-auto md:block"><table class="min-w-full text-sm"><thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600"><tr><th class="px-4 py-3 text-left">#</th><th class="px-4 py-3 text-left">Title</th><th class="px-4 py-3 text-left">Description</th><th class="px-4 py-3 text-left">Price</th><th class="px-4 py-3 text-left">Status</th><th class="whitespace-nowrap px-4 py-3 text-left">Purchased At</th><th class="px-4 py-3 text-center">Actions</th></tr></thead><tbody><!--[-->`);
				ssrRenderList(unref(publicationList), (order, index) => {
					_push(`<tr class="border-t border-ink-100 hover:bg-ink-50"><td class="px-4 py-3 text-ink-600">${ssrInterpolate(index + 1)}</td><td class="px-4 py-3 font-semibold text-ink-900">${ssrInterpolate(order.publication?.title)}</td><td class="max-w-xs px-4 py-3"><span class="line-clamp-1">${ssrInterpolate(order.publication?.description)}</span></td><td class="px-4 py-3"><span class="${ssrRenderClass([order.price > 0 ? "text-brand-700" : "text-green-700", "whitespace-nowrap font-bold"])}">${ssrInterpolate(order.publication?.price > 0 ? `৳ ${order.publication?.price}` : "Free")}</span></td><td class="px-4 py-3"><span class="${ssrRenderClass([statusClass(order.status), "rounded-full px-2.5 py-1 text-xs font-bold capitalize"])}">${ssrInterpolate(order.status)}</span></td><td class="whitespace-nowrap px-4 py-3">${ssrInterpolate(new Date(order.created_at).toLocaleDateString("en-GB"))}</td><td class="px-4 py-3 text-center"><div class="flex items-center justify-center gap-2">`);
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/publications/${order.publication?.id}`,
						"aria-label": "View publication",
						title: "View",
						class: "flex size-9 shrink-0 items-center justify-center rounded-full border border-ink-200 text-ink-700 transition-colors hover:border-brand-600 hover:text-brand-600"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-eye"${_scopeId}></i>`);
							else return [createVNode("i", { class: "far fa-eye" })];
						}),
						_: 2
					}, _parent));
					if (!order.payment_info?.reference && order.publication?.id) _push(ssrRenderNuxtLink(NuxtLink, {
						to: `/settings/publications/${order.publication?.id}/payment`,
						class: "shrink-0 whitespace-nowrap rounded-full bg-brand-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-brand-700",
						title: "Pay Now"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(` Pay Now `);
							else return [createTextVNode(" Pay Now ")];
						}),
						_: 2
					}, _parent));
					else _push(`<!---->`);
					_push(`</div></td></tr>`);
				});
				_push(`<!--]--></tbody></table></div><div class="space-y-3 md:hidden"><!--[-->`);
				ssrRenderList(unref(publicationList), (order, index) => {
					_push(`<article class="ui-card space-y-3 p-4"><div class="flex items-start justify-between gap-3"><div class="min-w-0"><p class="text-xs font-bold text-ink-500">#${ssrInterpolate(index + 1)}</p><h3 class="break-words text-base font-extrabold text-ink-900">${ssrInterpolate(order.publication?.title)}</h3></div><span class="${ssrRenderClass([statusClass(order.status), "shrink-0 rounded-full px-2.5 py-1 text-xs font-bold capitalize"])}">${ssrInterpolate(order.status)}</span></div><p class="line-clamp-2 text-sm text-ink-600">${ssrInterpolate(order.publication?.description)}</p><div class="grid grid-cols-2 gap-3 text-sm"><div class="rounded-xl bg-ink-50 px-3 py-2"><div class="text-[11px] font-semibold uppercase text-ink-500">Price</div><div class="${ssrRenderClass([order.price > 0 ? "text-brand-700" : "text-green-700", "font-bold"])}">${ssrInterpolate(order.publication?.price > 0 ? `৳ ${order.publication?.price}` : "Free")}</div></div><div class="rounded-xl bg-ink-50 px-3 py-2"><div class="text-[11px] font-semibold uppercase text-ink-500">Purchased At</div><div class="font-semibold text-ink-900">${ssrInterpolate(new Date(order.created_at).toLocaleDateString("en-GB"))}</div></div></div><div class="flex items-center gap-2 border-t border-ink-100 pt-3">`);
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/publications/${order.publication?.id}`,
						"aria-label": "View publication",
						class: "flex size-9 shrink-0 items-center justify-center rounded-full border border-ink-200 text-ink-700 transition-colors hover:border-brand-600 hover:text-brand-600"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-eye"${_scopeId}></i>`);
							else return [createVNode("i", { class: "far fa-eye" })];
						}),
						_: 2
					}, _parent));
					if (!order.payment_info?.reference && order.publication?.id) _push(ssrRenderNuxtLink(NuxtLink, {
						to: `/settings/publications/${order.publication?.id}/payment`,
						class: "ml-auto rounded-full bg-brand-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-brand-700",
						title: "Pay Now"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(` Pay Now `);
							else return [createTextVNode(" Pay Now ")];
						}),
						_: 2
					}, _parent));
					else _push(`<!---->`);
					_push(`</div></article>`);
				});
				_push(`<!--]--></div><!--]-->`);
			} else _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-books",
				message: "No publications found"
			}, null, _parent));
			_push(`</div>`);
		};
	}
});
// app/pages/my-publication/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/my-publication/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var my_publication_default = index_vue_vue_type_script_setup_true_lang_default;

export { my_publication_default as default };
//# sourceMappingURL=my-publication-BlsVXXPe.mjs.map
