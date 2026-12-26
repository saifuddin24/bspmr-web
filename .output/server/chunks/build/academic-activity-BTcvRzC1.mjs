import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { u as useAcademicActivitiesStore } from './academic-activities-DlwDL4iK.mjs';
import { u as useNuxtApp, b as useRoute, a as useRouter, d as useAsyncData, N as NuxtLink } from '../virtual/entry.mjs';
import { c as composables_exports } from './composables-DlwI-nmj.mjs';
import { t as toast } from './toast-CyL3Wpg9.mjs';
import { s as ssrRenderList, r as renderList } from './render-list-T7RaFHiu.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { U as UiSearch_default } from './UiSearch-cdkTcJCZ.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { M as MediaCells_default } from './MediaCells-BkJt8AvX.mjs';
import { S as StatusBadge_default } from './StatusBadge-pVdSwi2X.mjs';
import { O as OverlyModal_default } from './OverlyModal-C_SYvKSQ.mjs';
import { v as defineComponent, D as ref, w as withAsyncContext, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, j as createVNode, a2 as createTextVNode, O as isRef, u as unref, $ as includeBooleanAttr, a0 as ssrLooseContain, a1 as ssrLooseEqual, Z as ssrRenderAttr, _ as ssrInterpolate, aa as openBlock, ab as createBlock, Y as Fragment, ac as withDirectives, aj as vModelRadio, a3 as toDisplayString, X as useSSRContext } from '../_/vue.mjs';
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

// app/pages/settings/academic-activity/index.vue?vue&type=script&setup=true&lang.ts
var actionBtn = "flex size-9 items-center justify-center rounded-full border border-ink-200 text-ink-700 transition-colors hover:border-brand-500 hover:text-brand-700";
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const academicActivitiesStore = useAcademicActivitiesStore();
		const { $swal } = useNuxtApp();
		const route = useRoute();
		const router = useRouter();
		const search = ref(route.query.search?.toString() || "");
		const searchStatus = ref(route.query.status?.toString() || "");
		const searchCategory = ref(route.query.catergory?.toString() || "");
		[__temp, __restore] = withAsyncContext(async () => useAsyncData("academicActivitiesList", async () => {
			return await academicActivitiesStore.fetchAllAcademicActivities({
				search: search.value,
				status: searchStatus.value,
				category: searchCategory.value
			}) ?? [];
		}, { watch: [
			search,
			searchStatus,
			searchCategory
		] })), await __temp, __restore();
		const { academicActivitiesList, loading } = (0, composables_exports.storeToRefs)(academicActivitiesStore);
		const showStatusModal = ref(false);
		const selectedStatus = ref("Pending");
		const selectedActivityId = ref(null);
		const statusOptions = [
			"Pending",
			"Published",
			"Archived",
			"Rejected"
		];
		const processing = ref(false);
		const confirmStatusUpdate = async () => {
			if (!selectedActivityId.value) return;
			processing.value = true;
			try {
				await academicActivitiesStore.updateStatus(selectedActivityId.value, selectedStatus.value);
				showStatusModal.value = false;
				setTimeout(() => (void 0).location.reload(), 1e3);
				toast.success(`Status updated to ${selectedStatus.value}`);
			} catch (err) {
				$swal.fire("Error", "Failed to update status", "error");
			} finally {
				processing.value = false;
			}
		};
		const onSearchInput = async (val) => {
			const query = {
				...route.query,
				search: val || void 0
			};
			router.replace({
				path: route.path,
				query
			});
			await academicActivitiesStore.fetchAllAcademicActivities({
				search: search.value,
				status: searchStatus.value,
				category: searchCategory.value
			});
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-7xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Academic Activities List",
				crumbs: [
					{
						label: "Admin",
						to: "/admin"
					},
					{
						label: "Settings",
						to: "/settings"
					},
					{ label: "Academic Activity" }
				]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(BackButton_default, null, null, _parent, _scopeId));
						_push(ssrRenderNuxtLink(NuxtLink, {
							to: "/settings/academic-activity/add",
							class: "ui-btn-primary"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`<i class="far fa-plus"${_scopeId}></i> Add Academic Activities `);
								else return [createVNode("i", { class: "far fa-plus" }), createTextVNode(" Add Academic Activities ")];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(BackButton_default), createVNode(NuxtLink, {
						to: "/settings/academic-activity/add",
						class: "ui-btn-primary"
					}, {
						default: withCtx(() => [createVNode("i", { class: "far fa-plus" }), createTextVNode(" Add Academic Activities ")]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(`<div class="ui-card flex flex-col gap-3 p-4 md:flex-row md:items-center"><div class="min-w-0 flex-1">`);
			_push(ssrRenderComponent(UiSearch_default, {
				modelValue: unref(search),
				"onUpdate:modelValue": ($event) => isRef(search) ? search.value = $event : null,
				"min-length": 3,
				placeholder: "Search by title",
				onSearch: onSearchInput
			}, null, _parent));
			_push(`</div><select class="ui-input md:w-52" aria-label="Status"><option value=""${includeBooleanAttr(Array.isArray(unref(searchStatus)) ? ssrLooseContain(unref(searchStatus), "") : ssrLooseEqual(unref(searchStatus), "")) ? " selected" : ""}>All Status</option><option value="Pending"${includeBooleanAttr(Array.isArray(unref(searchStatus)) ? ssrLooseContain(unref(searchStatus), "Pending") : ssrLooseEqual(unref(searchStatus), "Pending")) ? " selected" : ""}>Pending</option><option value="Published"${includeBooleanAttr(Array.isArray(unref(searchStatus)) ? ssrLooseContain(unref(searchStatus), "Published") : ssrLooseEqual(unref(searchStatus), "Published")) ? " selected" : ""}>Published</option><option value="Rejected"${includeBooleanAttr(Array.isArray(unref(searchStatus)) ? ssrLooseContain(unref(searchStatus), "Rejected") : ssrLooseEqual(unref(searchStatus), "Rejected")) ? " selected" : ""}>Rejected</option></select><select class="ui-input md:w-52" aria-label="Category"><option value=""${includeBooleanAttr(Array.isArray(unref(searchCategory)) ? ssrLooseContain(unref(searchCategory), "") : ssrLooseEqual(unref(searchCategory), "")) ? " selected" : ""}>All Category</option><!--[-->`);
			ssrRenderList(unref(academicActivitiesStore).activityCategories, (category) => {
				_push(`<option${ssrRenderAttr("value", category)}${includeBooleanAttr(Array.isArray(unref(searchCategory)) ? ssrLooseContain(unref(searchCategory), category) : ssrLooseEqual(unref(searchCategory), category)) ? " selected" : ""}>${ssrInterpolate(category)}</option>`);
			});
			_push(`<!--]--></select></div>`);
			if (unref(loading)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (!unref(academicActivitiesList).length) _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-university",
				message: "No academic activity found"
			}, null, _parent));
			else {
				_push(`<!--[--><div class="ui-card hidden overflow-x-auto md:block"><table class="min-w-full text-left text-sm"><thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600"><tr><th class="px-4 py-3">#</th><th class="px-4 py-3">Title</th><th class="px-4 py-3">Category</th><th class="px-4 py-3">Images</th><th class="px-4 py-3">Videos</th><th class="px-4 py-3 text-center">Status</th><th class="px-4 py-3 text-center">Actions</th></tr></thead><tbody><!--[-->`);
				ssrRenderList(unref(academicActivitiesList), (item, index) => {
					_push(`<tr class="border-t border-ink-100 align-middle hover:bg-ink-50"><td class="px-4 py-3 text-ink-600">${ssrInterpolate(index + 1)}</td><td class="max-w-xs px-4 py-3"><span class="line-clamp-1 font-semibold text-ink-900">${ssrInterpolate(item.title)}</span></td><td class="px-4 py-3 text-ink-700">${ssrInterpolate(item.category)}</td><td class="px-4 py-3">`);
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
					_push(`<button type="button" class="mt-1 block w-full text-xs font-bold text-brand-700 hover:underline" title="Update Status"> Update </button></td><td class="px-4 py-3"><div class="flex justify-center gap-2">`);
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/academic-activities/${item.id}`,
						"aria-label": "View",
						class: actionBtn
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-eye"${_scopeId}></i>`);
							else return [createVNode("i", { class: "far fa-eye" })];
						}),
						_: 2
					}, _parent));
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/settings/academic-activity/${item.id}/edit`,
						"aria-label": "Edit",
						class: actionBtn
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-edit"${_scopeId}></i>`);
							else return [createVNode("i", { class: "far fa-edit" })];
						}),
						_: 2
					}, _parent));
					_push(`<button type="button" aria-label="Delete" class="flex size-9 items-center justify-center rounded-full border border-ink-200 text-red-600 transition-colors hover:border-red-500 hover:bg-red-50"><i class="far fa-trash"></i></button></div></td></tr>`);
				});
				_push(`<!--]--></tbody></table></div><div class="space-y-3 md:hidden"><!--[-->`);
				ssrRenderList(unref(academicActivitiesList), (item) => {
					_push(`<div class="ui-card space-y-3 p-4"><div class="flex items-start justify-between gap-3"><div class="min-w-0"><h2 class="text-base font-bold text-ink-900">${ssrInterpolate(item.title)}</h2>`);
					if (item.category) _push(`<p class="mt-0.5 text-xs font-semibold text-ink-600">${ssrInterpolate(item.category)}</p>`);
					else _push(`<!---->`);
					_push(`</div><div class="shrink-0 text-center">`);
					_push(ssrRenderComponent(StatusBadge_default, { status: item.status }, null, _parent));
					_push(`<button type="button" class="mt-1 block w-full text-xs font-bold text-brand-700 hover:underline"> Update </button></div></div>`);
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
					_push(`<div class="flex gap-2 border-t border-ink-100 pt-3">`);
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/academic-activities/${item.id}`,
						class: "ui-btn-outline flex-1"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-eye"${_scopeId}></i> View `);
							else return [createVNode("i", { class: "far fa-eye" }), createTextVNode(" View ")];
						}),
						_: 2
					}, _parent));
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/settings/academic-activity/${item.id}/edit`,
						class: "ui-btn-outline flex-1"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-edit"${_scopeId}></i> Edit `);
							else return [createVNode("i", { class: "far fa-edit" }), createTextVNode(" Edit ")];
						}),
						_: 2
					}, _parent));
					_push(`<button type="button" aria-label="Delete" class="flex size-11 shrink-0 items-center justify-center rounded-full border border-ink-200 text-red-600 transition-colors hover:border-red-500 hover:bg-red-50"><i class="far fa-trash"></i></button></div></div>`);
				});
				_push(`<!--]--></div><!--]-->`);
			}
			if (unref(showStatusModal)) _push(ssrRenderComponent(OverlyModal_default, { onClick: ($event) => showStatusModal.value = false }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="p-6"${_scopeId}><h3 class="mb-4 text-center text-lg font-extrabold text-ink-900"${_scopeId}>Update Activity Status</h3><div class="mx-auto mb-6 max-w-xs space-y-2"${_scopeId}><!--[-->`);
						ssrRenderList(statusOptions, (status) => {
							_push(`<label${ssrRenderAttr("for", `status-${status}`)} class="flex items-center gap-3 rounded-xl border border-ink-100 px-4 py-2.5 text-sm font-semibold text-ink-900 transition-colors hover:border-brand-300"${_scopeId}><input${ssrRenderAttr("id", `status-${status}`)}${includeBooleanAttr(ssrLooseEqual(unref(selectedStatus), status)) ? " checked" : ""} type="radio"${ssrRenderAttr("value", status)} class="size-4 accent-brand-600"${_scopeId}><span class="capitalize"${_scopeId}>${ssrInterpolate(status)}</span></label>`);
						});
						_push(`<!--]--></div><div class="flex justify-end gap-2"${_scopeId}><button type="button" class="ui-btn-outline"${_scopeId}>Cancel</button><button type="button" class="ui-btn-primary"${includeBooleanAttr(unref(processing)) ? " disabled" : ""}${_scopeId}>${ssrInterpolate(unref(processing) ? "Updating..." : "Update")}</button></div></div>`);
					} else return [createVNode("div", { class: "p-6" }, [
						createVNode("h3", { class: "mb-4 text-center text-lg font-extrabold text-ink-900" }, "Update Activity Status"),
						createVNode("div", { class: "mx-auto mb-6 max-w-xs space-y-2" }, [(openBlock(), createBlock(Fragment, null, renderList(statusOptions, (status) => {
							return createVNode("label", {
								key: status,
								for: `status-${status}`,
								class: "flex items-center gap-3 rounded-xl border border-ink-100 px-4 py-2.5 text-sm font-semibold text-ink-900 transition-colors hover:border-brand-300"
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
							]), [[vModelRadio, unref(selectedStatus)]]), createVNode("span", { class: "capitalize" }, toDisplayString(status), 1)], 8, ["for"]);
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
// app/pages/settings/academic-activity/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/settings/academic-activity/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var academic_activity_default = index_vue_vue_type_script_setup_true_lang_default;

export { academic_activity_default as default };
//# sourceMappingURL=academic-activity-BTcvRzC1.mjs.map
