import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { u as useInstituteStore } from './institute-1eVug-oX.mjs';
import { b as useRoute, a as useRouter, d as useAsyncData, u as useNuxtApp, N as NuxtLink } from '../virtual/entry.mjs';
import { c as composables_exports } from './composables-DlwI-nmj.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { U as UiSearch_default } from './UiSearch-cdkTcJCZ.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { S as StatusBadge_default } from './StatusBadge-Bhh80MFP.mjs';
import { v as defineComponent, w as withAsyncContext, D as ref, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, j as createVNode, a2 as createTextVNode, O as isRef, u as unref, $ as includeBooleanAttr, a0 as ssrLooseContain, a1 as ssrLooseEqual, _ as ssrInterpolate, a7 as ssrRenderClass, X as useSSRContext } from '../_/vue.mjs';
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

// app/pages/settings/institutes/index.vue?vue&type=script&setup=true&lang.ts
var iconBtn = "flex size-9 items-center justify-center rounded-full border border-ink-200 text-ink-700 transition-colors hover:border-brand-500 hover:text-brand-700";
var delBtn = "flex size-9 items-center justify-center rounded-full border border-ink-200 text-red-600 transition-colors hover:border-red-500 hover:bg-red-50";
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const instituteStore = useInstituteStore();
		const route = useRoute();
		const router = useRouter();
		[__temp, __restore] = withAsyncContext(async () => useAsyncData("institutes", async () => {
			return await instituteStore.fetchInstitutes() ?? [];
		})), await __temp, __restore();
		const search = ref(route.query.search?.toString() || "");
		const searchStatus = ref(route.query.status?.toString() || "");
		const onSearchInput = async (val) => {
			const query = {
				...route.query,
				search: val || void 0
			};
			router.replace({
				path: route.path,
				query
			});
			await instituteStore.fetchInstitutes({
				search: search.value,
				status: searchStatus.value
			});
		};
		const { institutes, loading } = (0, composables_exports.storeToRefs)(instituteStore);
		const { $swal } = useNuxtApp();
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Institute List",
				crumbs: [
					{
						label: "Admin",
						to: "/admin"
					},
					{
						label: "Settings",
						to: "/settings"
					},
					{ label: "Institutes" }
				]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(BackButton_default, null, null, _parent, _scopeId));
						_push(ssrRenderNuxtLink(NuxtLink, {
							to: "/settings/institutes/add",
							class: "ui-btn-primary"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`<i class="far fa-plus"${_scopeId}></i> Add Institute `);
								else return [createVNode("i", { class: "far fa-plus" }), createTextVNode(" Add Institute ")];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(BackButton_default), createVNode(NuxtLink, {
						to: "/settings/institutes/add",
						class: "ui-btn-primary"
					}, {
						default: withCtx(() => [createVNode("i", { class: "far fa-plus" }), createTextVNode(" Add Institute ")]),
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
				placeholder: "Search by name",
				onSearch: onSearchInput
			}, null, _parent));
			_push(`</div><select class="ui-input md:w-52" aria-label="Status"><option value=""${includeBooleanAttr(Array.isArray(unref(searchStatus)) ? ssrLooseContain(unref(searchStatus), "") : ssrLooseEqual(unref(searchStatus), "")) ? " selected" : ""}>All Status</option><option value="Active"${includeBooleanAttr(Array.isArray(unref(searchStatus)) ? ssrLooseContain(unref(searchStatus), "Active") : ssrLooseEqual(unref(searchStatus), "Active")) ? " selected" : ""}>Active</option><option value="Inactive"${includeBooleanAttr(Array.isArray(unref(searchStatus)) ? ssrLooseContain(unref(searchStatus), "Inactive") : ssrLooseEqual(unref(searchStatus), "Inactive")) ? " selected" : ""}>Inactive</option></select></div>`);
			if (unref(loading)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (!unref(institutes).length) _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-hospital",
				message: "No institutes found"
			}, null, _parent));
			else {
				_push(`<!--[--><div class="ui-card hidden overflow-x-auto md:block"><table class="min-w-full text-left text-sm"><thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600"><tr><th class="px-4 py-3">#</th><th class="px-4 py-3">Name</th><th class="px-4 py-3">Type</th><th class="px-4 py-3">Status</th><th class="px-4 py-3 text-center">Actions</th></tr></thead><tbody><!--[-->`);
				ssrRenderList(unref(institutes), (institute, index) => {
					_push(`<tr class="border-t border-ink-100 hover:bg-ink-50"><td class="px-4 py-3 text-ink-600">${ssrInterpolate(index + 1)}</td><td class="px-4 py-3 font-semibold text-ink-900">${ssrInterpolate(institute.name)}</td><td class="px-4 py-3 text-ink-700">${ssrInterpolate(institute.type)}</td><td class="px-4 py-3">`);
					_push(ssrRenderComponent(StatusBadge_default, { status: institute.status }, null, _parent));
					_push(`</td><td class="px-4 py-3"><div class="flex justify-center gap-2">`);
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/settings/institutes/${institute.id}`,
						"aria-label": "Edit",
						class: iconBtn
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-edit"${_scopeId}></i>`);
							else return [createVNode("i", { class: "far fa-edit" })];
						}),
						_: 2
					}, _parent));
					_push(`<button type="button" aria-label="Delete" class="${ssrRenderClass(delBtn)}"><i class="far fa-trash"></i></button></div></td></tr>`);
				});
				_push(`<!--]--></tbody></table></div><div class="space-y-3 md:hidden"><!--[-->`);
				ssrRenderList(unref(institutes), (institute) => {
					_push(`<div class="ui-card space-y-3 p-4"><div class="flex items-start justify-between gap-3"><div class="min-w-0"><h2 class="text-base font-bold text-ink-900">${ssrInterpolate(institute.name)}</h2>`);
					if (institute.type) _push(`<p class="mt-0.5 text-xs font-semibold text-ink-600">${ssrInterpolate(institute.type)}</p>`);
					else _push(`<!---->`);
					_push(`</div>`);
					_push(ssrRenderComponent(StatusBadge_default, {
						status: institute.status,
						class: "shrink-0"
					}, null, _parent));
					_push(`</div><div class="flex gap-2 border-t border-ink-100 pt-3">`);
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/settings/institutes/${institute.id}`,
						class: "ui-btn-outline flex-1"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-edit"${_scopeId}></i> Edit `);
							else return [createVNode("i", { class: "far fa-edit" }), createTextVNode(" Edit ")];
						}),
						_: 2
					}, _parent));
					_push(`<button type="button" aria-label="Delete" class="${ssrRenderClass([delBtn, "size-11"])}"><i class="far fa-trash"></i></button></div></div>`);
				});
				_push(`<!--]--></div><!--]-->`);
			}
			_push(`</div>`);
		};
	}
});
// app/pages/settings/institutes/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/settings/institutes/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var institutes_default = index_vue_vue_type_script_setup_true_lang_default;

export { institutes_default as default };
//# sourceMappingURL=institutes-blx6y6kH.mjs.map
