import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { u as useResearchStore } from './research-F2Zb8r2q.mjs';
import { u as useNuxtApp, b as useRoute, a as useRouter, N as NuxtLink } from '../virtual/entry.mjs';
import { s as ssrRenderList, r as renderList } from './render-list-T7RaFHiu.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { U as UiSearch_default } from './UiSearch-cdkTcJCZ.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { S as StatusBadge_default } from './StatusBadge-CL1W5LUw.mjs';
import { O as OverlyModal_default } from './OverlyModal-C_SYvKSQ.mjs';
import { v as defineComponent, D as ref, I as watch, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, j as createVNode, O as isRef, u as unref, $ as includeBooleanAttr, a0 as ssrLooseContain, a1 as ssrLooseEqual, Z as ssrRenderAttr, _ as ssrInterpolate, a2 as createTextVNode, a3 as toDisplayString, af as ssrRenderTeleport, a7 as ssrRenderClass, aa as openBlock, ab as createBlock, Y as Fragment, ac as withDirectives, aj as vModelRadio, X as useSSRContext } from '../_/vue.mjs';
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

// app/components/admin-research/StatusModal.vue?vue&type=script&setup=true&lang.ts
var StatusModal_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StatusModal",
	__ssrInlineRender: true,
	props: {
		show: { type: Boolean },
		research: {},
		processing: { type: Boolean }
	},
	emits: ["close", "submit"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const statusOptions = [
			"Pending",
			"Published",
			"Rejected",
			"Archived"
		];
		const selectedStatus = ref("Pending");
		watch(() => props.show, (open) => {
			if (open && props.research) selectedStatus.value = props.research.status;
		}, { immediate: true });
		return (_ctx, _push, _parent, _attrs) => {
			ssrRenderTeleport(_push, (_push) => {
				if (__props.show && __props.research) _push(ssrRenderComponent(OverlyModal_default, {
					class: "!z-[100]",
					onClick: ($event) => emit("close")
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(`<div class="p-5 md:p-7"${_scopeId}><h3 class="text-xl font-extrabold text-ink-900"${_scopeId}>Update Research Status</h3><div class="mt-3 space-y-1 rounded-xl bg-ink-50 p-4 text-sm text-ink-700"${_scopeId}><p class="break-words"${_scopeId}><strong class="text-ink-900"${_scopeId}>Title:</strong> ${ssrInterpolate(__props.research?.title)}</p><p${_scopeId}><strong class="text-ink-900"${_scopeId}>Author:</strong> ${ssrInterpolate(__props.research?.member?.user?.name)}</p></div><div class="mt-5 grid grid-cols-2 gap-2"${_scopeId}><!--[-->`);
							ssrRenderList(statusOptions, (status) => {
								_push(`<label${ssrRenderAttr("for", `research-status-${status}`)} class="${ssrRenderClass([unref(selectedStatus) === status ? "border-brand-600 bg-brand-50 text-brand-700" : "border-ink-200 text-ink-700 hover:border-ink-900", "flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition-colors"])}"${_scopeId}><input${ssrRenderAttr("id", `research-status-${status}`)}${includeBooleanAttr(ssrLooseEqual(unref(selectedStatus), status)) ? " checked" : ""} type="radio"${ssrRenderAttr("value", status)} class="size-4 accent-brand-600"${_scopeId}> ${ssrInterpolate(status)}</label>`);
							});
							_push(`<!--]--></div><div class="mt-6 flex justify-end gap-3"${_scopeId}><button type="button" class="ui-btn-outline"${_scopeId}>Cancel</button><button type="button" class="ui-btn-primary"${includeBooleanAttr(__props.processing) ? " disabled" : ""}${_scopeId}>${ssrInterpolate(__props.processing ? "Updating..." : "Update")}</button></div></div>`);
						} else return [createVNode("div", { class: "p-5 md:p-7" }, [
							createVNode("h3", { class: "text-xl font-extrabold text-ink-900" }, "Update Research Status"),
							createVNode("div", { class: "mt-3 space-y-1 rounded-xl bg-ink-50 p-4 text-sm text-ink-700" }, [createVNode("p", { class: "break-words" }, [createVNode("strong", { class: "text-ink-900" }, "Title:"), createTextVNode(" " + toDisplayString(__props.research?.title), 1)]), createVNode("p", null, [createVNode("strong", { class: "text-ink-900" }, "Author:"), createTextVNode(" " + toDisplayString(__props.research?.member?.user?.name), 1)])]),
							createVNode("div", { class: "mt-5 grid grid-cols-2 gap-2" }, [(openBlock(), createBlock(Fragment, null, renderList(statusOptions, (status) => {
								return createVNode("label", {
									key: status,
									for: `research-status-${status}`,
									class: ["flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition-colors", unref(selectedStatus) === status ? "border-brand-600 bg-brand-50 text-brand-700" : "border-ink-200 text-ink-700 hover:border-ink-900"]
								}, [withDirectives(createVNode("input", {
									id: `research-status-${status}`,
									"onUpdate:modelValue": ($event) => isRef(selectedStatus) ? selectedStatus.value = $event : null,
									type: "radio",
									value: status,
									class: "size-4 accent-brand-600"
								}, null, 8, [
									"id",
									"onUpdate:modelValue",
									"value"
								]), [[vModelRadio, unref(selectedStatus)]]), createTextVNode(" " + toDisplayString(status), 1)], 10, ["for"]);
							}), 64))]),
							createVNode("div", { class: "mt-6 flex justify-end gap-3" }, [createVNode("button", {
								type: "button",
								class: "ui-btn-outline",
								onClick: ($event) => emit("close")
							}, "Cancel", 8, ["onClick"]), createVNode("button", {
								type: "button",
								class: "ui-btn-primary",
								disabled: __props.processing,
								onClick: ($event) => emit("submit", unref(selectedStatus))
							}, toDisplayString(__props.processing ? "Updating..." : "Update"), 9, ["disabled", "onClick"])])
						])];
					}),
					_: 1
				}, _parent));
				else _push(`<!---->`);
			}, "body", false, _parent);
		};
	}
});
// app/components/admin-research/StatusModal.vue
var _sfc_setup$1 = StatusModal_vue_vue_type_script_setup_true_lang_default.setup;
StatusModal_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin-research/StatusModal.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var StatusModal_default = Object.assign(StatusModal_vue_vue_type_script_setup_true_lang_default, { __name: "AdminResearchStatusModal" });
// app/pages/researches/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	setup(__props) {
		const researchStore = useResearchStore();
		const { $swal } = useNuxtApp();
		const processing = ref(false);
		const selectedResearch = ref(null);
		const showStatusModal = ref(false);
		const route = useRoute();
		const router = useRouter();
		const search = ref(route.query.search?.toString() || "");
		const searchStatus = ref(route.query.status?.toString() || "");
		const searchAuthor = ref(route.query.catergory?.toString() || "");
		const handleStatusUpdate = async (status) => {
			if (!selectedResearch.value) return;
			processing.value = true;
			try {
				await researchStore.updateStatus(selectedResearch.value.id, status);
				showStatusModal.value = false;
				$swal.fire("Success", "Status updated successfully", "success");
				await researchStore.fetchAllResearches();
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
			await researchStore.fetchAllResearches({
				search: search.value,
				status: searchStatus.value,
				author: searchAuthor.value
			});
		};
		watch(search, (newVal) => {
			onSearchInput(newVal);
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-7xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "All Researches",
				subtitle: "Researches submitted by members",
				crumbs: [{
					label: "Admin",
					to: "/admin"
				}, { label: "Researches" }]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(BackButton_default, null, null, _parent, _scopeId));
					else return [createVNode(BackButton_default)];
				}),
				_: 1
			}, _parent));
			_push(`<div class="ui-card grid gap-3 p-4 md:grid-cols-[1fr_13rem_13rem]">`);
			_push(ssrRenderComponent(UiSearch_default, {
				modelValue: unref(search),
				"onUpdate:modelValue": ($event) => isRef(search) ? search.value = $event : null,
				"min-length": 3,
				placeholder: "Search by title",
				onSearch: onSearchInput
			}, null, _parent));
			_push(`<select class="ui-input rounded-full" aria-label="Filter by status"><option value=""${includeBooleanAttr(Array.isArray(unref(searchStatus)) ? ssrLooseContain(unref(searchStatus), "") : ssrLooseEqual(unref(searchStatus), "")) ? " selected" : ""}>All Status</option><option value="Pending"${includeBooleanAttr(Array.isArray(unref(searchStatus)) ? ssrLooseContain(unref(searchStatus), "Pending") : ssrLooseEqual(unref(searchStatus), "Pending")) ? " selected" : ""}>Pending</option><option value="Published"${includeBooleanAttr(Array.isArray(unref(searchStatus)) ? ssrLooseContain(unref(searchStatus), "Published") : ssrLooseEqual(unref(searchStatus), "Published")) ? " selected" : ""}>Published</option><option value="Rejected"${includeBooleanAttr(Array.isArray(unref(searchStatus)) ? ssrLooseContain(unref(searchStatus), "Rejected") : ssrLooseEqual(unref(searchStatus), "Rejected")) ? " selected" : ""}>Rejected</option></select><select class="ui-input rounded-full" aria-label="Filter by author"><option value=""${includeBooleanAttr(Array.isArray(unref(searchAuthor)) ? ssrLooseContain(unref(searchAuthor), "") : ssrLooseEqual(unref(searchAuthor), "")) ? " selected" : ""}>All Author</option><!--[-->`);
			ssrRenderList(unref(researchStore).researchAuthors, (author) => {
				_push(`<option${ssrRenderAttr("value", author.id)}${includeBooleanAttr(Array.isArray(unref(searchAuthor)) ? ssrLooseContain(unref(searchAuthor), author.id) : ssrLooseEqual(unref(searchAuthor), author.id)) ? " selected" : ""}>${ssrInterpolate(author.name)}</option>`);
			});
			_push(`<!--]--></select></div>`);
			if (unref(researchStore).loading && !unref(researchStore).researches.length) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (!unref(researchStore).researches.length) _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-newspaper",
				message: "No researches found"
			}, null, _parent));
			else {
				_push(`<!--[--><div class="ui-card hidden overflow-x-auto md:block"><table class="min-w-full text-left text-sm"><thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600"><tr><th class="px-4 py-3">#</th><th class="px-4 py-3">Title</th><th class="px-4 py-3">Author</th><th class="px-4 py-3">Created</th><th class="px-4 py-3">Attachment</th><th class="px-4 py-3">Status</th><th class="px-4 py-3 text-center">Actions</th></tr></thead><tbody><!--[-->`);
				ssrRenderList(unref(researchStore).researches, (research, index) => {
					_push(`<tr class="border-t border-ink-100 align-top hover:bg-ink-50"><td class="px-4 py-3 text-ink-600">${ssrInterpolate(index + 1)}</td><td class="max-w-xs px-4 py-3"><span class="line-clamp-1 font-semibold text-ink-900">${ssrInterpolate(research.title)}</span></td><td class="px-4 py-3">`);
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/print/member-list/${research.member?.id}`,
						class: "font-semibold text-brand-700 hover:underline"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`${ssrInterpolate(research.member?.user?.name || "Unknown")}`);
							else return [createTextVNode(toDisplayString(research.member?.user?.name || "Unknown"), 1)];
						}),
						_: 2
					}, _parent));
					_push(`</td><td class="whitespace-nowrap px-4 py-3">${ssrInterpolate(new Date(research.created_at).toLocaleDateString("en-GB"))}</td><td class="px-4 py-3">`);
					if (research.file) _push(`<a${ssrRenderAttr("href", research.file)} target="_blank" rel="noopener" class="font-semibold text-brand-700 hover:underline"> View File </a>`);
					else _push(`<span class="text-ink-500">No File</span>`);
					_push(`</td><td class="px-4 py-3">`);
					_push(ssrRenderComponent(StatusBadge_default, { status: research.status }, null, _parent));
					_push(`<br><button type="button" class="mt-1 text-xs font-bold text-brand-700 hover:underline"> Update </button></td><td class="px-4 py-3"><div class="flex justify-center gap-2">`);
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/researches/${research.id}/show`,
						"aria-label": "View",
						class: "flex size-9 items-center justify-center rounded-full border border-ink-200 text-ink-700 transition-colors hover:border-brand-500 hover:text-brand-700"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-eye"${_scopeId}></i>`);
							else return [createVNode("i", { class: "far fa-eye" })];
						}),
						_: 2
					}, _parent));
					_push(`<button type="button" aria-label="Delete" class="flex size-9 items-center justify-center rounded-full border border-ink-200 text-red-600 transition-colors hover:border-red-500 hover:bg-red-50"><i class="far fa-trash-alt"></i></button></div></td></tr>`);
				});
				_push(`<!--]--></tbody></table></div><div class="space-y-3 md:hidden"><!--[-->`);
				ssrRenderList(unref(researchStore).researches, (research) => {
					_push(`<div class="ui-card space-y-3 p-4"><div class="flex items-start justify-between gap-3"><h2 class="min-w-0 break-words text-base font-bold text-ink-900">${ssrInterpolate(research.title)}</h2>`);
					_push(ssrRenderComponent(StatusBadge_default, {
						status: research.status,
						class: "shrink-0"
					}, null, _parent));
					_push(`</div><div class="grid grid-cols-2 gap-3 text-sm"><div class="rounded-xl bg-ink-50 px-3 py-2"><div class="text-[11px] font-semibold uppercase text-ink-500">Author</div>`);
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/print/member-list/${research.member?.id}`,
						class: "break-words font-semibold text-brand-700 hover:underline"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`${ssrInterpolate(research.member?.user?.name || "Unknown")}`);
							else return [createTextVNode(toDisplayString(research.member?.user?.name || "Unknown"), 1)];
						}),
						_: 2
					}, _parent));
					_push(`</div><div class="rounded-xl bg-ink-50 px-3 py-2"><div class="text-[11px] font-semibold uppercase text-ink-500">Created</div><div class="font-semibold text-ink-900">${ssrInterpolate(new Date(research.created_at).toLocaleDateString("en-GB"))}</div></div><div class="col-span-2 rounded-xl bg-ink-50 px-3 py-2"><div class="text-[11px] font-semibold uppercase text-ink-500">Attachment</div>`);
					if (research.file) _push(`<a${ssrRenderAttr("href", research.file)} target="_blank" rel="noopener" class="font-semibold text-brand-700 hover:underline"> View File </a>`);
					else _push(`<span class="text-ink-500">No File</span>`);
					_push(`</div></div><div class="flex flex-wrap gap-2 border-t border-ink-100 pt-3"><button type="button" class="ui-btn-outline px-4 py-2 text-xs"><i class="far fa-badge-check"></i> Update Status </button>`);
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/researches/${research.id}/show`,
						class: "ui-btn-outline px-4 py-2 text-xs"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-eye"${_scopeId}></i> View `);
							else return [createVNode("i", { class: "far fa-eye" }), createTextVNode(" View ")];
						}),
						_: 2
					}, _parent));
					_push(`<button type="button" class="ui-btn-outline px-4 py-2 text-xs text-red-600"><i class="far fa-trash-alt"></i> Delete </button></div></div>`);
				});
				_push(`<!--]--></div><!--]-->`);
			}
			_push(ssrRenderComponent(StatusModal_default, {
				show: unref(showStatusModal),
				research: unref(selectedResearch),
				processing: unref(processing),
				onClose: ($event) => showStatusModal.value = false,
				onSubmit: handleStatusUpdate
			}, null, _parent));
			_push(`</div>`);
		};
	}
});
// app/pages/researches/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/researches/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var researches_default = index_vue_vue_type_script_setup_true_lang_default;

export { researches_default as default };
//# sourceMappingURL=researches-CT7T6ANI.mjs.map
