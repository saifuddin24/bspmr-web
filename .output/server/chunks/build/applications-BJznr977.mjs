import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { u as useNuxtApp, d as useAsyncData, N as NuxtLink } from '../virtual/entry.mjs';
import { u as useApplicationsStore } from './application-COvMLM6f.mjs';
import { c as composables_exports } from './composables-DlwI-nmj.mjs';
import { t as toast } from './toast-CyL3Wpg9.mjs';
import { s as ssrRenderList, r as renderList } from './render-list-T7RaFHiu.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { O as OverlyModal_default } from './OverlyModal-C_SYvKSQ.mjs';
import { v as defineComponent, w as withAsyncContext, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, j as createVNode, u as unref, _ as ssrInterpolate, a7 as ssrRenderClass, a2 as createTextVNode, D as ref, I as watch, af as ssrRenderTeleport, Z as ssrRenderAttr, $ as includeBooleanAttr, a1 as ssrLooseEqual, a3 as toDisplayString, aa as openBlock, ab as createBlock, Y as Fragment, ac as withDirectives, O as isRef, aj as vModelRadio, X as useSSRContext } from '../_/vue.mjs';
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

// app/components/admin-application/StatusModal.vue?vue&type=script&setup=true&lang.ts
var StatusModal_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StatusModal",
	__ssrInlineRender: true,
	props: {
		show: { type: Boolean },
		application: {}
	},
	emits: ["close", "submit"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const selectedStatus = ref("Pending");
		watch(() => props.show, (open) => {
			if (open && props.application) selectedStatus.value = props.application.status || "Pending";
		}, { immediate: true });
		const statuses = [
			"Pending",
			"Approved",
			"Rejected"
		];
		return (_ctx, _push, _parent, _attrs) => {
			ssrRenderTeleport(_push, (_push) => {
				if (__props.show && __props.application) _push(ssrRenderComponent(OverlyModal_default, {
					class: "!z-[100]",
					onClick: ($event) => emit("close")
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(`<div class="p-5 md:p-7"${_scopeId}><h3 class="text-xl font-extrabold text-ink-900"${_scopeId}>Update Application Status</h3><p class="mt-3 break-words rounded-xl bg-ink-50 p-4 text-sm text-ink-700"${_scopeId}> Subject: <strong class="text-ink-900"${_scopeId}>${ssrInterpolate(__props.application?.subject)}</strong></p><div class="mt-5 flex flex-wrap gap-2"${_scopeId}><!--[-->`);
							ssrRenderList(statuses, (status) => {
								_push(`<label${ssrRenderAttr("for", `app-status-${status}`)} class="${ssrRenderClass([unref(selectedStatus) === status ? "border-brand-600 bg-brand-50 text-brand-700" : "border-ink-200 text-ink-700 hover:border-ink-900", "flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition-colors"])}"${_scopeId}><input${ssrRenderAttr("id", `app-status-${status}`)}${includeBooleanAttr(ssrLooseEqual(unref(selectedStatus), status)) ? " checked" : ""} type="radio"${ssrRenderAttr("value", status)} class="size-4 accent-brand-600"${_scopeId}> ${ssrInterpolate(status)}</label>`);
							});
							_push(`<!--]--></div><div class="mt-6 flex justify-end gap-3"${_scopeId}><button type="button" class="ui-btn-outline"${_scopeId}>Cancel</button><button type="button" class="ui-btn-primary"${_scopeId}>Update</button></div></div>`);
						} else return [createVNode("div", { class: "p-5 md:p-7" }, [
							createVNode("h3", { class: "text-xl font-extrabold text-ink-900" }, "Update Application Status"),
							createVNode("p", { class: "mt-3 break-words rounded-xl bg-ink-50 p-4 text-sm text-ink-700" }, [createTextVNode(" Subject: "), createVNode("strong", { class: "text-ink-900" }, toDisplayString(__props.application?.subject), 1)]),
							createVNode("div", { class: "mt-5 flex flex-wrap gap-2" }, [(openBlock(), createBlock(Fragment, null, renderList(statuses, (status) => {
								return createVNode("label", {
									key: status,
									for: `app-status-${status}`,
									class: ["flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition-colors", unref(selectedStatus) === status ? "border-brand-600 bg-brand-50 text-brand-700" : "border-ink-200 text-ink-700 hover:border-ink-900"]
								}, [withDirectives(createVNode("input", {
									id: `app-status-${status}`,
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
								onClick: ($event) => emit("submit", unref(selectedStatus))
							}, "Update", 8, ["onClick"])])
						])];
					}),
					_: 1
				}, _parent));
				else _push(`<!---->`);
			}, "body", false, _parent);
		};
	}
});
// app/components/admin-application/StatusModal.vue
var _sfc_setup$1 = StatusModal_vue_vue_type_script_setup_true_lang_default.setup;
StatusModal_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin-application/StatusModal.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var StatusModal_default = Object.assign(StatusModal_vue_vue_type_script_setup_true_lang_default, { __name: "AdminApplicationStatusModal" });
// app/pages/applications/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const { $swal } = useNuxtApp();
		const applicationsStore = useApplicationsStore();
		const { applications, loading } = (0, composables_exports.storeToRefs)(applicationsStore);
		[__temp, __restore] = withAsyncContext(async () => useAsyncData("my-applications", async () => {
			await applicationsStore.fetchAllApplications();
			return applications?.value;
		})), await __temp, __restore();
		const showStatusModal = ref(false);
		const selectedApplication = ref(null);
		const handleStatusSubmit = async (status) => {
			if (!selectedApplication.value) return;
			try {
				await applicationsStore.updateApplicationStatus(selectedApplication.value.id, status);
				showStatusModal.value = false;
				toast.success(`Status updated to ${status}`);
				await applicationsStore.fetchAllApplications();
			} catch {
				toast.error("Failed to update status");
			}
		};
		const statusClass = (status) => status === "Approved" ? "bg-green-50 text-green-700" : status === "Rejected" ? "bg-red-50 text-red-700" : status === "Pending" ? "bg-amber-50 text-amber-700" : "bg-ink-100 text-ink-600";
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Manage Applications",
				subtitle: "Applications submitted by members",
				crumbs: [{
					label: "Admin",
					to: "/admin"
				}, { label: "Applications" }]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(BackButton_default, null, null, _parent, _scopeId));
					else return [createVNode(BackButton_default)];
				}),
				_: 1
			}, _parent));
			if (unref(loading) && !unref(applications)?.length) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (!unref(applications)?.length) _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-file",
				message: "No applications found"
			}, null, _parent));
			else {
				_push(`<!--[--><div class="ui-card hidden overflow-x-auto md:block"><table class="min-w-full text-left text-sm"><thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600"><tr><th class="px-4 py-3">#</th><th class="px-4 py-3">To</th><th class="px-4 py-3">Subject</th><th class="px-4 py-3">Description</th><th class="px-4 py-3">Status</th><th class="px-4 py-3">Created At</th><th class="px-4 py-3 text-center">Actions</th></tr></thead><tbody><!--[-->`);
				ssrRenderList(unref(applications), (app, index) => {
					_push(`<tr class="border-t border-ink-100 align-top hover:bg-ink-50"><td class="px-4 py-3 text-ink-600">${ssrInterpolate(index + 1)}</td><td class="px-4 py-3">${ssrInterpolate(app?.ec_committee?.post)}</td><td class="max-w-[14rem] break-words px-4 py-3 font-semibold text-ink-900">${ssrInterpolate(app.subject)}</td><td class="max-w-xs px-4 py-3"><div class="break-words text-ink-700">${app.description.substr(0, 100) ?? ""}</div></td><td class="px-4 py-3"><span class="${ssrRenderClass([statusClass(app.status), "inline-block rounded-full px-2.5 py-1 text-xs font-bold"])}">${ssrInterpolate(app.status)}</span><br><button type="button" class="mt-1 text-xs font-bold text-brand-700 hover:underline"> Update </button></td><td class="whitespace-nowrap px-4 py-3">${ssrInterpolate(new Date(app.created_at).toLocaleDateString("en-GB"))}</td><td class="px-4 py-3"><div class="flex justify-center gap-2">`);
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/applications/${app.id}/show`,
						"aria-label": "View",
						class: "flex size-9 items-center justify-center rounded-full border border-ink-200 text-ink-700 transition-colors hover:border-brand-500 hover:text-brand-700"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-eye"${_scopeId}></i>`);
							else return [createVNode("i", { class: "far fa-eye" })];
						}),
						_: 2
					}, _parent));
					_push(`<button type="button" aria-label="Delete" class="flex size-9 items-center justify-center rounded-full border border-ink-200 text-red-600 transition-colors hover:border-red-500 hover:bg-red-50"><i class="far fa-trash"></i></button></div></td></tr>`);
				});
				_push(`<!--]--></tbody></table></div><div class="space-y-3 md:hidden"><!--[-->`);
				ssrRenderList(unref(applications), (app) => {
					_push(`<div class="ui-card space-y-3 p-4"><div class="flex items-start justify-between gap-3"><h2 class="min-w-0 break-words text-base font-bold text-ink-900">${ssrInterpolate(app.subject)}</h2><span class="${ssrRenderClass([statusClass(app.status), "shrink-0 rounded-full px-2.5 py-1 text-xs font-bold"])}">${ssrInterpolate(app.status)}</span></div><div class="grid grid-cols-2 gap-3 text-sm"><div class="rounded-xl bg-ink-50 px-3 py-2"><div class="text-[11px] font-semibold uppercase text-ink-500">To</div><div class="break-words font-semibold text-ink-900">${ssrInterpolate(app?.ec_committee?.post || "-")}</div></div><div class="rounded-xl bg-ink-50 px-3 py-2"><div class="text-[11px] font-semibold uppercase text-ink-500">Created At</div><div class="font-semibold text-ink-900">${ssrInterpolate(new Date(app.created_at).toLocaleDateString("en-GB"))}</div></div></div><div class="break-words text-sm text-ink-700">${app.description.substr(0, 100) ?? ""}</div><div class="flex flex-wrap gap-2 border-t border-ink-100 pt-3"><button type="button" class="ui-btn-outline px-4 py-2 text-xs"><i class="far fa-badge-check"></i> Update Status </button>`);
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/applications/${app.id}/show`,
						class: "ui-btn-outline px-4 py-2 text-xs"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-eye"${_scopeId}></i> View `);
							else return [createVNode("i", { class: "far fa-eye" }), createTextVNode(" View ")];
						}),
						_: 2
					}, _parent));
					_push(`<button type="button" class="ui-btn-outline px-4 py-2 text-xs text-red-600"><i class="far fa-trash"></i> Delete </button></div></div>`);
				});
				_push(`<!--]--></div><!--]-->`);
			}
			_push(ssrRenderComponent(StatusModal_default, {
				show: unref(showStatusModal),
				application: unref(selectedApplication),
				onClose: ($event) => showStatusModal.value = false,
				onSubmit: handleStatusSubmit
			}, null, _parent));
			_push(`</div>`);
		};
	}
});
// app/pages/applications/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/applications/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var applications_default = index_vue_vue_type_script_setup_true_lang_default;

export { applications_default as default };
//# sourceMappingURL=applications-BJznr977.mjs.map
