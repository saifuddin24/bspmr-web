import { d as useAsyncData } from '../virtual/entry.mjs';
import { s as ssrRenderList, r as renderList } from './render-list-T7RaFHiu.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { _ as _sfc_main } from './PrintButton-C1wnJgfq.mjs';
import { L as LetterHead_default, S as Sheet_default } from './LetterHead-Bo4YFPOF.mjs';
import { T as Table_default } from './Table-BlySVJ2H.mjs';
import { u as usePaymentStore } from './payment-D0nj7Nd-.mjs';
import { v as defineComponent, D as ref, w as withAsyncContext, I as watch, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, $ as includeBooleanAttr, _ as ssrInterpolate, j as createVNode, a2 as createTextVNode, a3 as toDisplayString, a0 as ssrLooseContain, a1 as ssrLooseEqual, Z as ssrRenderAttr, ag as ssrRenderDynamicModel, u as unref, aa as openBlock, ab as createBlock, N as createCommentVNode, Y as Fragment, ac as withDirectives, ad as vModelSelect, ae as vModelText, ai as vModelCheckbox, E as computed, X as useSSRContext } from '../_/vue.mjs';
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
import './nuxt-link-ssr-render-D8MenVSh.mjs';
import './_virtual_public-C90oZgW0.mjs';

// app/pages/print/payments/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const formatDate = (date) => date.toISOString().split("T")[0];
		const today = /* @__PURE__ */ new Date();
		const last30Days = /* @__PURE__ */ new Date();
		last30Days.setDate(today.getDate() - 30);
		const startDate = ref(formatDate(last30Days));
		const endDate = ref(formatDate(today));
		const paymentStore = usePaymentStore();
		const paymentFilter = ref("all");
		const paymentTypeFilter = ref("all");
		const memberTypeFilter = ref("all");
		const eventFilter = ref("all");
		const { data, pending } = ([__temp, __restore] = withAsyncContext(async () => useAsyncData("payments", async () => {
			return await paymentStore.fetchPayments({
				start_date: startDate.value,
				end_date: endDate.value
			}) ?? [];
		}, { watch: [startDate, endDate] })), __temp = await __temp, __restore(), __temp);
		if (Array.isArray(data.value)) paymentStore.payments = data.value;
		const rows = computed(() => Array.isArray(paymentStore.payments) ? paymentStore.payments : []);
		const eventOptions = computed(() => {
			const map = /* @__PURE__ */ new Map();
			for (const r of rows.value) if (r.type === "EventRegistration" && r.event?.id && r.event?.name) map.set(Number(r.event.id), r.event.name);
			return Array.from(map, ([id, name]) => ({
				id,
				name
			})).sort((a, b) => a.name.localeCompare(b.name));
		});
		watch(paymentTypeFilter, (val) => {
			if (val === "Member") eventFilter.value = "all";
		});
		const filteredRows = computed(() => {
			return rows.value.filter((r) => {
				const methodOk = paymentFilter.value === "all" ? true : String(r.method ?? "") === paymentFilter.value;
				const typeOk = paymentTypeFilter.value === "all" ? true : String(r.type ?? "") === paymentTypeFilter.value;
				const memberTypeOk = memberTypeFilter.value === "all" ? true : r.type === "Member" && String(r.member_type ?? "") === memberTypeFilter.value;
				const eventOk = eventFilter.value === "all" ? true : r.type === "EventRegistration" && Number(r.event?.id ?? 0) === Number(eventFilter.value);
				return methodOk && typeOk && memberTypeOk && eventOk;
			});
		});
		watch([startDate, endDate], async ([s, e]) => {
			if (s && e) await paymentStore.fetchPayments({
				start_date: s,
				end_date: e
			});
			else await paymentStore.fetchPayments();
		});
		const columnDefs = [
			{
				key: "serial",
				label: "#"
			},
			{
				key: "invoice_no",
				label: "Invoice No"
			},
			{
				key: "name",
				label: "Name"
			},
			{
				key: "type",
				label: "Payment Type"
			},
			{
				key: "amount",
				label: "Amount"
			},
			{
				key: "method",
				label: "Method"
			},
			{
				key: "reference",
				label: "Reference/Trx"
			},
			{
				key: "paid_at",
				label: "Paid At"
			}
		];
		const columnState = ref({
			serial: true,
			invoice_no: true,
			name: true,
			type: true,
			amount: true,
			method: true,
			reference: true,
			paid_at: true
		});
		const visibleColCount = computed(() => Object.values(columnState.value).filter(Boolean).length);
		const invoiceNo = (p) => `INV-${String(p.id).padStart(6, "0")}`;
		const downloadingExcel = ref(false);
		const downloadExcel = async () => {
			if (downloadingExcel.value) return;
			downloadingExcel.value = true;
			try {
				const params = {};
				if (startDate.value) params.start_date = startDate.value;
				if (endDate.value) params.end_date = endDate.value;
				if (paymentTypeFilter.value !== "all") params.type = paymentTypeFilter.value;
				if (memberTypeFilter.value !== "all") params.member_type = memberTypeFilter.value;
				if (eventFilter.value !== "all") params.event_id = eventFilter.value;
				if (paymentFilter.value !== "all") params.method = paymentFilter.value;
				const selectedColumns = Object.entries(columnState.value).filter(([, v]) => v).map(([k]) => k);
				if (selectedColumns.length) params.columns = selectedColumns.join(",");
				await paymentStore.exportPaymentsExcel(params);
			} finally {
				downloadingExcel.value = false;
			}
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-7xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Payment List",
				subtitle: "Filter by date, type, event and method, then print or export to Excel.",
				crumbs: [
					{
						label: "Admin",
						to: "/admin"
					},
					{
						label: "Report & Printing",
						to: "/print"
					},
					{ label: "Payments" }
				]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(BackButton_default, null, null, _parent, _scopeId));
						_push(ssrRenderComponent(_sfc_main, null, null, _parent, _scopeId));
						_push(`<button type="button" class="ui-btn-outline"${includeBooleanAttr(downloadingExcel.value) ? " disabled" : ""} title="Download Excel"${_scopeId}><i class="far fa-file-excel"${_scopeId}></i> ${ssrInterpolate(downloadingExcel.value ? "Downloading..." : "Excel")}</button>`);
					} else return [
						createVNode(BackButton_default),
						createVNode(_sfc_main),
						createVNode("button", {
							type: "button",
							class: "ui-btn-outline",
							disabled: downloadingExcel.value,
							title: "Download Excel",
							onClick: downloadExcel
						}, [createVNode("i", { class: "far fa-file-excel" }), createTextVNode(" " + toDisplayString(downloadingExcel.value ? "Downloading..." : "Excel"), 1)], 8, ["disabled"])
					];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(Sheet_default, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(LetterHead_default, null, null, _parent, _scopeId));
						_push(`<div class="flex justify-center"${_scopeId}><h2 class="text-xl font-extrabold text-ink-900 print:font-bold"${_scopeId}>BSPMR Payment List</h2></div><div class="grid gap-4 rounded-2xl border border-ink-100 bg-ink-50 p-4 sm:grid-cols-2 lg:grid-cols-3 print:hidden"${_scopeId}><div${_scopeId}><label class="ui-label" for="p-type"${_scopeId}>Type</label><select id="p-type" class="ui-input bg-white" title="Filter by payment type"${_scopeId}><option value="all"${includeBooleanAttr(Array.isArray(paymentTypeFilter.value) ? ssrLooseContain(paymentTypeFilter.value, "all") : ssrLooseEqual(paymentTypeFilter.value, "all")) ? " selected" : ""}${_scopeId}>All</option><option value="EventRegistration"${includeBooleanAttr(Array.isArray(paymentTypeFilter.value) ? ssrLooseContain(paymentTypeFilter.value, "EventRegistration") : ssrLooseEqual(paymentTypeFilter.value, "EventRegistration")) ? " selected" : ""}${_scopeId}>EventRegistration</option><option value="Member"${includeBooleanAttr(Array.isArray(paymentTypeFilter.value) ? ssrLooseContain(paymentTypeFilter.value, "Member") : ssrLooseEqual(paymentTypeFilter.value, "Member")) ? " selected" : ""}${_scopeId}>Member</option></select></div><div${_scopeId}><label class="ui-label" for="p-event"${_scopeId}>Event</label><select id="p-event"${includeBooleanAttr(paymentTypeFilter.value === "Member") ? " disabled" : ""} class="ui-input bg-white" title="Filter by event"${_scopeId}><option value="all"${includeBooleanAttr(Array.isArray(eventFilter.value) ? ssrLooseContain(eventFilter.value, "all") : ssrLooseEqual(eventFilter.value, "all")) ? " selected" : ""}${_scopeId}>All</option><!--[-->`);
						ssrRenderList(eventOptions.value, (ev) => {
							_push(`<option${ssrRenderAttr("value", String(ev.id))}${includeBooleanAttr(Array.isArray(eventFilter.value) ? ssrLooseContain(eventFilter.value, String(ev.id)) : ssrLooseEqual(eventFilter.value, String(ev.id))) ? " selected" : ""}${_scopeId}>${ssrInterpolate(ev.name)}</option>`);
						});
						_push(`<!--]--></select></div><div${_scopeId}><label class="ui-label" for="p-mtype"${_scopeId}>Member Type</label><select id="p-mtype" class="ui-input bg-white" title="Filter by member type"${_scopeId}><option value="all"${includeBooleanAttr(Array.isArray(memberTypeFilter.value) ? ssrLooseContain(memberTypeFilter.value, "all") : ssrLooseEqual(memberTypeFilter.value, "all")) ? " selected" : ""}${_scopeId}>All</option><option value="General Member"${includeBooleanAttr(Array.isArray(memberTypeFilter.value) ? ssrLooseContain(memberTypeFilter.value, "General Member") : ssrLooseEqual(memberTypeFilter.value, "General Member")) ? " selected" : ""}${_scopeId}>General Member</option><option value="Life Member"${includeBooleanAttr(Array.isArray(memberTypeFilter.value) ? ssrLooseContain(memberTypeFilter.value, "Life Member") : ssrLooseEqual(memberTypeFilter.value, "Life Member")) ? " selected" : ""}${_scopeId}>Life Member</option></select></div><div${_scopeId}><label class="ui-label" for="p-method"${_scopeId}>Payment Method</label><select id="p-method" class="ui-input bg-white" title="Filter by payment method"${_scopeId}><option value="all"${includeBooleanAttr(Array.isArray(paymentFilter.value) ? ssrLooseContain(paymentFilter.value, "all") : ssrLooseEqual(paymentFilter.value, "all")) ? " selected" : ""}${_scopeId}>All</option><option value="bKash Transfer"${includeBooleanAttr(Array.isArray(paymentFilter.value) ? ssrLooseContain(paymentFilter.value, "bKash Transfer") : ssrLooseEqual(paymentFilter.value, "bKash Transfer")) ? " selected" : ""}${_scopeId}>bKash Transfer</option><option value="Bank Transfer"${includeBooleanAttr(Array.isArray(paymentFilter.value) ? ssrLooseContain(paymentFilter.value, "Bank Transfer") : ssrLooseEqual(paymentFilter.value, "Bank Transfer")) ? " selected" : ""}${_scopeId}>Bank Transfer</option><option value="Cash payment"${includeBooleanAttr(Array.isArray(paymentFilter.value) ? ssrLooseContain(paymentFilter.value, "Cash payment") : ssrLooseEqual(paymentFilter.value, "Cash payment")) ? " selected" : ""}${_scopeId}>Cash payment</option></select></div><div${_scopeId}><label class="ui-label" for="p-start"${_scopeId}>Start Date</label><input id="p-start" type="date"${ssrRenderAttr("value", startDate.value)} class="ui-input bg-white"${_scopeId}></div><div${_scopeId}><label class="ui-label" for="p-end"${_scopeId}>End Date</label><input id="p-end" type="date"${ssrRenderAttr("value", endDate.value)} class="ui-input bg-white"${_scopeId}></div></div><details class="rounded-2xl border border-ink-100 bg-white p-4 print:hidden"${_scopeId}><summary class="select-none text-sm font-bold text-ink-900"${_scopeId}>Columns</summary><div class="mt-3 flex flex-wrap gap-2"${_scopeId}><!--[-->`);
						ssrRenderList(columnDefs, (col) => {
							_push(`<label class="inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-3 py-1 text-xs font-semibold text-ink-900 transition-colors hover:border-ink-900"${_scopeId}><input type="checkbox"${ssrRenderDynamicModel("checkbox", columnState.value[col.key], void 0)} class="accent-brand-600"${_scopeId}> ${ssrInterpolate(col.label)}</label>`);
						});
						_push(`<!--]--></div></details>`);
						_push(ssrRenderComponent(Table_default, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) {
									_push(`<thead${_scopeId}><tr${_scopeId}>`);
									if (columnState.value.serial) _push(`<th class="text-left"${_scopeId}>#</th>`);
									else _push(`<!---->`);
									if (columnState.value.invoice_no) _push(`<th class="text-left"${_scopeId}>Invoice No</th>`);
									else _push(`<!---->`);
									if (columnState.value.name) _push(`<th class="text-left"${_scopeId}>Name</th>`);
									else _push(`<!---->`);
									if (columnState.value.type) _push(`<th class="text-left"${_scopeId}>Payment Type</th>`);
									else _push(`<!---->`);
									if (columnState.value.amount) _push(`<th class="text-center"${_scopeId}>Amount</th>`);
									else _push(`<!---->`);
									if (columnState.value.method) _push(`<th class="text-left"${_scopeId}>Method</th>`);
									else _push(`<!---->`);
									if (columnState.value.reference) _push(`<th class="text-left"${_scopeId}>Reference/Trx</th>`);
									else _push(`<!---->`);
									if (columnState.value.paid_at) _push(`<th class="text-left"${_scopeId}>Paid At</th>`);
									else _push(`<!---->`);
									_push(`</tr></thead><tbody${_scopeId}>`);
									if (unref(pending)) _push(`<tr${_scopeId}><td${ssrRenderAttr("colspan", visibleColCount.value || 1)} class="text-center"${_scopeId}>Loading...</td></tr>`);
									else if (rows.value.length > 0 && filteredRows.value.length > 0) {
										_push(`<!--[-->`);
										ssrRenderList(filteredRows.value, (payment, index) => {
											_push(`<tr${_scopeId}>`);
											if (columnState.value.serial) _push(`<td${_scopeId}>${ssrInterpolate(index + 1)}</td>`);
											else _push(`<!---->`);
											if (columnState.value.invoice_no) _push(`<td class="whitespace-nowrap"${_scopeId}>${ssrInterpolate(invoiceNo(payment))}</td>`);
											else _push(`<!---->`);
											if (columnState.value.name) _push(`<td${_scopeId}>${ssrInterpolate(payment.user?.name || "N/A")}<br${_scopeId}> ${ssrInterpolate(payment.user?.phone || "N/A")}</td>`);
											else _push(`<!---->`);
											if (columnState.value.type) _push(`<td class="w-36"${_scopeId}>${ssrInterpolate(payment.type)}<br${_scopeId}><span class="text-xs font-bold text-amber-700"${_scopeId}>${ssrInterpolate(payment.type === "Member" ? payment.member_type : payment?.event?.name)}</span></td>`);
											else _push(`<!---->`);
											if (columnState.value.amount) _push(`<td class="whitespace-nowrap text-right"${_scopeId}>${ssrInterpolate(`${payment.amount} ${payment.currency}` || "N/A")}</td>`);
											else _push(`<!---->`);
											if (columnState.value.method) _push(`<td class="text-center"${_scopeId}>${ssrInterpolate(payment.method || "N/A")}</td>`);
											else _push(`<!---->`);
											if (columnState.value.reference) _push(`<td class="w-24 break-all text-center"${_scopeId}>${ssrInterpolate(payment.reference || "N/A")}</td>`);
											else _push(`<!---->`);
											if (columnState.value.paid_at) _push(`<td class="whitespace-nowrap text-center"${_scopeId}>${ssrInterpolate(payment.paid_at || "N/A")}</td>`);
											else _push(`<!---->`);
											_push(`</tr>`);
										});
										_push(`<!--]-->`);
									} else _push(`<tr${_scopeId}><td${ssrRenderAttr("colspan", visibleColCount.value || 1)} class="text-center"${_scopeId}>No payments found</td></tr>`);
									_push(`</tbody>`);
								} else return [createVNode("thead", null, [createVNode("tr", null, [
									columnState.value.serial ? (openBlock(), createBlock("th", {
										key: 0,
										class: "text-left"
									}, "#")) : createCommentVNode("", true),
									columnState.value.invoice_no ? (openBlock(), createBlock("th", {
										key: 1,
										class: "text-left"
									}, "Invoice No")) : createCommentVNode("", true),
									columnState.value.name ? (openBlock(), createBlock("th", {
										key: 2,
										class: "text-left"
									}, "Name")) : createCommentVNode("", true),
									columnState.value.type ? (openBlock(), createBlock("th", {
										key: 3,
										class: "text-left"
									}, "Payment Type")) : createCommentVNode("", true),
									columnState.value.amount ? (openBlock(), createBlock("th", {
										key: 4,
										class: "text-center"
									}, "Amount")) : createCommentVNode("", true),
									columnState.value.method ? (openBlock(), createBlock("th", {
										key: 5,
										class: "text-left"
									}, "Method")) : createCommentVNode("", true),
									columnState.value.reference ? (openBlock(), createBlock("th", {
										key: 6,
										class: "text-left"
									}, "Reference/Trx")) : createCommentVNode("", true),
									columnState.value.paid_at ? (openBlock(), createBlock("th", {
										key: 7,
										class: "text-left"
									}, "Paid At")) : createCommentVNode("", true)
								])]), createVNode("tbody", null, [unref(pending) ? (openBlock(), createBlock("tr", { key: 0 }, [createVNode("td", {
									colspan: visibleColCount.value || 1,
									class: "text-center"
								}, "Loading...", 8, ["colspan"])])) : rows.value.length > 0 && filteredRows.value.length > 0 ? (openBlock(true), createBlock(Fragment, { key: 1 }, renderList(filteredRows.value, (payment, index) => {
									return openBlock(), createBlock("tr", { key: payment.id }, [
										columnState.value.serial ? (openBlock(), createBlock("td", { key: 0 }, toDisplayString(index + 1), 1)) : createCommentVNode("", true),
										columnState.value.invoice_no ? (openBlock(), createBlock("td", {
											key: 1,
											class: "whitespace-nowrap"
										}, toDisplayString(invoiceNo(payment)), 1)) : createCommentVNode("", true),
										columnState.value.name ? (openBlock(), createBlock("td", { key: 2 }, [
											createTextVNode(toDisplayString(payment.user?.name || "N/A"), 1),
											createVNode("br"),
											createTextVNode(" " + toDisplayString(payment.user?.phone || "N/A"), 1)
										])) : createCommentVNode("", true),
										columnState.value.type ? (openBlock(), createBlock("td", {
											key: 3,
											class: "w-36"
										}, [
											createTextVNode(toDisplayString(payment.type), 1),
											createVNode("br"),
											createVNode("span", { class: "text-xs font-bold text-amber-700" }, toDisplayString(payment.type === "Member" ? payment.member_type : payment?.event?.name), 1)
										])) : createCommentVNode("", true),
										columnState.value.amount ? (openBlock(), createBlock("td", {
											key: 4,
											class: "whitespace-nowrap text-right"
										}, toDisplayString(`${payment.amount} ${payment.currency}` || "N/A"), 1)) : createCommentVNode("", true),
										columnState.value.method ? (openBlock(), createBlock("td", {
											key: 5,
											class: "text-center"
										}, toDisplayString(payment.method || "N/A"), 1)) : createCommentVNode("", true),
										columnState.value.reference ? (openBlock(), createBlock("td", {
											key: 6,
											class: "w-24 break-all text-center"
										}, toDisplayString(payment.reference || "N/A"), 1)) : createCommentVNode("", true),
										columnState.value.paid_at ? (openBlock(), createBlock("td", {
											key: 7,
											class: "whitespace-nowrap text-center"
										}, toDisplayString(payment.paid_at || "N/A"), 1)) : createCommentVNode("", true)
									]);
								}), 128)) : (openBlock(), createBlock("tr", { key: 2 }, [createVNode("td", {
									colspan: visibleColCount.value || 1,
									class: "text-center"
								}, "No payments found", 8, ["colspan"])]))])];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [
						createVNode(LetterHead_default),
						createVNode("div", { class: "flex justify-center" }, [createVNode("h2", { class: "text-xl font-extrabold text-ink-900 print:font-bold" }, "BSPMR Payment List")]),
						createVNode("div", { class: "grid gap-4 rounded-2xl border border-ink-100 bg-ink-50 p-4 sm:grid-cols-2 lg:grid-cols-3 print:hidden" }, [
							createVNode("div", null, [createVNode("label", {
								class: "ui-label",
								for: "p-type"
							}, "Type"), withDirectives(createVNode("select", {
								id: "p-type",
								"onUpdate:modelValue": ($event) => paymentTypeFilter.value = $event,
								class: "ui-input bg-white",
								title: "Filter by payment type"
							}, [
								createVNode("option", { value: "all" }, "All"),
								createVNode("option", { value: "EventRegistration" }, "EventRegistration"),
								createVNode("option", { value: "Member" }, "Member")
							], 8, ["onUpdate:modelValue"]), [[vModelSelect, paymentTypeFilter.value]])]),
							createVNode("div", null, [createVNode("label", {
								class: "ui-label",
								for: "p-event"
							}, "Event"), withDirectives(createVNode("select", {
								id: "p-event",
								"onUpdate:modelValue": ($event) => eventFilter.value = $event,
								disabled: paymentTypeFilter.value === "Member",
								class: "ui-input bg-white",
								title: "Filter by event"
							}, [createVNode("option", { value: "all" }, "All"), (openBlock(true), createBlock(Fragment, null, renderList(eventOptions.value, (ev) => {
								return openBlock(), createBlock("option", {
									key: ev.id,
									value: String(ev.id)
								}, toDisplayString(ev.name), 9, ["value"]);
							}), 128))], 8, ["onUpdate:modelValue", "disabled"]), [[vModelSelect, eventFilter.value]])]),
							createVNode("div", null, [createVNode("label", {
								class: "ui-label",
								for: "p-mtype"
							}, "Member Type"), withDirectives(createVNode("select", {
								id: "p-mtype",
								"onUpdate:modelValue": ($event) => memberTypeFilter.value = $event,
								class: "ui-input bg-white",
								title: "Filter by member type"
							}, [
								createVNode("option", { value: "all" }, "All"),
								createVNode("option", { value: "General Member" }, "General Member"),
								createVNode("option", { value: "Life Member" }, "Life Member")
							], 8, ["onUpdate:modelValue"]), [[vModelSelect, memberTypeFilter.value]])]),
							createVNode("div", null, [createVNode("label", {
								class: "ui-label",
								for: "p-method"
							}, "Payment Method"), withDirectives(createVNode("select", {
								id: "p-method",
								"onUpdate:modelValue": ($event) => paymentFilter.value = $event,
								class: "ui-input bg-white",
								title: "Filter by payment method"
							}, [
								createVNode("option", { value: "all" }, "All"),
								createVNode("option", { value: "bKash Transfer" }, "bKash Transfer"),
								createVNode("option", { value: "Bank Transfer" }, "Bank Transfer"),
								createVNode("option", { value: "Cash payment" }, "Cash payment")
							], 8, ["onUpdate:modelValue"]), [[vModelSelect, paymentFilter.value]])]),
							createVNode("div", null, [createVNode("label", {
								class: "ui-label",
								for: "p-start"
							}, "Start Date"), withDirectives(createVNode("input", {
								id: "p-start",
								type: "date",
								"onUpdate:modelValue": ($event) => startDate.value = $event,
								class: "ui-input bg-white"
							}, null, 8, ["onUpdate:modelValue"]), [[vModelText, startDate.value]])]),
							createVNode("div", null, [createVNode("label", {
								class: "ui-label",
								for: "p-end"
							}, "End Date"), withDirectives(createVNode("input", {
								id: "p-end",
								type: "date",
								"onUpdate:modelValue": ($event) => endDate.value = $event,
								class: "ui-input bg-white"
							}, null, 8, ["onUpdate:modelValue"]), [[vModelText, endDate.value]])])
						]),
						createVNode("details", { class: "rounded-2xl border border-ink-100 bg-white p-4 print:hidden" }, [createVNode("summary", { class: "select-none text-sm font-bold text-ink-900" }, "Columns"), createVNode("div", { class: "mt-3 flex flex-wrap gap-2" }, [(openBlock(), createBlock(Fragment, null, renderList(columnDefs, (col) => {
							return createVNode("label", {
								key: col.key,
								class: "inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-3 py-1 text-xs font-semibold text-ink-900 transition-colors hover:border-ink-900"
							}, [withDirectives(createVNode("input", {
								type: "checkbox",
								"onUpdate:modelValue": ($event) => columnState.value[col.key] = $event,
								class: "accent-brand-600"
							}, null, 8, ["onUpdate:modelValue"]), [[vModelCheckbox, columnState.value[col.key]]]), createTextVNode(" " + toDisplayString(col.label), 1)]);
						}), 64))])]),
						createVNode(Table_default, null, {
							default: withCtx(() => [createVNode("thead", null, [createVNode("tr", null, [
								columnState.value.serial ? (openBlock(), createBlock("th", {
									key: 0,
									class: "text-left"
								}, "#")) : createCommentVNode("", true),
								columnState.value.invoice_no ? (openBlock(), createBlock("th", {
									key: 1,
									class: "text-left"
								}, "Invoice No")) : createCommentVNode("", true),
								columnState.value.name ? (openBlock(), createBlock("th", {
									key: 2,
									class: "text-left"
								}, "Name")) : createCommentVNode("", true),
								columnState.value.type ? (openBlock(), createBlock("th", {
									key: 3,
									class: "text-left"
								}, "Payment Type")) : createCommentVNode("", true),
								columnState.value.amount ? (openBlock(), createBlock("th", {
									key: 4,
									class: "text-center"
								}, "Amount")) : createCommentVNode("", true),
								columnState.value.method ? (openBlock(), createBlock("th", {
									key: 5,
									class: "text-left"
								}, "Method")) : createCommentVNode("", true),
								columnState.value.reference ? (openBlock(), createBlock("th", {
									key: 6,
									class: "text-left"
								}, "Reference/Trx")) : createCommentVNode("", true),
								columnState.value.paid_at ? (openBlock(), createBlock("th", {
									key: 7,
									class: "text-left"
								}, "Paid At")) : createCommentVNode("", true)
							])]), createVNode("tbody", null, [unref(pending) ? (openBlock(), createBlock("tr", { key: 0 }, [createVNode("td", {
								colspan: visibleColCount.value || 1,
								class: "text-center"
							}, "Loading...", 8, ["colspan"])])) : rows.value.length > 0 && filteredRows.value.length > 0 ? (openBlock(true), createBlock(Fragment, { key: 1 }, renderList(filteredRows.value, (payment, index) => {
								return openBlock(), createBlock("tr", { key: payment.id }, [
									columnState.value.serial ? (openBlock(), createBlock("td", { key: 0 }, toDisplayString(index + 1), 1)) : createCommentVNode("", true),
									columnState.value.invoice_no ? (openBlock(), createBlock("td", {
										key: 1,
										class: "whitespace-nowrap"
									}, toDisplayString(invoiceNo(payment)), 1)) : createCommentVNode("", true),
									columnState.value.name ? (openBlock(), createBlock("td", { key: 2 }, [
										createTextVNode(toDisplayString(payment.user?.name || "N/A"), 1),
										createVNode("br"),
										createTextVNode(" " + toDisplayString(payment.user?.phone || "N/A"), 1)
									])) : createCommentVNode("", true),
									columnState.value.type ? (openBlock(), createBlock("td", {
										key: 3,
										class: "w-36"
									}, [
										createTextVNode(toDisplayString(payment.type), 1),
										createVNode("br"),
										createVNode("span", { class: "text-xs font-bold text-amber-700" }, toDisplayString(payment.type === "Member" ? payment.member_type : payment?.event?.name), 1)
									])) : createCommentVNode("", true),
									columnState.value.amount ? (openBlock(), createBlock("td", {
										key: 4,
										class: "whitespace-nowrap text-right"
									}, toDisplayString(`${payment.amount} ${payment.currency}` || "N/A"), 1)) : createCommentVNode("", true),
									columnState.value.method ? (openBlock(), createBlock("td", {
										key: 5,
										class: "text-center"
									}, toDisplayString(payment.method || "N/A"), 1)) : createCommentVNode("", true),
									columnState.value.reference ? (openBlock(), createBlock("td", {
										key: 6,
										class: "w-24 break-all text-center"
									}, toDisplayString(payment.reference || "N/A"), 1)) : createCommentVNode("", true),
									columnState.value.paid_at ? (openBlock(), createBlock("td", {
										key: 7,
										class: "whitespace-nowrap text-center"
									}, toDisplayString(payment.paid_at || "N/A"), 1)) : createCommentVNode("", true)
								]);
							}), 128)) : (openBlock(), createBlock("tr", { key: 2 }, [createVNode("td", {
								colspan: visibleColCount.value || 1,
								class: "text-center"
							}, "No payments found", 8, ["colspan"])]))])]),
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
// app/pages/print/payments/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/print/payments/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var payments_default = index_vue_vue_type_script_setup_true_lang_default;

export { payments_default as default };
//# sourceMappingURL=payments-DNDMDgBn.mjs.map
