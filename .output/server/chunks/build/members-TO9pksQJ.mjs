import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { u as useNuxtApp, b as useRoute, a as useRouter, d as useAsyncData, N as NuxtLink } from '../virtual/entry.mjs';
import { u as useMemberStore } from './member-C2pGtxNk.mjs';
import { c as composables_exports } from './composables-DlwI-nmj.mjs';
import { t as toast } from './toast-CyL3Wpg9.mjs';
import { s as ssrRenderList, r as renderList } from './render-list-T7RaFHiu.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { U as UiSearch_default } from './UiSearch-cdkTcJCZ.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { O as OverlyModal_default } from './OverlyModal-C_SYvKSQ.mjs';
import { v as defineComponent, D as ref, w as withAsyncContext, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, j as createVNode, a2 as createTextVNode, O as isRef, u as unref, $ as includeBooleanAttr, a0 as ssrLooseContain, a1 as ssrLooseEqual, _ as ssrInterpolate, a7 as ssrRenderClass, I as watch, af as ssrRenderTeleport, Z as ssrRenderAttr, a3 as toDisplayString, aa as openBlock, ab as createBlock, ac as withDirectives, ae as vModelText, N as createCommentVNode, Y as Fragment, aj as vModelRadio, X as useSSRContext } from '../_/vue.mjs';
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

// app/components/admin-member/StatusModal.vue?vue&type=script&setup=true&lang.ts
var StatusModal_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "StatusModal",
	__ssrInlineRender: true,
	props: {
		show: { type: Boolean },
		member: {}
	},
	emits: ["close", "submit"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const selectedStatus = ref("Active");
		const activateAt = ref("");
		watch(() => props.show, (open) => {
			if (!open || !props.member) return;
			selectedStatus.value = props.member.status;
			activateAt.value = !props.member.is_expired ? props.member.activate_at : "";
		}, { immediate: true });
		const getExpiredAt = (value) => {
			if (value?.length) {
				let date = new Date(value);
				date.setFullYear(date.getFullYear() + 1);
				return date.toISOString().split("T")[0];
			}
		};
		const statuses = [
			"Active",
			"Pending",
			"Inactive"
		];
		return (_ctx, _push, _parent, _attrs) => {
			ssrRenderTeleport(_push, (_push) => {
				if (__props.show && __props.member) _push(ssrRenderComponent(OverlyModal_default, {
					class: "!z-[100]",
					onClick: ($event) => emit("close")
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(`<div class="p-5 md:p-7"${_scopeId}><h3 class="text-xl font-extrabold text-ink-900"${_scopeId}>Update Member Status</h3><div class="mt-3 space-y-1 rounded-xl bg-ink-50 p-4 text-sm text-ink-700"${_scopeId}><p${_scopeId}>Name: <strong class="text-ink-900"${_scopeId}>${ssrInterpolate(__props.member?.user?.name)}</strong></p><p${_scopeId}>BMDC No: <strong class="text-ink-900"${_scopeId}>${ssrInterpolate(__props.member?.bmdc_reg_no)}</strong></p></div>`);
							if (__props.member.member_type === "General Member" && __props.member.status === "Active" && __props.member.activate_at === null) _push(`<div class="mt-4"${_scopeId}><label for="activateAt" class="ui-label"${_scopeId}>Activate at</label><input id="activateAt"${ssrRenderAttr("value", unref(activateAt))} class="ui-input"${includeBooleanAttr(!!__props.member?.activate_at?.length) ? " disabled" : ""} type="date"${_scopeId}><p class="mt-2 text-sm text-red-600"${_scopeId}> Expired At: <b${_scopeId}>${ssrInterpolate(getExpiredAt(unref(activateAt)))}</b></p></div>`);
							else _push(`<!---->`);
							if (__props.member.payment_info) {
								_push(`<div class="mt-4 space-y-2 rounded-xl bg-ink-50 p-4 text-sm text-ink-700"${_scopeId}><p${_scopeId}><b class="text-ink-900"${_scopeId}>Amount:</b> ${ssrInterpolate(__props.member.payment_info.amount)} ${ssrInterpolate(__props.member.payment_info.currency)}</p><p${_scopeId}><b class="text-ink-900"${_scopeId}>Method:</b> ${ssrInterpolate(__props.member.payment_info.method)}</p><p${_scopeId}><b class="text-ink-900"${_scopeId}>Paid At:</b> ${ssrInterpolate(__props.member.payment_info.paid_at)}</p><p class="break-words"${_scopeId}><b class="text-ink-900"${_scopeId}>Reference:</b> ${ssrInterpolate(__props.member.payment_info.reference)}</p>`);
								if (__props.member.payment_info.meta) {
									_push(`<div class="space-y-2"${_scopeId}><p class="break-words"${_scopeId}><b class="text-ink-900"${_scopeId}>Sender Info:</b> ${ssrInterpolate(__props.member.payment_info.meta.sender_info)}</p>`);
									if (__props.member.payment_info.meta.note) _push(`<p class="break-words"${_scopeId}><b class="text-ink-900"${_scopeId}>Note:</b> ${ssrInterpolate(__props.member.payment_info.meta.note)}</p>`);
									else _push(`<!---->`);
									_push(`</div>`);
								} else _push(`<!---->`);
								if (__props.member.payment_info.attachment_url) _push(`<div${_scopeId}><b class="text-ink-900"${_scopeId}>Attachment:</b><br${_scopeId}><a${ssrRenderAttr("href", __props.member.payment_info.attachment_url)} target="_blank" rel="noopener" class="font-semibold text-brand-700 underline"${_scopeId}> View Attachment </a></div>`);
								else _push(`<!---->`);
								if (__props.member.payment_info.for_membership_renewal) _push(`<p class="font-semibold text-amber-700"${_scopeId}> ✔ This payment is for membership renewal </p>`);
								else _push(`<p class="font-semibold text-green-700"${_scopeId}>✔ This payment is for membership</p>`);
								_push(`</div>`);
							} else _push(`<!---->`);
							_push(`<div class="mt-5 flex flex-wrap gap-2"${_scopeId}><!--[-->`);
							ssrRenderList(statuses, (status) => {
								_push(`<label${ssrRenderAttr("for", `status-${status}`)} class="${ssrRenderClass([unref(selectedStatus) === status ? "border-brand-600 bg-brand-50 text-brand-700" : "border-ink-200 text-ink-700 hover:border-ink-900", "flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition-colors"])}"${_scopeId}><input${ssrRenderAttr("id", `status-${status}`)}${includeBooleanAttr(ssrLooseEqual(unref(selectedStatus), status)) ? " checked" : ""} type="radio"${ssrRenderAttr("value", status)} class="size-4 accent-brand-600"${_scopeId}> ${ssrInterpolate(status)}</label>`);
							});
							_push(`<!--]--></div><div class="mt-6 flex justify-end gap-3"${_scopeId}><button type="button" class="ui-btn-outline"${_scopeId}>Cancel</button><button type="button" class="ui-btn-primary"${_scopeId}> Update and Verify </button></div></div>`);
						} else return [createVNode("div", { class: "p-5 md:p-7" }, [
							createVNode("h3", { class: "text-xl font-extrabold text-ink-900" }, "Update Member Status"),
							createVNode("div", { class: "mt-3 space-y-1 rounded-xl bg-ink-50 p-4 text-sm text-ink-700" }, [createVNode("p", null, [createTextVNode("Name: "), createVNode("strong", { class: "text-ink-900" }, toDisplayString(__props.member?.user?.name), 1)]), createVNode("p", null, [createTextVNode("BMDC No: "), createVNode("strong", { class: "text-ink-900" }, toDisplayString(__props.member?.bmdc_reg_no), 1)])]),
							__props.member.member_type === "General Member" && __props.member.status === "Active" && __props.member.activate_at === null ? (openBlock(), createBlock("div", {
								key: 0,
								class: "mt-4"
							}, [
								createVNode("label", {
									for: "activateAt",
									class: "ui-label"
								}, "Activate at"),
								withDirectives(createVNode("input", {
									id: "activateAt",
									"onUpdate:modelValue": ($event) => isRef(activateAt) ? activateAt.value = $event : null,
									class: "ui-input",
									disabled: !!__props.member?.activate_at?.length,
									type: "date"
								}, null, 8, ["onUpdate:modelValue", "disabled"]), [[vModelText, unref(activateAt)]]),
								createVNode("p", { class: "mt-2 text-sm text-red-600" }, [createTextVNode(" Expired At: "), createVNode("b", null, toDisplayString(getExpiredAt(unref(activateAt))), 1)])
							])) : createCommentVNode("", true),
							__props.member.payment_info ? (openBlock(), createBlock("div", {
								key: 1,
								class: "mt-4 space-y-2 rounded-xl bg-ink-50 p-4 text-sm text-ink-700"
							}, [
								createVNode("p", null, [createVNode("b", { class: "text-ink-900" }, "Amount:"), createTextVNode(" " + toDisplayString(__props.member.payment_info.amount) + " " + toDisplayString(__props.member.payment_info.currency), 1)]),
								createVNode("p", null, [createVNode("b", { class: "text-ink-900" }, "Method:"), createTextVNode(" " + toDisplayString(__props.member.payment_info.method), 1)]),
								createVNode("p", null, [createVNode("b", { class: "text-ink-900" }, "Paid At:"), createTextVNode(" " + toDisplayString(__props.member.payment_info.paid_at), 1)]),
								createVNode("p", { class: "break-words" }, [createVNode("b", { class: "text-ink-900" }, "Reference:"), createTextVNode(" " + toDisplayString(__props.member.payment_info.reference), 1)]),
								__props.member.payment_info.meta ? (openBlock(), createBlock("div", {
									key: 0,
									class: "space-y-2"
								}, [createVNode("p", { class: "break-words" }, [createVNode("b", { class: "text-ink-900" }, "Sender Info:"), createTextVNode(" " + toDisplayString(__props.member.payment_info.meta.sender_info), 1)]), __props.member.payment_info.meta.note ? (openBlock(), createBlock("p", {
									key: 0,
									class: "break-words"
								}, [createVNode("b", { class: "text-ink-900" }, "Note:"), createTextVNode(" " + toDisplayString(__props.member.payment_info.meta.note), 1)])) : createCommentVNode("", true)])) : createCommentVNode("", true),
								__props.member.payment_info.attachment_url ? (openBlock(), createBlock("div", { key: 1 }, [
									createVNode("b", { class: "text-ink-900" }, "Attachment:"),
									createVNode("br"),
									createVNode("a", {
										href: __props.member.payment_info.attachment_url,
										target: "_blank",
										rel: "noopener",
										class: "font-semibold text-brand-700 underline"
									}, " View Attachment ", 8, ["href"])
								])) : createCommentVNode("", true),
								__props.member.payment_info.for_membership_renewal ? (openBlock(), createBlock("p", {
									key: 2,
									class: "font-semibold text-amber-700"
								}, " ✔ This payment is for membership renewal ")) : (openBlock(), createBlock("p", {
									key: 3,
									class: "font-semibold text-green-700"
								}, "✔ This payment is for membership"))
							])) : createCommentVNode("", true),
							createVNode("div", { class: "mt-5 flex flex-wrap gap-2" }, [(openBlock(), createBlock(Fragment, null, renderList(statuses, (status) => {
								return createVNode("label", {
									key: status,
									for: `status-${status}`,
									class: ["flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition-colors", unref(selectedStatus) === status ? "border-brand-600 bg-brand-50 text-brand-700" : "border-ink-200 text-ink-700 hover:border-ink-900"]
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
								]), [[vModelRadio, unref(selectedStatus)]]), createTextVNode(" " + toDisplayString(status), 1)], 10, ["for"]);
							}), 64))]),
							createVNode("div", { class: "mt-6 flex justify-end gap-3" }, [createVNode("button", {
								type: "button",
								class: "ui-btn-outline",
								onClick: ($event) => emit("close")
							}, "Cancel", 8, ["onClick"]), createVNode("button", {
								type: "button",
								class: "ui-btn-primary",
								onClick: ($event) => emit("submit", {
									status: unref(selectedStatus),
									activateAt: unref(activateAt)
								})
							}, " Update and Verify ", 8, ["onClick"])])
						])];
					}),
					_: 1
				}, _parent));
				else _push(`<!---->`);
			}, "body", false, _parent);
		};
	}
});
// app/components/admin-member/StatusModal.vue
var _sfc_setup$2 = StatusModal_vue_vue_type_script_setup_true_lang_default.setup;
StatusModal_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin-member/StatusModal.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var StatusModal_default = Object.assign(StatusModal_vue_vue_type_script_setup_true_lang_default, { __name: "AdminMemberStatusModal" });
// app/components/admin-member/LmNoModal.vue?vue&type=script&setup=true&lang.ts
var LmNoModal_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "LmNoModal",
	__ssrInlineRender: true,
	props: {
		show: { type: Boolean },
		member: {}
	},
	emits: ["close", "submit"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const lmNo = ref(void 0);
		watch(() => props.show, (open) => {
			if (open && props.member) lmNo.value = props.member.lm_no;
		}, { immediate: true });
		return (_ctx, _push, _parent, _attrs) => {
			ssrRenderTeleport(_push, (_push) => {
				if (__props.show && __props.member) _push(ssrRenderComponent(OverlyModal_default, {
					class: "!z-[100]",
					onClick: ($event) => emit("close")
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<div class="p-5 md:p-7"${_scopeId}><h3 class="text-xl font-extrabold text-ink-900"${_scopeId}>Update Member LM No.</h3><div class="mt-3 space-y-1 rounded-xl bg-ink-50 p-4 text-sm text-ink-700"${_scopeId}><p${_scopeId}>Name: <strong class="text-ink-900"${_scopeId}>${ssrInterpolate(__props.member?.user?.name)}</strong></p><p${_scopeId}>BMDC No: <strong class="text-ink-900"${_scopeId}>${ssrInterpolate(__props.member?.bmdc_reg_no)}</strong></p></div><div class="mt-4"${_scopeId}><label for="lm_no" class="ui-label"${_scopeId}>Life Member No</label><input id="lm_no"${ssrRenderAttr("value", unref(lmNo))} class="ui-input" type="number"${_scopeId}></div><div class="mt-6 flex justify-end gap-3"${_scopeId}><button type="button" class="ui-btn-outline"${_scopeId}>Cancel</button><button type="button" class="ui-btn-primary"${_scopeId}>Update</button></div></div>`);
						else return [createVNode("div", { class: "p-5 md:p-7" }, [
							createVNode("h3", { class: "text-xl font-extrabold text-ink-900" }, "Update Member LM No."),
							createVNode("div", { class: "mt-3 space-y-1 rounded-xl bg-ink-50 p-4 text-sm text-ink-700" }, [createVNode("p", null, [createTextVNode("Name: "), createVNode("strong", { class: "text-ink-900" }, toDisplayString(__props.member?.user?.name), 1)]), createVNode("p", null, [createTextVNode("BMDC No: "), createVNode("strong", { class: "text-ink-900" }, toDisplayString(__props.member?.bmdc_reg_no), 1)])]),
							createVNode("div", { class: "mt-4" }, [createVNode("label", {
								for: "lm_no",
								class: "ui-label"
							}, "Life Member No"), withDirectives(createVNode("input", {
								id: "lm_no",
								"onUpdate:modelValue": ($event) => isRef(lmNo) ? lmNo.value = $event : null,
								class: "ui-input",
								type: "number"
							}, null, 8, ["onUpdate:modelValue"]), [[vModelText, unref(lmNo)]])]),
							createVNode("div", { class: "mt-6 flex justify-end gap-3" }, [createVNode("button", {
								type: "button",
								class: "ui-btn-outline",
								onClick: ($event) => emit("close")
							}, "Cancel", 8, ["onClick"]), createVNode("button", {
								type: "button",
								class: "ui-btn-primary",
								onClick: ($event) => emit("submit", unref(lmNo))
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
// app/components/admin-member/LmNoModal.vue
var _sfc_setup$1 = LmNoModal_vue_vue_type_script_setup_true_lang_default.setup;
LmNoModal_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin-member/LmNoModal.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var LmNoModal_default = Object.assign(LmNoModal_vue_vue_type_script_setup_true_lang_default, { __name: "AdminMemberLmNoModal" });
// app/pages/members/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const { $swal } = useNuxtApp();
		const route = useRoute();
		useRouter();
		const memberStore = useMemberStore();
		const search = ref(route.query.search?.toString() || "");
		const searchStatus = ref(route.query.status?.toString() || "");
		const searchType = ref(route.query.type?.toString() || "");
		[__temp, __restore] = withAsyncContext(async () => useAsyncData("members", async () => {
			return await memberStore.fetchMembers({
				search: search.value,
				status: searchStatus.value,
				type: searchType.value
			}) ?? [];
		}, { watch: [
			search,
			searchStatus,
			searchType
		] })), await __temp, __restore();
		const { members, loading } = (0, composables_exports.storeToRefs)(memberStore);
		const showStatusModal = ref(false);
		const selectedMember = ref(null);
		const showLmNoModal = ref(false);
		const handleStatusSubmit = async (payload) => {
			if (!selectedMember.value) return;
			try {
				await memberStore.updateMemberStatus(selectedMember.value.id, payload.status, payload.activateAt);
				showStatusModal.value = false;
				toast.success(`Status updated to ${payload.status}`);
			} catch {
				toast.error("Failed to update status");
			}
		};
		const handleLmNoSubmit = async (lmNo) => {
			if (!selectedMember.value) return;
			try {
				await memberStore.updateMemberLmNo(selectedMember.value.id, lmNo, { ...route.query });
				showLmNoModal.value = false;
				toast.success(`LM no updated to ${lmNo}`);
			} catch (e) {
				toast.error(e?.response?.data?.message ?? "Failed to update LM no.");
			}
		};
		const typeClass = (type) => type === "Life Member" ? "bg-green-50 text-green-700" : type === "General Member" ? "bg-amber-50 text-amber-700" : "bg-ink-100 text-ink-600";
		const statusClass = (status) => status === "Active" ? "bg-green-50 text-green-700" : status === "Pending" ? "bg-amber-50 text-amber-700" : status === "Inactive" ? "bg-red-50 text-red-700" : "bg-ink-100 text-ink-600";
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-7xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Member List",
				subtitle: "All members, their status and membership details",
				crumbs: [{
					label: "Admin",
					to: "/admin"
				}, { label: "Manage Members" }]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(BackButton_default, null, null, _parent, _scopeId));
						_push(ssrRenderNuxtLink(NuxtLink, {
							to: "/members/create",
							class: "ui-btn-primary"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`<i class="far fa-plus"${_scopeId}></i> Add Member `);
								else return [createVNode("i", { class: "far fa-plus" }), createTextVNode(" Add Member ")];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(BackButton_default), createVNode(NuxtLink, {
						to: "/members/create",
						class: "ui-btn-primary"
					}, {
						default: withCtx(() => [createVNode("i", { class: "far fa-plus" }), createTextVNode(" Add Member ")]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(`<div class="ui-card grid gap-3 p-4 md:grid-cols-[1fr_13rem_13rem]">`);
			_push(ssrRenderComponent(UiSearch_default, {
				modelValue: unref(search),
				"onUpdate:modelValue": ($event) => isRef(search) ? search.value = $event : null,
				"min-length": 3,
				placeholder: "Search by name, phone, or BMDC No"
			}, null, _parent));
			_push(`<select class="ui-input rounded-full" aria-label="Filter by status"><option value=""${includeBooleanAttr(Array.isArray(unref(searchStatus)) ? ssrLooseContain(unref(searchStatus), "") : ssrLooseEqual(unref(searchStatus), "")) ? " selected" : ""}>All Status</option><option value="Active"${includeBooleanAttr(Array.isArray(unref(searchStatus)) ? ssrLooseContain(unref(searchStatus), "Active") : ssrLooseEqual(unref(searchStatus), "Active")) ? " selected" : ""}>Active</option><option value="Pending"${includeBooleanAttr(Array.isArray(unref(searchStatus)) ? ssrLooseContain(unref(searchStatus), "Pending") : ssrLooseEqual(unref(searchStatus), "Pending")) ? " selected" : ""}>Pending</option></select><select class="ui-input rounded-full" aria-label="Filter by type"><option value=""${includeBooleanAttr(Array.isArray(unref(searchType)) ? ssrLooseContain(unref(searchType), "") : ssrLooseEqual(unref(searchType), "")) ? " selected" : ""}>All Type</option><option value="General Member"${includeBooleanAttr(Array.isArray(unref(searchType)) ? ssrLooseContain(unref(searchType), "General Member") : ssrLooseEqual(unref(searchType), "General Member")) ? " selected" : ""}>General Member</option><option value="Life Member"${includeBooleanAttr(Array.isArray(unref(searchType)) ? ssrLooseContain(unref(searchType), "Life Member") : ssrLooseEqual(unref(searchType), "Life Member")) ? " selected" : ""}>Life Member</option></select></div>`);
			if (unref(loading) && !unref(members).length) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (!unref(members).length) _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-users",
				message: "No members found"
			}, null, _parent));
			else {
				_push(`<!--[--><div class="ui-card hidden overflow-x-auto xl:block"><table class="min-w-full text-left text-sm"><thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600"><tr><th class="px-3 py-3">#</th><th class="px-3 py-3">Name (EN)</th><th class="px-3 py-3">BMDC No</th><th class="px-3 py-3">Phone</th><th class="px-3 py-3">Chambers</th><th class="px-3 py-3">Type</th><th class="px-3 py-3">LM No</th><th class="px-3 py-3">Activate At</th><th class="px-3 py-3">Status</th><th class="px-3 py-3 text-center">Actions</th></tr></thead><tbody><!--[-->`);
				ssrRenderList(unref(members), (member, index) => {
					_push(`<tr class="border-t border-ink-100 align-top hover:bg-ink-50"><td class="px-3 py-3 text-ink-600">${ssrInterpolate(index + 1)}</td><td class="px-3 py-3 font-semibold text-ink-900">${ssrInterpolate(member.user?.name || "N/A")}</td><td class="whitespace-nowrap px-3 py-3">${ssrInterpolate(member.bmdc_reg_no || "N/A")}</td><td class="whitespace-nowrap px-3 py-3">${ssrInterpolate(member.user?.phone || "N/A")}</td><td class="px-3 py-3">${ssrInterpolate(member.chambers_count || 0)}</td><td class="px-3 py-3"><span class="${ssrRenderClass([typeClass(member.member_type), "inline-block whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-bold"])}">${ssrInterpolate(member.member_type || "N/A")}</span></td><td class="px-3 py-3"><span>${ssrInterpolate(member.lm_no || "N/A")}</span><br>`);
					if (member.member_type === "Life Member") _push(`<button type="button" class="text-xs font-bold text-brand-700 hover:underline"> Update </button>`);
					else _push(`<!---->`);
					_push(`</td><td class="whitespace-nowrap px-3 py-3"><div>${ssrInterpolate(member.activate_at || "N/A")}</div>`);
					if (member.member_type === "General Member" && member.days_left !== null && member.status === "Active") {
						_push(`<div class="text-[11px]">`);
						if (member.days_left > 0) _push(`<span class="font-semibold text-green-700">(Val: ${ssrInterpolate(member.days_left)} days)</span>`);
						else _push(`<span class="font-semibold text-red-600">(Expired)</span>`);
						_push(`</div>`);
					} else _push(`<!---->`);
					_push(`</td><td class="px-3 py-3"><span class="${ssrRenderClass([statusClass(member.status), "inline-block rounded-full px-2.5 py-1 text-xs font-bold"])}">${ssrInterpolate(member.status || "N/A")}</span><br><button type="button" class="mt-1 text-xs font-bold text-brand-700 hover:underline"> Update </button></td><td class="px-3 py-3"><div class="flex justify-center gap-2">`);
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/members/${member.id}/edit`,
						"aria-label": "Edit",
						class: "flex size-9 items-center justify-center rounded-full border border-ink-200 text-ink-700 transition-colors hover:border-brand-500 hover:text-brand-700"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-edit"${_scopeId}></i>`);
							else return [createVNode("i", { class: "far fa-edit" })];
						}),
						_: 2
					}, _parent));
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/members/${member.id}/show`,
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
				_push(`<!--]--></tbody></table></div><div class="space-y-3 xl:hidden"><!--[-->`);
				ssrRenderList(unref(members), (member) => {
					_push(`<div class="ui-card space-y-3 p-4"><div class="flex items-start justify-between gap-3"><div class="min-w-0"><h2 class="break-words text-base font-bold text-ink-900">${ssrInterpolate(member.user?.name || "N/A")}</h2><p class="text-xs text-ink-600">${ssrInterpolate(member.user?.phone || "N/A")}</p></div><span class="${ssrRenderClass([statusClass(member.status), "shrink-0 rounded-full px-2.5 py-1 text-xs font-bold"])}">${ssrInterpolate(member.status || "N/A")}</span></div><div class="grid grid-cols-2 gap-3 text-sm"><div class="rounded-xl bg-ink-50 px-3 py-2"><div class="text-[11px] font-semibold uppercase text-ink-500">BMDC No</div><div class="break-words font-semibold text-ink-900">${ssrInterpolate(member.bmdc_reg_no || "N/A")}</div></div><div class="rounded-xl bg-ink-50 px-3 py-2"><div class="text-[11px] font-semibold uppercase text-ink-500">Chambers</div><div class="font-semibold text-ink-900">${ssrInterpolate(member.chambers_count || 0)}</div></div><div class="rounded-xl bg-ink-50 px-3 py-2"><div class="text-[11px] font-semibold uppercase text-ink-500">Type</div><span class="${ssrRenderClass([typeClass(member.member_type), "mt-0.5 inline-block rounded-full px-2.5 py-0.5 text-xs font-bold"])}">${ssrInterpolate(member.member_type || "N/A")}</span></div><div class="rounded-xl bg-ink-50 px-3 py-2"><div class="text-[11px] font-semibold uppercase text-ink-500">LM No</div><div class="font-semibold text-ink-900">${ssrInterpolate(member.lm_no || "N/A")}</div>`);
					if (member.member_type === "Life Member") _push(`<button type="button" class="text-xs font-bold text-brand-700 hover:underline"> Update </button>`);
					else _push(`<!---->`);
					_push(`</div><div class="col-span-2 rounded-xl bg-ink-50 px-3 py-2"><div class="text-[11px] font-semibold uppercase text-ink-500">Activate At</div><div class="font-semibold text-ink-900">${ssrInterpolate(member.activate_at || "N/A")}</div>`);
					if (member.member_type === "General Member" && member.days_left !== null && member.status === "Active") {
						_push(`<div class="text-[11px]">`);
						if (member.days_left > 0) _push(`<span class="font-semibold text-green-700">(Val: ${ssrInterpolate(member.days_left)} days)</span>`);
						else _push(`<span class="font-semibold text-red-600">(Expired)</span>`);
						_push(`</div>`);
					} else _push(`<!---->`);
					_push(`</div></div><div class="flex flex-wrap gap-2 border-t border-ink-100 pt-3"><button type="button" class="ui-btn-outline px-4 py-2 text-xs"><i class="far fa-badge-check"></i> Update Status </button>`);
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/members/${member.id}/show`,
						class: "ui-btn-outline px-4 py-2 text-xs"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-eye"${_scopeId}></i> View `);
							else return [createVNode("i", { class: "far fa-eye" }), createTextVNode(" View ")];
						}),
						_: 2
					}, _parent));
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/members/${member.id}/edit`,
						class: "ui-btn-outline px-4 py-2 text-xs"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-edit"${_scopeId}></i> Edit `);
							else return [createVNode("i", { class: "far fa-edit" }), createTextVNode(" Edit ")];
						}),
						_: 2
					}, _parent));
					_push(`<button type="button" class="ui-btn-outline px-4 py-2 text-xs text-red-600"><i class="far fa-trash"></i> Delete </button></div></div>`);
				});
				_push(`<!--]--></div><!--]-->`);
			}
			_push(ssrRenderComponent(StatusModal_default, {
				show: unref(showStatusModal),
				member: unref(selectedMember),
				onClose: ($event) => showStatusModal.value = false,
				onSubmit: handleStatusSubmit
			}, null, _parent));
			_push(ssrRenderComponent(LmNoModal_default, {
				show: unref(showLmNoModal),
				member: unref(selectedMember),
				onClose: ($event) => showLmNoModal.value = false,
				onSubmit: handleLmNoSubmit
			}, null, _parent));
			_push(`</div>`);
		};
	}
});
// app/pages/members/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/members/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var members_default = index_vue_vue_type_script_setup_true_lang_default;

export { members_default as default };
//# sourceMappingURL=members-TO9pksQJ.mjs.map
