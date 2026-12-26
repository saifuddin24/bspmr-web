import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { u as useNoticeStore } from './notice-DyYCj7ao.mjs';
import { d as useAsyncData, u as useNuxtApp, N as NuxtLink } from '../virtual/entry.mjs';
import { c as composables_exports } from './composables-DlwI-nmj.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { I as IconBtn_default } from './IconBtn-DVqXMpo4.mjs';
import { v as defineComponent, w as withAsyncContext, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, j as createVNode, a2 as createTextVNode, u as unref, _ as ssrInterpolate, X as useSSRContext } from '../_/vue.mjs';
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

// app/pages/settings/notices/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const noticeStore = useNoticeStore();
		const { data } = ([__temp, __restore] = withAsyncContext(async () => useAsyncData("notices", async () => {
			return await noticeStore.fetchAllNotices() ?? [];
		})), __temp = await __temp, __restore(), __temp);
		const { notices, loading } = (0, composables_exports.storeToRefs)(noticeStore);
		if (Array.isArray(data)) noticeStore.notices = data;
		const { $swal } = useNuxtApp();
		const handleDelete = async (noticeId) => {
			if ((await $swal.fire({
				title: "Are you sure?",
				text: "You won't be able to revert this!",
				icon: "warning",
				showCancelButton: true,
				confirmButtonText: "Yes, delete it!",
				cancelButtonText: "Cancel"
			})).isConfirmed) try {
				await noticeStore.deleteNotice(noticeId);
				await noticeStore.fetchAllNotices();
				$swal.fire("Deleted!", "Notice has been deleted.", "success");
				setTimeout(() => {
					(void 0).location.reload();
				}, 1e3);
			} catch (error) {
				$swal.fire("Error", "Failed to delete notice.", "error");
			}
		};
		const downloadNoticeFile = (notice) => {
			if (notice.file) (void 0).open(notice.file, "_blank");
			else $swal.fire("Error", "No file attached for this notice.", "error");
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Notice List",
				subtitle: "Create and manage notices shown on the website.",
				crumbs: [
					{
						label: "Admin",
						to: "/admin"
					},
					{
						label: "Settings",
						to: "/settings"
					},
					{ label: "Notices" }
				]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(BackButton_default, null, null, _parent, _scopeId));
						_push(ssrRenderNuxtLink(NuxtLink, {
							to: "/settings/notices/add",
							class: "ui-btn-primary"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`<i class="far fa-plus"${_scopeId}></i> Add Notice `);
								else return [createVNode("i", { class: "far fa-plus" }), createTextVNode(" Add Notice ")];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(BackButton_default), createVNode(NuxtLink, {
						to: "/settings/notices/add",
						class: "ui-btn-primary"
					}, {
						default: withCtx(() => [createVNode("i", { class: "far fa-plus" }), createTextVNode(" Add Notice ")]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			if (unref(loading)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (!unref(notices).length) _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-bullhorn",
				message: "No notices found"
			}, null, _parent));
			else {
				_push(`<!--[--><div class="ui-card hidden overflow-x-auto md:block"><table class="min-w-full text-left text-sm"><thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600"><tr><th class="px-4 py-3">#</th><th class="px-4 py-3">Date</th><th class="px-4 py-3">Title</th><th class="px-4 py-3">Type</th><th class="px-4 py-3">Attachment</th><th class="px-4 py-3 text-center">Actions</th></tr></thead><tbody><!--[-->`);
				ssrRenderList(unref(notices), (notice, index) => {
					_push(`<tr class="border-t border-ink-100 align-middle hover:bg-ink-50"><td class="px-4 py-3 text-ink-600">${ssrInterpolate(index + 1)}</td><td class="whitespace-nowrap px-4 py-3">${ssrInterpolate(new Date(notice.publish_date).toLocaleDateString("en-GB"))}</td><td class="max-w-sm px-4 py-3 font-semibold text-ink-900">${ssrInterpolate(notice.title)}</td><td class="px-4 py-3"><span class="inline-block rounded-full bg-ink-100 px-2.5 py-1 text-xs font-bold text-ink-700">${ssrInterpolate(notice.type)}</span></td><td class="px-4 py-3">`);
					if (notice.file) _push(ssrRenderComponent(IconBtn_default, {
						icon: "fa-file-download",
						label: "Download attachment",
						onClick: ($event) => downloadNoticeFile(notice)
					}, null, _parent));
					else _push(`<span class="text-ink-500">N/A</span>`);
					_push(`</td><td class="px-4 py-3"><div class="flex justify-center gap-2">`);
					_push(ssrRenderComponent(IconBtn_default, {
						to: `/notices/${notice.id}/show`,
						icon: "fa-eye",
						label: "View"
					}, null, _parent));
					_push(ssrRenderComponent(IconBtn_default, {
						to: `/settings/notices/${notice.id}/edit`,
						icon: "fa-edit",
						label: "Edit"
					}, null, _parent));
					_push(ssrRenderComponent(IconBtn_default, {
						icon: "fa-trash",
						label: "Delete",
						danger: "",
						onClick: ($event) => handleDelete(notice.id)
					}, null, _parent));
					_push(`</div></td></tr>`);
				});
				_push(`<!--]--></tbody></table></div><div class="space-y-3 md:hidden"><!--[-->`);
				ssrRenderList(unref(notices), (notice) => {
					_push(`<div class="ui-card space-y-3 p-4"><div class="flex items-start justify-between gap-3"><h2 class="min-w-0 text-base font-bold text-ink-900">${ssrInterpolate(notice.title)}</h2><span class="shrink-0 rounded-full bg-ink-100 px-2.5 py-1 text-xs font-bold text-ink-700">${ssrInterpolate(notice.type)}</span></div><p class="text-xs font-semibold text-ink-600"><i class="far fa-calendar-alt mr-1.5"></i>${ssrInterpolate(new Date(notice.publish_date).toLocaleDateString("en-GB"))}</p><div class="flex items-center gap-2 border-t border-ink-100 pt-3">`);
					if (notice.file) _push(`<button type="button" class="ui-btn-outline px-4 py-2 text-xs"><i class="far fa-file-download"></i> Attachment </button>`);
					else _push(`<!---->`);
					_push(`<div class="ml-auto flex gap-2">`);
					_push(ssrRenderComponent(IconBtn_default, {
						to: `/notices/${notice.id}/show`,
						icon: "fa-eye",
						label: "View"
					}, null, _parent));
					_push(ssrRenderComponent(IconBtn_default, {
						to: `/settings/notices/${notice.id}/edit`,
						icon: "fa-edit",
						label: "Edit"
					}, null, _parent));
					_push(ssrRenderComponent(IconBtn_default, {
						icon: "fa-trash",
						label: "Delete",
						danger: "",
						onClick: ($event) => handleDelete(notice.id)
					}, null, _parent));
					_push(`</div></div></div>`);
				});
				_push(`<!--]--></div><!--]-->`);
			}
			_push(`</div>`);
		};
	}
});
// app/pages/settings/notices/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/settings/notices/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var notices_default = index_vue_vue_type_script_setup_true_lang_default;

export { notices_default as default };
//# sourceMappingURL=notices-BVW_7S33.mjs.map
