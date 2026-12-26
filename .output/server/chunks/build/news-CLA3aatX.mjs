import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { u as useNewsStore } from './news-CxskNVE9.mjs';
import { u as useNuxtApp, d as useAsyncData, N as NuxtLink } from '../virtual/entry.mjs';
import { c as composables_exports } from './composables-DlwI-nmj.mjs';
import { t as toast } from './toast-CyL3Wpg9.mjs';
import { s as ssrRenderList, r as renderList } from './render-list-T7RaFHiu.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { M as MediaCells_default } from './MediaCells-BkJt8AvX.mjs';
import { S as StatusBadge_default } from './StatusBadge-pVdSwi2X.mjs';
import { I as IconBtn_default } from './IconBtn-DVqXMpo4.mjs';
import { O as OverlyModal_default } from './OverlyModal-C_SYvKSQ.mjs';
import { v as defineComponent, w as withAsyncContext, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, j as createVNode, a2 as createTextVNode, u as unref, _ as ssrInterpolate, Z as ssrRenderAttr, a7 as ssrRenderClass, $ as includeBooleanAttr, a1 as ssrLooseEqual, aa as openBlock, ab as createBlock, Y as Fragment, ac as withDirectives, O as isRef, aj as vModelRadio, a3 as toDisplayString, D as ref, X as useSSRContext } from '../_/vue.mjs';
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

// app/pages/settings/news/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const newsStore = useNewsStore();
		const { $swal } = useNuxtApp();
		const { data } = ([__temp, __restore] = withAsyncContext(async () => useAsyncData("newsList", async () => {
			return await newsStore.fetchAllNews() ?? [];
		})), __temp = await __temp, __restore(), __temp);
		const { newsList, loading } = (0, composables_exports.storeToRefs)(newsStore);
		const processing = ref(false);
		if (Array.isArray(data)) newsStore.newsList = data;
		const showStatusModal = ref(false);
		const selectedStatus = ref("Pending");
		const selectedNewsId = ref(null);
		const statusOptions = [
			"Pending",
			"Published",
			"Archived",
			"Rejected"
		];
		const confirmStatusUpdate = async () => {
			if (!selectedNewsId.value) return;
			processing.value = true;
			try {
				await newsStore.updateStatus(selectedNewsId.value, selectedStatus.value);
				showStatusModal.value = false;
				setTimeout(() => {
					(void 0).location.reload();
				}, 1e3);
				toast.success(`Status updated to ${selectedStatus.value}`);
			} catch (err) {
				$swal.fire("Error", "Failed to update status", "error");
			} finally {
				processing.value = false;
			}
		};
		const handleDelete = async (newsId) => {
			if ((await $swal.fire({
				title: "Are you sure?",
				text: "You won't be able to revert this!",
				icon: "warning",
				showCancelButton: true,
				confirmButtonText: "Yes, delete it!",
				cancelButtonText: "Cancel"
			})).isConfirmed) try {
				await newsStore.deleteNews(newsId);
				await newsStore.fetchAllNews();
				$swal.fire("Deleted!", "News has been deleted.", "success");
				setTimeout(() => {
					(void 0).location.reload();
				}, 1e3);
			} catch (error) {
				$swal.fire("Error", "Failed to delete news.", "error");
			}
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "News List",
				subtitle: "Review, publish and manage all news.",
				crumbs: [
					{
						label: "Admin",
						to: "/admin"
					},
					{
						label: "Settings",
						to: "/settings"
					},
					{ label: "News" }
				]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(BackButton_default, null, null, _parent, _scopeId));
						_push(ssrRenderNuxtLink(NuxtLink, {
							to: "/settings/news/add",
							class: "ui-btn-primary"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`<i class="far fa-plus"${_scopeId}></i> Add News `);
								else return [createVNode("i", { class: "far fa-plus" }), createTextVNode(" Add News ")];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(BackButton_default), createVNode(NuxtLink, {
						to: "/settings/news/add",
						class: "ui-btn-primary"
					}, {
						default: withCtx(() => [createVNode("i", { class: "far fa-plus" }), createTextVNode(" Add News ")]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			if (unref(loading)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (!unref(newsList).length) _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-newspaper",
				message: "No news found"
			}, null, _parent));
			else {
				_push(`<!--[--><div class="ui-card hidden overflow-x-auto md:block"><table class="min-w-full text-left text-sm"><thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600"><tr><th class="px-4 py-3">#</th><th class="px-4 py-3">Title</th><th class="px-4 py-3">Images</th><th class="px-4 py-3">Videos</th><th class="px-4 py-3 text-center">Status</th><th class="px-4 py-3 text-center">Actions</th></tr></thead><tbody><!--[-->`);
				ssrRenderList(unref(newsList), (item, index) => {
					_push(`<tr class="border-t border-ink-100 align-middle hover:bg-ink-50"><td class="px-4 py-3 text-ink-600">${ssrInterpolate(index + 1)}</td><td class="max-w-xs px-4 py-3"><span class="line-clamp-1 font-semibold text-ink-900">${ssrInterpolate(item.title)}</span></td><td class="px-4 py-3">`);
					_push(ssrRenderComponent(MediaCells_default, {
						item,
						part: "images"
					}, null, _parent));
					_push(`</td><td class="px-4 py-3">`);
					_push(ssrRenderComponent(MediaCells_default, {
						item,
						part: "videos"
					}, null, _parent));
					_push(`</td><td class="px-4 py-3 text-center">`);
					_push(ssrRenderComponent(StatusBadge_default, { status: item.status }, null, _parent));
					_push(`<div><button type="button" class="mt-1 text-xs font-bold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800" title="Update Status"> Update </button></div></td><td class="px-4 py-3"><div class="flex justify-center gap-2">`);
					_push(ssrRenderComponent(IconBtn_default, {
						to: `/news/${item.id}`,
						icon: "fa-eye",
						label: "View"
					}, null, _parent));
					_push(ssrRenderComponent(IconBtn_default, {
						to: `/settings/news/${item.id}/edit`,
						icon: "fa-edit",
						label: "Edit"
					}, null, _parent));
					_push(ssrRenderComponent(IconBtn_default, {
						icon: "fa-trash",
						label: "Delete",
						danger: "",
						onClick: ($event) => handleDelete(item.id)
					}, null, _parent));
					_push(`</div></td></tr>`);
				});
				_push(`<!--]--></tbody></table></div><div class="space-y-3 md:hidden"><!--[-->`);
				ssrRenderList(unref(newsList), (item) => {
					_push(`<div class="ui-card space-y-3 p-4"><div class="flex items-start justify-between gap-3"><h2 class="min-w-0 text-base font-bold text-ink-900">${ssrInterpolate(item.title)}</h2>`);
					_push(ssrRenderComponent(StatusBadge_default, {
						status: item.status,
						class: "shrink-0"
					}, null, _parent));
					_push(`</div>`);
					if (item.images?.length) {
						_push(`<div class="text-sm">`);
						_push(ssrRenderComponent(MediaCells_default, {
							item,
							part: "images"
						}, null, _parent));
						_push(`</div>`);
					} else _push(`<!---->`);
					if (item.videos?.length) {
						_push(`<div class="text-sm">`);
						_push(ssrRenderComponent(MediaCells_default, {
							item,
							part: "videos"
						}, null, _parent));
						_push(`</div>`);
					} else _push(`<!---->`);
					_push(`<div class="flex flex-wrap items-center gap-2 border-t border-ink-100 pt-3"><button type="button" class="ui-btn-outline px-4 py-2 text-xs"><i class="far fa-pen"></i> Status </button><div class="ml-auto flex gap-2">`);
					_push(ssrRenderComponent(IconBtn_default, {
						to: `/news/${item.id}`,
						icon: "fa-eye",
						label: "View"
					}, null, _parent));
					_push(ssrRenderComponent(IconBtn_default, {
						to: `/settings/news/${item.id}/edit`,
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
			if (unref(showStatusModal)) _push(ssrRenderComponent(OverlyModal_default, {
				class: "*:max-w-sm",
				onClick: ($event) => showStatusModal.value = false
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="space-y-5 p-6"${_scopeId}><h3 class="text-center text-lg font-extrabold text-ink-900"${_scopeId}>Update News Status</h3><div class="space-y-2"${_scopeId}><!--[-->`);
						ssrRenderList(statusOptions, (status) => {
							_push(`<label${ssrRenderAttr("for", `status-${status}`)} class="${ssrRenderClass([unref(selectedStatus) === status ? "border-brand-500 bg-brand-50 text-brand-700" : "border-ink-200 text-ink-800 hover:border-brand-300", "flex items-center gap-3 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors"])}"${_scopeId}><input${ssrRenderAttr("id", `status-${status}`)}${includeBooleanAttr(ssrLooseEqual(unref(selectedStatus), status)) ? " checked" : ""} type="radio"${ssrRenderAttr("value", status)} class="size-4 accent-brand-600"${_scopeId}><span class="capitalize"${_scopeId}>${ssrInterpolate(status)}</span></label>`);
						});
						_push(`<!--]--></div><div class="flex justify-end gap-2"${_scopeId}><button type="button" class="ui-btn-outline"${_scopeId}>Cancel</button><button type="button" class="ui-btn-primary"${includeBooleanAttr(unref(processing)) ? " disabled" : ""}${_scopeId}>${ssrInterpolate(unref(processing) ? "Updating..." : "Update")}</button></div></div>`);
					} else return [createVNode("div", { class: "space-y-5 p-6" }, [
						createVNode("h3", { class: "text-center text-lg font-extrabold text-ink-900" }, "Update News Status"),
						createVNode("div", { class: "space-y-2" }, [(openBlock(), createBlock(Fragment, null, renderList(statusOptions, (status) => {
							return createVNode("label", {
								key: status,
								for: `status-${status}`,
								class: ["flex items-center gap-3 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors", unref(selectedStatus) === status ? "border-brand-500 bg-brand-50 text-brand-700" : "border-ink-200 text-ink-800 hover:border-brand-300"]
							}, [withDirectives(createVNode("input", {
								id: `status-${status}`,
								"onUpdate:modelValue": ($event) => isRef(selectedStatus) ? selectedStatus.value = $event : null,
								type: "radio",
								value: status,
								class: "size-4 accent-brand-600"
							}, null, 8, [
								"id",
								"onUpdate:modelValue",
								"value"
							]), [[vModelRadio, unref(selectedStatus)]]), createVNode("span", { class: "capitalize" }, toDisplayString(status), 1)], 10, ["for"]);
						}), 64))]),
						createVNode("div", { class: "flex justify-end gap-2" }, [createVNode("button", {
							type: "button",
							class: "ui-btn-outline",
							onClick: ($event) => showStatusModal.value = false
						}, "Cancel", 8, ["onClick"]), createVNode("button", {
							type: "button",
							class: "ui-btn-primary",
							disabled: unref(processing),
							onClick: confirmStatusUpdate
						}, toDisplayString(unref(processing) ? "Updating..." : "Update"), 9, ["disabled"])])
					])];
				}),
				_: 1
			}, _parent));
			else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
// app/pages/settings/news/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/settings/news/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var news_default = index_vue_vue_type_script_setup_true_lang_default;

export { news_default as default };
//# sourceMappingURL=news-CLA3aatX.mjs.map
