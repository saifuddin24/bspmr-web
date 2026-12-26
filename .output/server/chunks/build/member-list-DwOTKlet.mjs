import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { u as useMemberStore } from './member-C2pGtxNk.mjs';
import { c as composables_exports } from './composables-DlwI-nmj.mjs';
import { d as useAsyncData, N as NuxtLink } from '../virtual/entry.mjs';
import { s as ssrRenderList, r as renderList } from './render-list-T7RaFHiu.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { _ as _sfc_main } from './PrintButton-C1wnJgfq.mjs';
import { L as LetterHead_default, S as Sheet_default } from './LetterHead-Bo4YFPOF.mjs';
import { T as Table_default } from './Table-BlySVJ2H.mjs';
import { S as Status_default } from './Status-Bw8-s435.mjs';
import { v as defineComponent, w as withAsyncContext, D as ref, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, $ as includeBooleanAttr, u as unref, _ as ssrInterpolate, j as createVNode, a2 as createTextVNode, a3 as toDisplayString, a0 as ssrLooseContain, a1 as ssrLooseEqual, ag as ssrRenderDynamicModel, Z as ssrRenderAttr, aa as openBlock, ab as createBlock, N as createCommentVNode, Y as Fragment, ac as withDirectives, O as isRef, ad as vModelSelect, ai as vModelCheckbox, E as computed, X as useSSRContext } from '../_/vue.mjs';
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
import './_virtual_public-C90oZgW0.mjs';

// app/pages/print/member-list/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const memberStore = useMemberStore();
		const { members, loading } = (0, composables_exports.storeToRefs)(memberStore);
		const memberTypeFilter = ref("all");
		const statusFilter = ref("all");
		[__temp, __restore] = withAsyncContext(async () => useAsyncData("members", async () => {
			return await memberStore.fetchMembers() ?? [];
		})), await __temp, __restore();
		const rows = computed(() => Array.isArray(memberStore.members) ? memberStore.members : []);
		const filteredRows = computed(() => {
			return rows.value.filter((r) => {
				const memberTypeSel = memberTypeFilter.value;
				const statusSel = statusFilter.value;
				const memberTypeOk = memberTypeSel === "all" ? true : String(r.member_type ?? "") === memberTypeSel;
				const statusOk = statusSel === "all" ? true : String(r.status ?? "") === statusSel;
				return memberTypeOk && statusOk;
			});
		});
		const availableColumns = [
			{
				key: "index",
				label: "#"
			},
			{
				key: "photo",
				label: "Photo"
			},
			{
				key: "name",
				label: "Name"
			},
			{
				key: "member_type",
				label: "Member Type"
			},
			{
				key: "lm_no",
				label: "LM no."
			},
			{
				key: "bmdc_reg_no",
				label: "BMDC No"
			},
			{
				key: "phone",
				label: "Phone"
			},
			{
				key: "email",
				label: "Email"
			},
			{
				key: "education_info",
				label: "Edu Info"
			},
			{
				key: "status",
				label: "Status"
			}
		];
		const selectedColumns = ref(availableColumns.map((c) => c.key));
		const eduArr = (val) => {
			if (!val) return [];
			if (Array.isArray(val)) return val;
			if (typeof val === "string") try {
				const j = JSON.parse(val);
				return Array.isArray(j) ? j : [];
			} catch {
				return [];
			}
			return [];
		};
		const downloadingExcel = ref(false);
		const downloadExcel = async () => {
			if (downloadingExcel.value) return;
			downloadingExcel.value = true;
			try {
				const params = {};
				if (statusFilter.value !== "all") params.status = statusFilter.value;
				if (memberTypeFilter.value !== "all") params.type = memberTypeFilter.value;
				if (selectedColumns.value?.length) params.columns = selectedColumns.value.join(",");
				await memberStore.exportMembersExcel(params);
			} finally {
				downloadingExcel.value = false;
			}
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-7xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Member List",
				subtitle: "Filter, choose columns, then print or export to Excel.",
				crumbs: [
					{
						label: "Admin",
						to: "/admin"
					},
					{
						label: "Report & Printing",
						to: "/print"
					},
					{ label: "Member List" }
				]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(BackButton_default, null, null, _parent, _scopeId));
						_push(ssrRenderComponent(_sfc_main, null, null, _parent, _scopeId));
						_push(`<button type="button" class="ui-btn-outline"${includeBooleanAttr(unref(downloadingExcel)) ? " disabled" : ""} title="Download Excel"${_scopeId}><i class="far fa-file-excel"${_scopeId}></i> ${ssrInterpolate(unref(downloadingExcel) ? "Downloading..." : "Excel")}</button>`);
					} else return [
						createVNode(BackButton_default),
						createVNode(_sfc_main),
						createVNode("button", {
							type: "button",
							class: "ui-btn-outline",
							disabled: unref(downloadingExcel),
							title: "Download Excel",
							onClick: downloadExcel
						}, [createVNode("i", { class: "far fa-file-excel" }), createTextVNode(" " + toDisplayString(unref(downloadingExcel) ? "Downloading..." : "Excel"), 1)], 8, ["disabled"])
					];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Sheet_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(LetterHead_default, null, null, _parent, _scopeId));
						_push(`<div class="flex justify-center"${_scopeId}><h2 class="text-xl font-extrabold text-ink-900 print:font-bold"${_scopeId}>BSPMR Member List</h2></div><div class="grid gap-4 rounded-2xl border border-ink-100 bg-ink-50 p-4 sm:grid-cols-2 lg:max-w-xl print:hidden"${_scopeId}><div${_scopeId}><label class="ui-label" for="m-type"${_scopeId}>Member Type</label><select id="m-type" class="ui-input bg-white" title="Filter by member type"${_scopeId}><option value="all"${includeBooleanAttr(Array.isArray(unref(memberTypeFilter)) ? ssrLooseContain(unref(memberTypeFilter), "all") : ssrLooseEqual(unref(memberTypeFilter), "all")) ? " selected" : ""}${_scopeId}>All</option><option value="General Member"${includeBooleanAttr(Array.isArray(unref(memberTypeFilter)) ? ssrLooseContain(unref(memberTypeFilter), "General Member") : ssrLooseEqual(unref(memberTypeFilter), "General Member")) ? " selected" : ""}${_scopeId}>General Member</option><option value="Life Member"${includeBooleanAttr(Array.isArray(unref(memberTypeFilter)) ? ssrLooseContain(unref(memberTypeFilter), "Life Member") : ssrLooseEqual(unref(memberTypeFilter), "Life Member")) ? " selected" : ""}${_scopeId}>Life Member</option></select></div><div${_scopeId}><label class="ui-label" for="m-status"${_scopeId}>Status</label><select id="m-status" class="ui-input bg-white" title="Filter by status"${_scopeId}><option value="all"${includeBooleanAttr(Array.isArray(unref(statusFilter)) ? ssrLooseContain(unref(statusFilter), "all") : ssrLooseEqual(unref(statusFilter), "all")) ? " selected" : ""}${_scopeId}>All</option><option value="Active"${includeBooleanAttr(Array.isArray(unref(statusFilter)) ? ssrLooseContain(unref(statusFilter), "Active") : ssrLooseEqual(unref(statusFilter), "Active")) ? " selected" : ""}${_scopeId}>Active</option><option value="Inactive"${includeBooleanAttr(Array.isArray(unref(statusFilter)) ? ssrLooseContain(unref(statusFilter), "Inactive") : ssrLooseEqual(unref(statusFilter), "Inactive")) ? " selected" : ""}${_scopeId}>Inactive</option><option value="Pending"${includeBooleanAttr(Array.isArray(unref(statusFilter)) ? ssrLooseContain(unref(statusFilter), "Pending") : ssrLooseEqual(unref(statusFilter), "Pending")) ? " selected" : ""}${_scopeId}>Pending</option></select></div></div><div class="flex flex-wrap items-center gap-2 print:hidden"${_scopeId}><span class="mr-1 text-xs font-bold uppercase tracking-wide text-ink-600"${_scopeId}>Select Columns</span><!--[-->`);
						ssrRenderList(availableColumns, (col) => {
							_push(`<label class="inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-3 py-1 text-xs font-semibold text-ink-900 transition-colors hover:border-ink-900"${_scopeId}><input type="checkbox"${ssrRenderDynamicModel("checkbox", unref(selectedColumns), col.key)}${ssrRenderAttr("value", col.key)} class="accent-brand-600"${_scopeId}> ${ssrInterpolate(col.label)}</label>`);
						});
						_push(`<!--]--></div>`);
						_push(ssrRenderComponent(Table_default, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<thead${_scopeId}><tr${_scopeId}>`);
									if (unref(selectedColumns).includes("index")) _push(`<th class="text-left"${_scopeId}>#</th>`);
									else _push(`<!---->`);
									if (unref(selectedColumns).includes("photo")) _push(`<th class="text-left"${_scopeId}>Photo</th>`);
									else _push(`<!---->`);
									if (unref(selectedColumns).includes("name")) _push(`<th class="text-left"${_scopeId}>Name</th>`);
									else _push(`<!---->`);
									if (unref(selectedColumns).includes("member_type")) _push(`<th class="text-left"${_scopeId}>Member Type</th>`);
									else _push(`<!---->`);
									if (unref(selectedColumns).includes("lm_no")) _push(`<th class="text-left"${_scopeId}>LM no.</th>`);
									else _push(`<!---->`);
									if (unref(selectedColumns).includes("bmdc_reg_no")) _push(`<th class="text-left"${_scopeId}>BMDC No</th>`);
									else _push(`<!---->`);
									if (unref(selectedColumns).includes("phone")) _push(`<th class="text-left"${_scopeId}>Phone</th>`);
									else _push(`<!---->`);
									if (unref(selectedColumns).includes("email")) _push(`<th class="text-left"${_scopeId}>Email</th>`);
									else _push(`<!---->`);
									if (unref(selectedColumns).includes("education_info")) _push(`<th class="text-left"${_scopeId}>Edu Info</th>`);
									else _push(`<!---->`);
									if (unref(selectedColumns).includes("status")) _push(`<th class="text-left"${_scopeId}>Status</th>`);
									else _push(`<!---->`);
									_push(`</tr></thead><tbody${_scopeId}>`);
									if (unref(loading)) _push(`<tr${_scopeId}><td${ssrRenderAttr("colspan", unref(selectedColumns).length || 1)} class="text-center"${_scopeId}>Loading...</td></tr>`);
									else if (unref(members).length > 0 && unref(filteredRows).length > 0) {
										_push(`<!--[-->`);
										ssrRenderList(unref(filteredRows), (member, index) => {
											_push(`<tr${_scopeId}>`);
											if (unref(selectedColumns).includes("index")) _push(`<td${_scopeId}>${ssrInterpolate(index + 1)}</td>`);
											else _push(`<!---->`);
											if (unref(selectedColumns).includes("photo")) {
												_push(`<td${_scopeId}><div class="h-16 w-14 shrink-0"${_scopeId}>`);
												if (member.user?.photo) _push(`<img${ssrRenderAttr("src", member.user?.photo)} alt="Member Photo" class="size-full rounded border border-ink-200 object-cover"${_scopeId}>`);
												else _push(`<div class="flex size-full items-center justify-center rounded border border-ink-200 bg-ink-100 text-center text-xs text-ink-400"${_scopeId}> No Photo </div>`);
												_push(`</div></td>`);
											} else _push(`<!---->`);
											if (unref(selectedColumns).includes("name")) {
												_push(`<td${_scopeId}>`);
												_push(ssrRenderNuxtLink(NuxtLink, {
													to: `/print/member-list/${member.id}`,
													class: "font-semibold text-brand-700 hover:underline print:text-black print:no-underline"
												}, {
													default: withCtx((_, _push, _parent, _scopeId) => {
														if (_push) _push(`${ssrInterpolate(member.user?.name || "N/A")}`);
														else return [createTextVNode(toDisplayString(member.user?.name || "N/A"), 1)];
													}),
													_: 2
												}, _parent, _scopeId));
												_push(`<p class="text-xs font-bold"${_scopeId}>${ssrInterpolate(member.user?.designation || "N/A")}</p><p class="text-xs"${_scopeId}>${ssrInterpolate(member.user?.institute?.name || "N/A")}</p></td>`);
											} else _push(`<!---->`);
											if (unref(selectedColumns).includes("member_type")) _push(`<td${_scopeId}>${ssrInterpolate(member.member_type)}</td>`);
											else _push(`<!---->`);
											if (unref(selectedColumns).includes("lm_no")) _push(`<td${_scopeId}>${ssrInterpolate(member.lm_no || "N/A")}</td>`);
											else _push(`<!---->`);
											if (unref(selectedColumns).includes("bmdc_reg_no")) _push(`<td${_scopeId}>${ssrInterpolate(member.bmdc_reg_no || "N/A")}</td>`);
											else _push(`<!---->`);
											if (unref(selectedColumns).includes("phone")) _push(`<td class="whitespace-nowrap"${_scopeId}>${ssrInterpolate(member.user?.phone || "N/A")}</td>`);
											else _push(`<!---->`);
											if (unref(selectedColumns).includes("email")) _push(`<td${_scopeId}>${ssrInterpolate(member.user?.email || "N/A")}</td>`);
											else _push(`<!---->`);
											if (unref(selectedColumns).includes("education_info")) {
												_push(`<td class="align-top"${_scopeId}>`);
												if (eduArr(member.education_info).length) {
													_push(`<!--[-->`);
													ssrRenderList(eduArr(member.education_info), (e, i) => {
														_push(`<div class="leading-tight"${_scopeId}><p${_scopeId}>`);
														if (e.degree) _push(`<b${_scopeId}>${ssrInterpolate(e.degree)}</b>`);
														else _push(`<!---->`);
														if (e.year) _push(`<b${_scopeId}> — ${ssrInterpolate(e.year)}</b>`);
														else _push(`<!---->`);
														_push(`</p>`);
														if (e.institute) _push(`<p class="text-xs"${_scopeId}>${ssrInterpolate(e.institute)}</p>`);
														else _push(`<!---->`);
														if (i < eduArr(member.education_info).length - 1) _push(`<hr class="my-0.5 border-ink-200 print:border-black"${_scopeId}>`);
														else _push(`<!---->`);
														_push(`</div>`);
													});
													_push(`<!--]-->`);
												} else _push(`<!---->`);
												if (eduArr(member.education_info).length === 0) _push(`<span${_scopeId}>N/A</span>`);
												else _push(`<!---->`);
												_push(`</td>`);
											} else _push(`<!---->`);
											if (unref(selectedColumns).includes("status")) {
												_push(`<td${_scopeId}>`);
												_push(ssrRenderComponent(Status_default, { value: member.status }, null, _parent, _scopeId));
												_push(`</td>`);
											} else _push(`<!---->`);
											_push(`</tr>`);
										});
										_push(`<!--]-->`);
									} else _push(`<tr${_scopeId}><td${ssrRenderAttr("colspan", unref(selectedColumns).length || 1)} class="text-center"${_scopeId}>No members found</td></tr>`);
									_push(`</tbody>`);
								} else return [createVNode("thead", null, [createVNode("tr", null, [
									unref(selectedColumns).includes("index") ? (openBlock(), createBlock("th", {
										key: 0,
										class: "text-left"
									}, "#")) : createCommentVNode("", true),
									unref(selectedColumns).includes("photo") ? (openBlock(), createBlock("th", {
										key: 1,
										class: "text-left"
									}, "Photo")) : createCommentVNode("", true),
									unref(selectedColumns).includes("name") ? (openBlock(), createBlock("th", {
										key: 2,
										class: "text-left"
									}, "Name")) : createCommentVNode("", true),
									unref(selectedColumns).includes("member_type") ? (openBlock(), createBlock("th", {
										key: 3,
										class: "text-left"
									}, "Member Type")) : createCommentVNode("", true),
									unref(selectedColumns).includes("lm_no") ? (openBlock(), createBlock("th", {
										key: 4,
										class: "text-left"
									}, "LM no.")) : createCommentVNode("", true),
									unref(selectedColumns).includes("bmdc_reg_no") ? (openBlock(), createBlock("th", {
										key: 5,
										class: "text-left"
									}, "BMDC No")) : createCommentVNode("", true),
									unref(selectedColumns).includes("phone") ? (openBlock(), createBlock("th", {
										key: 6,
										class: "text-left"
									}, "Phone")) : createCommentVNode("", true),
									unref(selectedColumns).includes("email") ? (openBlock(), createBlock("th", {
										key: 7,
										class: "text-left"
									}, "Email")) : createCommentVNode("", true),
									unref(selectedColumns).includes("education_info") ? (openBlock(), createBlock("th", {
										key: 8,
										class: "text-left"
									}, "Edu Info")) : createCommentVNode("", true),
									unref(selectedColumns).includes("status") ? (openBlock(), createBlock("th", {
										key: 9,
										class: "text-left"
									}, "Status")) : createCommentVNode("", true)
								])]), createVNode("tbody", null, [unref(loading) ? (openBlock(), createBlock("tr", { key: 0 }, [createVNode("td", {
									colspan: unref(selectedColumns).length || 1,
									class: "text-center"
								}, "Loading...", 8, ["colspan"])])) : unref(members).length > 0 && unref(filteredRows).length > 0 ? (openBlock(true), createBlock(Fragment, { key: 1 }, renderList(unref(filteredRows), (member, index) => {
									return openBlock(), createBlock("tr", { key: member.id }, [
										unref(selectedColumns).includes("index") ? (openBlock(), createBlock("td", { key: 0 }, toDisplayString(index + 1), 1)) : createCommentVNode("", true),
										unref(selectedColumns).includes("photo") ? (openBlock(), createBlock("td", { key: 1 }, [createVNode("div", { class: "h-16 w-14 shrink-0" }, [member.user?.photo ? (openBlock(), createBlock("img", {
											key: 0,
											src: member.user?.photo,
											alt: "Member Photo",
											class: "size-full rounded border border-ink-200 object-cover"
										}, null, 8, ["src"])) : (openBlock(), createBlock("div", {
											key: 1,
											class: "flex size-full items-center justify-center rounded border border-ink-200 bg-ink-100 text-center text-xs text-ink-400"
										}, " No Photo "))])])) : createCommentVNode("", true),
										unref(selectedColumns).includes("name") ? (openBlock(), createBlock("td", { key: 2 }, [
											createVNode(NuxtLink, {
												to: `/print/member-list/${member.id}`,
												class: "font-semibold text-brand-700 hover:underline print:text-black print:no-underline"
											}, {
												default: withCtx(() => [createTextVNode(toDisplayString(member.user?.name || "N/A"), 1)]),
												_: 2
											}, 1032, ["to"]),
											createVNode("p", { class: "text-xs font-bold" }, toDisplayString(member.user?.designation || "N/A"), 1),
											createVNode("p", { class: "text-xs" }, toDisplayString(member.user?.institute?.name || "N/A"), 1)
										])) : createCommentVNode("", true),
										unref(selectedColumns).includes("member_type") ? (openBlock(), createBlock("td", { key: 3 }, toDisplayString(member.member_type), 1)) : createCommentVNode("", true),
										unref(selectedColumns).includes("lm_no") ? (openBlock(), createBlock("td", { key: 4 }, toDisplayString(member.lm_no || "N/A"), 1)) : createCommentVNode("", true),
										unref(selectedColumns).includes("bmdc_reg_no") ? (openBlock(), createBlock("td", { key: 5 }, toDisplayString(member.bmdc_reg_no || "N/A"), 1)) : createCommentVNode("", true),
										unref(selectedColumns).includes("phone") ? (openBlock(), createBlock("td", {
											key: 6,
											class: "whitespace-nowrap"
										}, toDisplayString(member.user?.phone || "N/A"), 1)) : createCommentVNode("", true),
										unref(selectedColumns).includes("email") ? (openBlock(), createBlock("td", { key: 7 }, toDisplayString(member.user?.email || "N/A"), 1)) : createCommentVNode("", true),
										unref(selectedColumns).includes("education_info") ? (openBlock(), createBlock("td", {
											key: 8,
											class: "align-top"
										}, [eduArr(member.education_info).length ? (openBlock(true), createBlock(Fragment, { key: 0 }, renderList(eduArr(member.education_info), (e, i) => {
											return openBlock(), createBlock("div", {
												key: i,
												class: "leading-tight"
											}, [
												createVNode("p", null, [e.degree ? (openBlock(), createBlock("b", { key: 0 }, toDisplayString(e.degree), 1)) : createCommentVNode("", true), e.year ? (openBlock(), createBlock("b", { key: 1 }, " — " + toDisplayString(e.year), 1)) : createCommentVNode("", true)]),
												e.institute ? (openBlock(), createBlock("p", {
													key: 0,
													class: "text-xs"
												}, toDisplayString(e.institute), 1)) : createCommentVNode("", true),
												i < eduArr(member.education_info).length - 1 ? (openBlock(), createBlock("hr", {
													key: 1,
													class: "my-0.5 border-ink-200 print:border-black"
												})) : createCommentVNode("", true)
											]);
										}), 128)) : createCommentVNode("", true), eduArr(member.education_info).length === 0 ? (openBlock(), createBlock("span", { key: 1 }, "N/A")) : createCommentVNode("", true)])) : createCommentVNode("", true),
										unref(selectedColumns).includes("status") ? (openBlock(), createBlock("td", { key: 9 }, [createVNode(Status_default, { value: member.status }, null, 8, ["value"])])) : createCommentVNode("", true)
									]);
								}), 128)) : (openBlock(), createBlock("tr", { key: 2 }, [createVNode("td", {
									colspan: unref(selectedColumns).length || 1,
									class: "text-center"
								}, "No members found", 8, ["colspan"])]))])];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [
						createVNode(LetterHead_default),
						createVNode("div", { class: "flex justify-center" }, [createVNode("h2", { class: "text-xl font-extrabold text-ink-900 print:font-bold" }, "BSPMR Member List")]),
						createVNode("div", { class: "grid gap-4 rounded-2xl border border-ink-100 bg-ink-50 p-4 sm:grid-cols-2 lg:max-w-xl print:hidden" }, [createVNode("div", null, [createVNode("label", {
							class: "ui-label",
							for: "m-type"
						}, "Member Type"), withDirectives(createVNode("select", {
							id: "m-type",
							"onUpdate:modelValue": ($event) => isRef(memberTypeFilter) ? memberTypeFilter.value = $event : null,
							class: "ui-input bg-white",
							title: "Filter by member type"
						}, [
							createVNode("option", { value: "all" }, "All"),
							createVNode("option", { value: "General Member" }, "General Member"),
							createVNode("option", { value: "Life Member" }, "Life Member")
						], 8, ["onUpdate:modelValue"]), [[vModelSelect, unref(memberTypeFilter)]])]), createVNode("div", null, [createVNode("label", {
							class: "ui-label",
							for: "m-status"
						}, "Status"), withDirectives(createVNode("select", {
							id: "m-status",
							"onUpdate:modelValue": ($event) => isRef(statusFilter) ? statusFilter.value = $event : null,
							class: "ui-input bg-white",
							title: "Filter by status"
						}, [
							createVNode("option", { value: "all" }, "All"),
							createVNode("option", { value: "Active" }, "Active"),
							createVNode("option", { value: "Inactive" }, "Inactive"),
							createVNode("option", { value: "Pending" }, "Pending")
						], 8, ["onUpdate:modelValue"]), [[vModelSelect, unref(statusFilter)]])])]),
						createVNode("div", { class: "flex flex-wrap items-center gap-2 print:hidden" }, [createVNode("span", { class: "mr-1 text-xs font-bold uppercase tracking-wide text-ink-600" }, "Select Columns"), (openBlock(), createBlock(Fragment, null, renderList(availableColumns, (col) => {
							return createVNode("label", {
								key: col.key,
								class: "inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-3 py-1 text-xs font-semibold text-ink-900 transition-colors hover:border-ink-900"
							}, [withDirectives(createVNode("input", {
								type: "checkbox",
								"onUpdate:modelValue": ($event) => isRef(selectedColumns) ? selectedColumns.value = $event : null,
								value: col.key,
								class: "accent-brand-600"
							}, null, 8, ["onUpdate:modelValue", "value"]), [[vModelCheckbox, unref(selectedColumns)]]), createTextVNode(" " + toDisplayString(col.label), 1)]);
						}), 64))]),
						createVNode(Table_default, null, {
							default: withCtx(() => [createVNode("thead", null, [createVNode("tr", null, [
								unref(selectedColumns).includes("index") ? (openBlock(), createBlock("th", {
									key: 0,
									class: "text-left"
								}, "#")) : createCommentVNode("", true),
								unref(selectedColumns).includes("photo") ? (openBlock(), createBlock("th", {
									key: 1,
									class: "text-left"
								}, "Photo")) : createCommentVNode("", true),
								unref(selectedColumns).includes("name") ? (openBlock(), createBlock("th", {
									key: 2,
									class: "text-left"
								}, "Name")) : createCommentVNode("", true),
								unref(selectedColumns).includes("member_type") ? (openBlock(), createBlock("th", {
									key: 3,
									class: "text-left"
								}, "Member Type")) : createCommentVNode("", true),
								unref(selectedColumns).includes("lm_no") ? (openBlock(), createBlock("th", {
									key: 4,
									class: "text-left"
								}, "LM no.")) : createCommentVNode("", true),
								unref(selectedColumns).includes("bmdc_reg_no") ? (openBlock(), createBlock("th", {
									key: 5,
									class: "text-left"
								}, "BMDC No")) : createCommentVNode("", true),
								unref(selectedColumns).includes("phone") ? (openBlock(), createBlock("th", {
									key: 6,
									class: "text-left"
								}, "Phone")) : createCommentVNode("", true),
								unref(selectedColumns).includes("email") ? (openBlock(), createBlock("th", {
									key: 7,
									class: "text-left"
								}, "Email")) : createCommentVNode("", true),
								unref(selectedColumns).includes("education_info") ? (openBlock(), createBlock("th", {
									key: 8,
									class: "text-left"
								}, "Edu Info")) : createCommentVNode("", true),
								unref(selectedColumns).includes("status") ? (openBlock(), createBlock("th", {
									key: 9,
									class: "text-left"
								}, "Status")) : createCommentVNode("", true)
							])]), createVNode("tbody", null, [unref(loading) ? (openBlock(), createBlock("tr", { key: 0 }, [createVNode("td", {
								colspan: unref(selectedColumns).length || 1,
								class: "text-center"
							}, "Loading...", 8, ["colspan"])])) : unref(members).length > 0 && unref(filteredRows).length > 0 ? (openBlock(true), createBlock(Fragment, { key: 1 }, renderList(unref(filteredRows), (member, index) => {
								return openBlock(), createBlock("tr", { key: member.id }, [
									unref(selectedColumns).includes("index") ? (openBlock(), createBlock("td", { key: 0 }, toDisplayString(index + 1), 1)) : createCommentVNode("", true),
									unref(selectedColumns).includes("photo") ? (openBlock(), createBlock("td", { key: 1 }, [createVNode("div", { class: "h-16 w-14 shrink-0" }, [member.user?.photo ? (openBlock(), createBlock("img", {
										key: 0,
										src: member.user?.photo,
										alt: "Member Photo",
										class: "size-full rounded border border-ink-200 object-cover"
									}, null, 8, ["src"])) : (openBlock(), createBlock("div", {
										key: 1,
										class: "flex size-full items-center justify-center rounded border border-ink-200 bg-ink-100 text-center text-xs text-ink-400"
									}, " No Photo "))])])) : createCommentVNode("", true),
									unref(selectedColumns).includes("name") ? (openBlock(), createBlock("td", { key: 2 }, [
										createVNode(NuxtLink, {
											to: `/print/member-list/${member.id}`,
											class: "font-semibold text-brand-700 hover:underline print:text-black print:no-underline"
										}, {
											default: withCtx(() => [createTextVNode(toDisplayString(member.user?.name || "N/A"), 1)]),
											_: 2
										}, 1032, ["to"]),
										createVNode("p", { class: "text-xs font-bold" }, toDisplayString(member.user?.designation || "N/A"), 1),
										createVNode("p", { class: "text-xs" }, toDisplayString(member.user?.institute?.name || "N/A"), 1)
									])) : createCommentVNode("", true),
									unref(selectedColumns).includes("member_type") ? (openBlock(), createBlock("td", { key: 3 }, toDisplayString(member.member_type), 1)) : createCommentVNode("", true),
									unref(selectedColumns).includes("lm_no") ? (openBlock(), createBlock("td", { key: 4 }, toDisplayString(member.lm_no || "N/A"), 1)) : createCommentVNode("", true),
									unref(selectedColumns).includes("bmdc_reg_no") ? (openBlock(), createBlock("td", { key: 5 }, toDisplayString(member.bmdc_reg_no || "N/A"), 1)) : createCommentVNode("", true),
									unref(selectedColumns).includes("phone") ? (openBlock(), createBlock("td", {
										key: 6,
										class: "whitespace-nowrap"
									}, toDisplayString(member.user?.phone || "N/A"), 1)) : createCommentVNode("", true),
									unref(selectedColumns).includes("email") ? (openBlock(), createBlock("td", { key: 7 }, toDisplayString(member.user?.email || "N/A"), 1)) : createCommentVNode("", true),
									unref(selectedColumns).includes("education_info") ? (openBlock(), createBlock("td", {
										key: 8,
										class: "align-top"
									}, [eduArr(member.education_info).length ? (openBlock(true), createBlock(Fragment, { key: 0 }, renderList(eduArr(member.education_info), (e, i) => {
										return openBlock(), createBlock("div", {
											key: i,
											class: "leading-tight"
										}, [
											createVNode("p", null, [e.degree ? (openBlock(), createBlock("b", { key: 0 }, toDisplayString(e.degree), 1)) : createCommentVNode("", true), e.year ? (openBlock(), createBlock("b", { key: 1 }, " — " + toDisplayString(e.year), 1)) : createCommentVNode("", true)]),
											e.institute ? (openBlock(), createBlock("p", {
												key: 0,
												class: "text-xs"
											}, toDisplayString(e.institute), 1)) : createCommentVNode("", true),
											i < eduArr(member.education_info).length - 1 ? (openBlock(), createBlock("hr", {
												key: 1,
												class: "my-0.5 border-ink-200 print:border-black"
											})) : createCommentVNode("", true)
										]);
									}), 128)) : createCommentVNode("", true), eduArr(member.education_info).length === 0 ? (openBlock(), createBlock("span", { key: 1 }, "N/A")) : createCommentVNode("", true)])) : createCommentVNode("", true),
									unref(selectedColumns).includes("status") ? (openBlock(), createBlock("td", { key: 9 }, [createVNode(Status_default, { value: member.status }, null, 8, ["value"])])) : createCommentVNode("", true)
								]);
							}), 128)) : (openBlock(), createBlock("tr", { key: 2 }, [createVNode("td", {
								colspan: unref(selectedColumns).length || 1,
								class: "text-center"
							}, "No members found", 8, ["colspan"])]))])]),
							_: 1
						})
					];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
		};
	}
});
// app/pages/print/member-list/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/print/member-list/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var member_list_default = index_vue_vue_type_script_setup_true_lang_default;

export { member_list_default as default };
//# sourceMappingURL=member-list-DwOTKlet.mjs.map
