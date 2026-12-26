import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { u as usePublicationStore } from './publication-Bw5iqHYh.mjs';
import { u as useNuxtApp, d as useAsyncData, N as NuxtLink } from '../virtual/entry.mjs';
import { c as composables_exports } from './composables-DlwI-nmj.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { I as IconBtn_default } from './IconBtn-DVqXMpo4.mjs';
import { v as defineComponent, w as withAsyncContext, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, j as createVNode, a2 as createTextVNode, u as unref, _ as ssrInterpolate, Z as ssrRenderAttr, a7 as ssrRenderClass, a3 as toDisplayString, X as useSSRContext } from '../_/vue.mjs';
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

// app/pages/settings/publications/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const publicationStore = usePublicationStore();
		const { $swal } = useNuxtApp();
		const { data } = ([__temp, __restore] = withAsyncContext(async () => useAsyncData("publicationList", async () => {
			return await publicationStore.fetchAllPublications() ?? [];
		})), __temp = await __temp, __restore(), __temp);
		const { publicationList, loading } = (0, composables_exports.storeToRefs)(publicationStore);
		if (Array.isArray(data)) publicationStore.publicationList = data;
		const handleDelete = async (id) => {
			if ((await $swal.fire({
				title: "Are you sure?",
				text: "This will permanently delete the publication.",
				icon: "warning",
				showCancelButton: true,
				confirmButtonText: "Yes, delete it!",
				cancelButtonText: "Cancel"
			})).isConfirmed) try {
				await publicationStore.deletePublication(id);
				await publicationStore.fetchAllPublications();
				$swal.fire("Deleted!", "Publication has been deleted.", "success");
				setTimeout(() => {
					(void 0).location.reload();
				}, 1e3);
			} catch (error) {
				$swal.fire("Error", "Failed to delete publication.", "error");
			}
		};
		const statusTone = (status) => status === "Active" ? "bg-green-50 text-green-700" : status === "Inactive" ? "bg-red-50 text-red-700" : "bg-ink-50 text-ink-600";
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-7xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Publication List",
				subtitle: "Manage publications, files and orders.",
				crumbs: [
					{
						label: "Admin",
						to: "/admin"
					},
					{
						label: "Settings",
						to: "/settings"
					},
					{ label: "Publications" }
				]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(BackButton_default, null, null, _parent, _scopeId));
						_push(ssrRenderNuxtLink(NuxtLink, {
							to: "/settings/publications/add",
							class: "ui-btn-primary"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`<i class="far fa-plus"${_scopeId}></i> Add Publication `);
								else return [createVNode("i", { class: "far fa-plus" }), createTextVNode(" Add Publication ")];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(BackButton_default), createVNode(NuxtLink, {
						to: "/settings/publications/add",
						class: "ui-btn-primary"
					}, {
						default: withCtx(() => [createVNode("i", { class: "far fa-plus" }), createTextVNode(" Add Publication ")]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			if (unref(loading)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (!unref(publicationList).length) _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-book",
				message: "No publications found"
			}, null, _parent));
			else {
				_push(`<!--[--><div class="ui-card hidden overflow-x-auto lg:block"><table class="min-w-full text-left text-sm"><thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600"><tr><th class="px-4 py-3">#</th><th class="px-4 py-3">Title</th><th class="px-4 py-3">Thumbnail</th><th class="px-4 py-3">Description</th><th class="px-4 py-3">Price</th><th class="px-4 py-3">Files</th><th class="px-4 py-3">Status</th><th class="px-4 py-3 text-center">Actions</th></tr></thead><tbody><!--[-->`);
				ssrRenderList(unref(publicationList), (item, index) => {
					_push(`<tr class="border-t border-ink-100 align-middle hover:bg-ink-50"><td class="px-4 py-3 text-ink-600">${ssrInterpolate(index + 1)}</td><td class="max-w-[14rem] px-4 py-3"><span class="line-clamp-2 font-semibold text-ink-900">${ssrInterpolate(item.title)}</span></td><td class="px-4 py-3">`);
					if (item.thumbnail) _push(`<img${ssrRenderAttr("src", item.thumbnail)} alt="thumbnail" class="size-12 rounded-lg border border-ink-100 object-cover">`);
					else _push(`<span class="text-ink-500">N/A</span>`);
					_push(`</td><td class="max-w-[16rem] px-4 py-3"><span class="line-clamp-2 text-ink-700">${ssrInterpolate(item.description || "N/A")}</span></td><td class="whitespace-nowrap px-4 py-3 font-semibold text-ink-900">${ssrInterpolate(item.price)}</td><td class="px-4 py-3">`);
					if (item.contents?.length) {
						_push(`<ul class="space-y-1"><!--[-->`);
						ssrRenderList(item.contents, (file, i) => {
							_push(`<li><a${ssrRenderAttr("href", file)} target="_blank" class="font-semibold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800">File ${ssrInterpolate(i + 1)}</a></li>`);
						});
						_push(`<!--]--></ul>`);
					} else _push(`<span class="text-ink-500">N/A</span>`);
					_push(`</td><td class="px-4 py-3"><span class="${ssrRenderClass(["inline-block rounded-full px-2.5 py-1 text-xs font-bold", statusTone(item.status)])}">${ssrInterpolate(item.status || "N/A")}</span></td><td class="px-4 py-3"><div class="flex items-center justify-center gap-2">`);
					_push(ssrRenderComponent(IconBtn_default, {
						to: `/publications/${item.id}`,
						icon: "fa-eye",
						label: "View"
					}, null, _parent));
					_push(ssrRenderComponent(IconBtn_default, {
						to: `/settings/publications/${item.id}/edit`,
						icon: "fa-edit",
						label: "Edit"
					}, null, _parent));
					_push(ssrRenderComponent(IconBtn_default, {
						icon: "fa-trash",
						label: "Delete",
						danger: "",
						onClick: ($event) => handleDelete(item.id)
					}, null, _parent));
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/settings/publications/${item.id}/orders`,
						class: "inline-flex h-9 items-center gap-1.5 rounded-full border border-ink-200 px-3 text-xs font-bold text-ink-900 transition-colors hover:border-brand-500 hover:text-brand-700",
						title: "Publication Orders"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-user-plus"${_scopeId}></i><span${_scopeId}>(${ssrInterpolate(item.orders_count)})</span>`);
							else return [createVNode("i", { class: "far fa-user-plus" }), createVNode("span", null, "(" + toDisplayString(item.orders_count) + ")", 1)];
						}),
						_: 2
					}, _parent));
					_push(`</div></td></tr>`);
				});
				_push(`<!--]--></tbody></table></div><div class="space-y-3 lg:hidden"><!--[-->`);
				ssrRenderList(unref(publicationList), (item) => {
					_push(`<div class="ui-card space-y-3 p-4"><div class="flex items-start gap-3">`);
					if (item.thumbnail) _push(`<img${ssrRenderAttr("src", item.thumbnail)} alt="thumbnail" class="size-16 shrink-0 rounded-xl border border-ink-100 object-cover">`);
					else _push(`<!---->`);
					_push(`<div class="min-w-0 flex-1"><div class="flex items-start justify-between gap-2"><h2 class="min-w-0 text-base font-bold text-ink-900">${ssrInterpolate(item.title)}</h2><span class="${ssrRenderClass(["shrink-0 rounded-full px-2.5 py-1 text-xs font-bold", statusTone(item.status)])}">${ssrInterpolate(item.status || "N/A")}</span></div><p class="mt-1 text-sm font-semibold text-ink-900">Price: ${ssrInterpolate(item.price)}</p></div></div>`);
					if (item.description) _push(`<p class="line-clamp-2 text-sm text-ink-700">${ssrInterpolate(item.description)}</p>`);
					else _push(`<!---->`);
					if (item.contents?.length) {
						_push(`<div class="flex flex-wrap gap-x-4 gap-y-1 text-sm"><!--[-->`);
						ssrRenderList(item.contents, (file, i) => {
							_push(`<a${ssrRenderAttr("href", file)} target="_blank" class="font-semibold text-brand-700 underline decoration-brand-200 underline-offset-2">File ${ssrInterpolate(i + 1)}</a>`);
						});
						_push(`<!--]--></div>`);
					} else _push(`<!---->`);
					_push(`<div class="flex flex-wrap items-center gap-2 border-t border-ink-100 pt-3">`);
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/settings/publications/${item.id}/orders`,
						class: "ui-btn-outline px-4 py-2 text-xs"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-user-plus"${_scopeId}></i> Orders (${ssrInterpolate(item.orders_count)}) `);
							else return [createVNode("i", { class: "far fa-user-plus" }), createTextVNode(" Orders (" + toDisplayString(item.orders_count) + ") ", 1)];
						}),
						_: 2
					}, _parent));
					_push(`<div class="ml-auto flex gap-2">`);
					_push(ssrRenderComponent(IconBtn_default, {
						to: `/publications/${item.id}`,
						icon: "fa-eye",
						label: "View"
					}, null, _parent));
					_push(ssrRenderComponent(IconBtn_default, {
						to: `/settings/publications/${item.id}/edit`,
						icon: "fa-edit",
						label: "Edit"
					}, null, _parent));
					_push(ssrRenderComponent(IconBtn_default, {
						icon: "fa-trash",
						label: "Delete",
						danger: "",
						onClick: ($event) => handleDelete(item.id)
					}, null, _parent));
					_push(`</div></div></div>`);
				});
				_push(`<!--]--></div><!--]-->`);
			}
			_push(`</div>`);
		};
	}
});
// app/pages/settings/publications/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/settings/publications/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var publications_default = index_vue_vue_type_script_setup_true_lang_default;

export { publications_default as default };
//# sourceMappingURL=publications-kGvvUi6O.mjs.map
