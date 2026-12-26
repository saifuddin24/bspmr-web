import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { u as useEventRegistrationStore } from './event-registration-C-87FXuO.mjs';
import { u as useEventStore } from './event-BZ3ugBk3.mjs';
import { u as useRegistrationCategoryStore } from './registration-category-C4RTE6ok.mjs';
import { b as useRoute, d as useAsyncData, N as NuxtLink, C as ClientOnly } from '../virtual/entry.mjs';
import { s as ssrRenderList, r as renderList } from './render-list-T7RaFHiu.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { _ as _sfc_main } from './PrintButton-C1wnJgfq.mjs';
import { u as useInstituteStore } from './institute-1eVug-oX.mjs';
import { T as Table_default } from './Table-BlySVJ2H.mjs';
import { S as Status_default } from './Status-Bw8-s435.mjs';
import { v as defineComponent, w as withAsyncContext, I as watch, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, j as createVNode, u as unref, _ as ssrInterpolate, $ as includeBooleanAttr, a0 as ssrLooseContain, a1 as ssrLooseEqual, Z as ssrRenderAttr, ag as ssrRenderDynamicModel, a2 as createTextVNode, a3 as toDisplayString, aa as openBlock, ab as createBlock, N as createCommentVNode, Y as Fragment, E as computed, D as ref, X as useSSRContext } from '../_/vue.mjs';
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

// app/components/admin-print/InstituteFilter.vue?vue&type=script&setup=true&lang.ts
var InstituteFilter_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "InstituteFilter",
	__ssrInlineRender: true,
	props: {
		modelValue: {
			type: Number,
			default: null
		},
		clearable: {
			type: Boolean,
			default: false
		}
	},
	emits: ["update:modelValue"],
	setup(__props, { emit: __emit }) {
		useInstituteStore();
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(ClientOnly, _attrs, {
				fallback: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<div class="min-h-[46px] rounded-xl border border-ink-200 bg-ink-50"${_scopeId}></div>`);
					else return [createVNode("div", { class: "min-h-[46px] rounded-xl border border-ink-200 bg-ink-50" })];
				}),
				_: 1
			}, _parent));
		};
	}
});
// app/components/admin-print/InstituteFilter.vue
var _sfc_setup$1 = InstituteFilter_vue_vue_type_script_setup_true_lang_default.setup;
InstituteFilter_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin-print/InstituteFilter.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var InstituteFilter_default = Object.assign(InstituteFilter_vue_vue_type_script_setup_true_lang_default, { __name: "AdminPrintInstituteFilter" });
// app/pages/print/event-response/[id]/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const registrationStore = useEventRegistrationStore();
		const eventStore = useEventStore();
		const categoryStore = useRegistrationCategoryStore();
		const route = useRoute();
		const eventId = Number(route.params.id);
		const { data: registrations, pending, error } = ([__temp, __restore] = withAsyncContext(async () => useAsyncData("registrations", async () => {
			return await registrationStore.fetchRegistrations(eventId) ?? [];
		})), __temp = await __temp, __restore(), __temp);
		const rows = computed(() => Array.isArray(registrations.value) ? registrations.value : []);
		const { data: eventData, pending: eventPending, error: eventError } = ([__temp, __restore] = withAsyncContext(() => useAsyncData(`event:${eventId}`, () => eventStore.fetchEvent(eventId))), __temp = await __temp, __restore(), __temp);
		const ev = computed(() => eventData.value || eventStore.event || {});
		const { data: categoriesData, pending: catsPending, error: catsError } = ([__temp, __restore] = withAsyncContext(() => useAsyncData(`event:${eventId}:categories`, () => categoryStore.fetchRegistrationCategories(eventId))), __temp = await __temp, __restore(), __temp);
		const categories = computed(() => Array.isArray(categoriesData.value) ? categoriesData.value : categoryStore.categories || []);
		const statusFilter = ref("all");
		const paymentFilter = ref("all");
		const categoryFilter = ref("all");
		const instituteFilter = ref(null);
		const membersOnlyFilter = ref(false);
		const statusCounts = computed(() => {
			const c = {
				pending: 0,
				approved: 0,
				rejected: 0
			};
			for (const r of rows.value) {
				const s = String(r?.status || "").toLowerCase();
				if (s in c) c[s]++;
			}
			return c;
		});
		const categoryCountMap = computed(() => {
			const m = {};
			let unc = 0;
			for (const r of rows.value) {
				const id = r?.registration_category?.id;
				if (id == null) unc++;
				else {
					const k = String(id);
					m[k] = (m[k] || 0) + 1;
				}
			}
			if (unc) m.__uncategorized = unc;
			return m;
		});
		const filteredRows = computed(() => {
			return rows.value.filter((r) => {
				const stat = String(r?.status || "").toLowerCase();
				const catId = r?.registration_category?.id;
				const paymentMethod = r?.payment_info?.method;
				const statusOk = statusFilter.value === "all" ? true : stat === statusFilter.value;
				const catSel = categoryFilter.value;
				const categoryOk = catSel === "all" ? true : catSel === "uncategorized" ? catId == null : String(catId ?? "") === catSel;
				const pmSel = paymentFilter.value;
				const paymentMethodOk = pmSel === "all" ? true : String(paymentMethod ?? "") === pmSel;
				const instituteOk = !instituteFilter.value ? true : r?.institute?.id === instituteFilter.value;
				const membersOnlyOk = !membersOnlyFilter.value || r?.user?.member;
				return statusOk && categoryOk && paymentMethodOk && instituteOk && membersOnlyOk;
			});
		});
		function fmtDate(d) {
			if (!d) return "—";
			try {
				return new Date(d).toLocaleDateString("en-GB", {
					day: "2-digit",
					month: "short",
					year: "numeric"
				});
			} catch {
				return "—";
			}
		}
		function eventDateRange(e) {
			const start = e?.started_date || e?.start_date || e?.start_at;
			const end = e?.ended_date || e?.end_date || e?.end_at;
			if (start && end) return `${fmtDate(start)} – ${fmtDate(end)}`;
			if (start && e?.duration) {
				const s = new Date(start);
				const endCalc = new Date(s);
				endCalc.setDate(s.getDate() + Number(e.duration) - 1);
				const days = Number(e.duration);
				return `${fmtDate(s)} – ${fmtDate(endCalc)} (${days} day${days > 1 ? "s" : ""})`;
			}
			return fmtDate(start);
		}
		const invoiceNo = (p) => `INV-${String(p.id).padStart(6, "0")}`;
		const colDefs = [
			{
				key: "reg_no",
				label: "Reg No"
			},
			{
				key: "phone_email",
				label: "Phone & Email"
			},
			{
				key: "category",
				label: "Category"
			},
			{
				key: "payment",
				label: "Payment Info"
			},
			{
				key: "fee",
				label: "Fee"
			},
			{
				key: "invoice",
				label: "Invoice"
			},
			{
				key: "registered_at",
				label: "Registered At"
			},
			{
				key: "status",
				label: "Status"
			}
		];
		const visibleCols = ref({
			reg_no: true,
			phone_email: true,
			category: true,
			payment: true,
			fee: true,
			invoice: true,
			registered_at: true,
			status: true
		});
		watch(visibleCols, (val) => {}, { deep: true });
		const visibleColspan = computed(() => 2 + Object.values(visibleCols.value).filter(Boolean).length);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-7xl space-y-6 print:m-0 print:max-w-none print:space-y-2 print:p-0" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "Event Registrations",
				subtitle: "Filter, choose columns and print the registration list.",
				crumbs: [
					{
						label: "Admin",
						to: "/admin"
					},
					{
						label: "Report & Printing",
						to: "/print"
					},
					{
						label: "Events",
						to: "/print/event-response"
					},
					{ label: ev.value?.name || "Registrations" }
				]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(BackButton_default, null, null, _parent, _scopeId));
						_push(ssrRenderComponent(_sfc_main, null, null, _parent, _scopeId));
					} else return [createVNode(BackButton_default), createVNode(_sfc_main)];
				}),
				_: 1
			}, _parent));
			_push(`<div class="mb-2 hidden print:block"><h1 class="text-base font-semibold">Event Registrations</h1></div><div class="ui-card p-4 text-sm md:p-6 print:rounded-md print:border-black print:p-2 print:text-xs">`);
			if (unref(eventPending)) _push(`<div class="text-center">Loading event info…</div>`);
			else if (unref(eventError)) _push(`<div class="text-center text-red-600"> Failed to load event info. </div>`);
			else {
				_push(`<!--[--><div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1"><h2 class="text-lg font-extrabold text-ink-900 print:text-base print:font-semibold">${ssrInterpolate(ev.value?.name || "—")}</h2><span class="text-xs text-ink-600 print:text-[10px]"> Report date: ${ssrInterpolate((/* @__PURE__ */ new Date()).toLocaleDateString("en-GB"))}</span></div><div class="mt-2 grid grid-cols-1 gap-x-6 gap-y-1 sm:grid-cols-2 lg:grid-cols-3"><div><span class="font-semibold">Date:</span> ${ssrInterpolate(eventDateRange(ev.value))}</div>`);
				if (ev.value?.location) _push(`<div><span class="font-semibold">Location:</span> ${ssrInterpolate(ev.value.location)}</div>`);
				else _push(`<!---->`);
				if (ev.value?.capacity) _push(`<div><span class="font-semibold">Seat Limit:</span> ${ssrInterpolate(ev.value.capacity)}</div>`);
				else _push(`<!---->`);
				if (ev.value?.published_at) _push(`<div><span class="font-semibold">Published:</span> ${ssrInterpolate(fmtDate(ev.value.published_at))}</div>`);
				else _push(`<!---->`);
				_push(`</div><!--]-->`);
			}
			_push(`</div><div class="ui-card grid gap-4 p-4 sm:grid-cols-2 lg:grid-cols-4 print:hidden"><div><label class="ui-label" for="f-category">Category</label><select id="f-category" class="ui-input"${includeBooleanAttr(unref(catsPending)) ? " disabled" : ""} title="Filter by category"><option value="all"${includeBooleanAttr(Array.isArray(categoryFilter.value) ? ssrLooseContain(categoryFilter.value, "all") : ssrLooseEqual(categoryFilter.value, "all")) ? " selected" : ""}>All (${ssrInterpolate(rows.value.length)})</option><!--[-->`);
			ssrRenderList(categories.value, (cat) => {
				_push(`<option${ssrRenderAttr("value", String(cat.id))}${includeBooleanAttr(Array.isArray(categoryFilter.value) ? ssrLooseContain(categoryFilter.value, String(cat.id)) : ssrLooseEqual(categoryFilter.value, String(cat.id))) ? " selected" : ""}>${ssrInterpolate(cat.name)} (${ssrInterpolate(categoryCountMap.value[String(cat.id)] || 0)}) </option>`);
			});
			_push(`<!--]-->`);
			if (categoryCountMap.value.__uncategorized) _push(`<option value="uncategorized"${includeBooleanAttr(Array.isArray(categoryFilter.value) ? ssrLooseContain(categoryFilter.value, "uncategorized") : ssrLooseEqual(categoryFilter.value, "uncategorized")) ? " selected" : ""}> Uncategorized (${ssrInterpolate(categoryCountMap.value.__uncategorized)}) </option>`);
			else _push(`<!---->`);
			_push(`</select></div><div><label class="ui-label" for="f-status">Status</label><select id="f-status" class="ui-input" title="Filter by status"><option value="all"${includeBooleanAttr(Array.isArray(statusFilter.value) ? ssrLooseContain(statusFilter.value, "all") : ssrLooseEqual(statusFilter.value, "all")) ? " selected" : ""}>All (${ssrInterpolate(rows.value.length)})</option><option value="pending"${includeBooleanAttr(Array.isArray(statusFilter.value) ? ssrLooseContain(statusFilter.value, "pending") : ssrLooseEqual(statusFilter.value, "pending")) ? " selected" : ""}>Pending (${ssrInterpolate(statusCounts.value.pending)})</option><option value="approved"${includeBooleanAttr(Array.isArray(statusFilter.value) ? ssrLooseContain(statusFilter.value, "approved") : ssrLooseEqual(statusFilter.value, "approved")) ? " selected" : ""}> Approved (${ssrInterpolate(statusCounts.value.approved)}) </option><option value="rejected"${includeBooleanAttr(Array.isArray(statusFilter.value) ? ssrLooseContain(statusFilter.value, "rejected") : ssrLooseEqual(statusFilter.value, "rejected")) ? " selected" : ""}> Rejected (${ssrInterpolate(statusCounts.value.rejected)}) </option></select></div><div><label class="ui-label" for="f-payment">Payment By</label><select id="f-payment" class="ui-input" title="Filter by payment method"><option value="all"${includeBooleanAttr(Array.isArray(paymentFilter.value) ? ssrLooseContain(paymentFilter.value, "all") : ssrLooseEqual(paymentFilter.value, "all")) ? " selected" : ""}>All</option><option value="bKash Transfer"${includeBooleanAttr(Array.isArray(paymentFilter.value) ? ssrLooseContain(paymentFilter.value, "bKash Transfer") : ssrLooseEqual(paymentFilter.value, "bKash Transfer")) ? " selected" : ""}>bKash Transfer</option><option value="Bank Transfer"${includeBooleanAttr(Array.isArray(paymentFilter.value) ? ssrLooseContain(paymentFilter.value, "Bank Transfer") : ssrLooseEqual(paymentFilter.value, "Bank Transfer")) ? " selected" : ""}>Bank Transfer</option><option value="Cash payment"${includeBooleanAttr(Array.isArray(paymentFilter.value) ? ssrLooseContain(paymentFilter.value, "Cash payment") : ssrLooseEqual(paymentFilter.value, "Cash payment")) ? " selected" : ""}>Cash payment</option></select></div><div><span class="ui-label">Institutes</span>`);
			_push(ssrRenderComponent(InstituteFilter_default, {
				modelValue: instituteFilter.value,
				"onUpdate:modelValue": ($event) => instituteFilter.value = $event,
				clearable: true
			}, null, _parent));
			_push(`</div><label class="inline-flex w-fit items-center gap-2 text-sm font-semibold text-ink-900"><input type="checkbox"${ssrRenderDynamicModel("checkbox", membersOnlyFilter.value, void 0)} class="size-4 accent-brand-600"><span class="whitespace-nowrap">Members Only</span></label></div><div class="ui-card flex flex-col gap-3 p-4 print:hidden lg:flex-row lg:items-center lg:justify-between"><div class="flex flex-wrap items-center gap-2"><span class="mr-1 text-xs font-bold uppercase tracking-wide text-ink-600">Show/Hide Columns</span><!--[-->`);
			ssrRenderList(colDefs, (col) => {
				_push(`<label class="inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-3 py-1 text-xs font-semibold text-ink-900 transition-colors hover:border-ink-900"><input type="checkbox"${ssrRenderDynamicModel("checkbox", visibleCols.value[col.key], void 0)} class="accent-brand-600"> ${ssrInterpolate(col.label)}</label>`);
			});
			_push(`<!--]--></div><div class="flex gap-2"><button type="button" class="rounded-full border border-ink-200 bg-white px-4 py-1.5 text-xs font-bold text-ink-900 transition-colors hover:border-ink-900">All</button><button type="button" class="rounded-full border border-ink-200 bg-white px-4 py-1.5 text-xs font-bold text-ink-900 transition-colors hover:border-ink-900">None</button><button type="button" class="rounded-full border border-ink-200 bg-white px-4 py-1.5 text-xs font-bold text-ink-900 transition-colors hover:border-ink-900">Reset</button></div></div><div class="ui-card p-3 md:p-4 print:rounded-none print:border-0 print:p-0">`);
			_push(ssrRenderComponent(Table_default, { compact: "" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<thead${_scopeId}><tr class="avoid-break"${_scopeId}><th class="text-left"${_scopeId}>#</th>`);
						if (visibleCols.value.reg_no) _push(`<th class="text-left"${_scopeId}>Reg No</th>`);
						else _push(`<!---->`);
						_push(`<th class="text-left"${_scopeId}>Name</th>`);
						if (visibleCols.value.phone_email) _push(`<th class="text-left"${_scopeId}>Phone &amp; Email</th>`);
						else _push(`<!---->`);
						if (visibleCols.value.category) _push(`<th class="text-left"${_scopeId}>Category</th>`);
						else _push(`<!---->`);
						if (visibleCols.value.payment) _push(`<th class="text-left"${_scopeId}>Payment Info</th>`);
						else _push(`<!---->`);
						if (visibleCols.value.fee) _push(`<th class="text-left"${_scopeId}>Fee</th>`);
						else _push(`<!---->`);
						if (visibleCols.value.invoice) _push(`<th class="text-left"${_scopeId}>Invoice</th>`);
						else _push(`<!---->`);
						if (visibleCols.value.registered_at) _push(`<th class="whitespace-nowrap text-left"${_scopeId}>Registered At</th>`);
						else _push(`<!---->`);
						if (visibleCols.value.status) _push(`<th class="whitespace-nowrap text-left"${_scopeId}>Status</th>`);
						else _push(`<!---->`);
						_push(`</tr></thead><tbody${_scopeId}>`);
						if (unref(pending)) _push(`<tr class="avoid-break"${_scopeId}><td${ssrRenderAttr("colspan", visibleColspan.value)} class="text-center"${_scopeId}>Loading...</td></tr>`);
						else if (unref(error)) _push(`<tr class="avoid-break"${_scopeId}><td${ssrRenderAttr("colspan", visibleColspan.value)} class="text-center text-red-600"${_scopeId}> Failed to load registrations. </td></tr>`);
						else if (filteredRows.value.length === 0) _push(`<tr class="avoid-break"${_scopeId}><td${ssrRenderAttr("colspan", visibleColspan.value)} class="text-center"${_scopeId}> No registrations found </td></tr>`);
						else {
							_push(`<!--[-->`);
							ssrRenderList(filteredRows.value, (reg, index) => {
								_push(`<tr class="avoid-break"${_scopeId}><td${_scopeId}>${ssrInterpolate(index + 1)}</td>`);
								if (visibleCols.value.reg_no) _push(`<td class="whitespace-nowrap"${_scopeId}>${ssrInterpolate(reg.reg_no || "N/A")}</td>`);
								else _push(`<!---->`);
								_push(`<td${_scopeId}><div class="min-w-44"${_scopeId}>`);
								_push(ssrRenderNuxtLink(NuxtLink, {
									to: `/print/event-response/${ev.value.id}/${reg.id}`,
									class: "font-semibold text-brand-700 hover:underline print:text-black print:no-underline"
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`${ssrInterpolate(reg.name)}`);
										else return [createTextVNode(toDisplayString(reg.name), 1)];
									}),
									_: 2
								}, _parent, _scopeId));
								_push(`<p class="text-xs font-bold"${_scopeId}>${ssrInterpolate(reg?.designation || "N/A")}</p><p class="text-xs"${_scopeId}>${ssrInterpolate(reg?.institute?.name || "N/A")}</p><p class="text-xs font-semibold"${_scopeId}>`);
								if (reg?.user?.member) _push(`<span class="text-green-700"${_scopeId}>${ssrInterpolate(reg?.user?.member?.member_type)}</span>`);
								else _push(`<span class="text-ink-500"${_scopeId}>Non-member</span>`);
								_push(`</p></div></td>`);
								if (visibleCols.value.phone_email) _push(`<td class="whitespace-nowrap"${_scopeId}><p${_scopeId}><a${ssrRenderAttr("href", `tel:${reg?.phone}`)} class="text-brand-700 hover:underline print:text-black print:no-underline"${_scopeId}>${ssrInterpolate(reg?.phone)}</a></p><p${_scopeId}><a${ssrRenderAttr("href", `mailto:${reg?.email}`)} class="text-brand-700 hover:underline print:text-black print:no-underline"${_scopeId}>${ssrInterpolate(reg?.email)}</a></p></td>`);
								else _push(`<!---->`);
								if (visibleCols.value.category) _push(`<td${_scopeId}>${ssrInterpolate(reg.registration_category?.name || "N/A")}</td>`);
								else _push(`<!---->`);
								if (visibleCols.value.payment) {
									_push(`<td class="whitespace-nowrap text-xs"${_scopeId}>`);
									if (reg?.payment_info) _push(`<div${_scopeId}><p${_scopeId}>Method: ${ssrInterpolate(reg?.payment_info?.method)}</p><p${_scopeId}> Date: ${ssrInterpolate(new Date(reg?.payment_info?.paid_at).toLocaleDateString("en-GB"))}</p><p${_scopeId}>${ssrInterpolate(reg?.payment_info?.reference)}</p></div>`);
									else _push(`<div${_scopeId}>Not Found</div>`);
									_push(`</td>`);
								} else _push(`<!---->`);
								if (visibleCols.value.fee) _push(`<td class="whitespace-nowrap"${_scopeId}>${ssrInterpolate(reg.registration_fee)} ${ssrInterpolate(reg.registration_currency)}</td>`);
								else _push(`<!---->`);
								if (visibleCols.value.invoice) _push(`<td class="whitespace-nowrap"${_scopeId}>${ssrInterpolate(reg?.payment?.id ? invoiceNo(reg?.payment) : "N/A")}</td>`);
								else _push(`<!---->`);
								if (visibleCols.value.registered_at) _push(`<td class="whitespace-nowrap"${_scopeId}>${ssrInterpolate(new Date(reg.created_at).toLocaleDateString("en-GB"))}</td>`);
								else _push(`<!---->`);
								if (visibleCols.value.status) {
									_push(`<td class="whitespace-nowrap"${_scopeId}>`);
									_push(ssrRenderComponent(Status_default, { value: reg.status }, null, _parent, _scopeId));
									_push(`</td>`);
								} else _push(`<!---->`);
								_push(`</tr>`);
							});
							_push(`<!--]-->`);
						}
						_push(`</tbody>`);
					} else return [createVNode("thead", null, [createVNode("tr", { class: "avoid-break" }, [
						createVNode("th", { class: "text-left" }, "#"),
						visibleCols.value.reg_no ? (openBlock(), createBlock("th", {
							key: 0,
							class: "text-left"
						}, "Reg No")) : createCommentVNode("", true),
						createVNode("th", { class: "text-left" }, "Name"),
						visibleCols.value.phone_email ? (openBlock(), createBlock("th", {
							key: 1,
							class: "text-left"
						}, "Phone & Email")) : createCommentVNode("", true),
						visibleCols.value.category ? (openBlock(), createBlock("th", {
							key: 2,
							class: "text-left"
						}, "Category")) : createCommentVNode("", true),
						visibleCols.value.payment ? (openBlock(), createBlock("th", {
							key: 3,
							class: "text-left"
						}, "Payment Info")) : createCommentVNode("", true),
						visibleCols.value.fee ? (openBlock(), createBlock("th", {
							key: 4,
							class: "text-left"
						}, "Fee")) : createCommentVNode("", true),
						visibleCols.value.invoice ? (openBlock(), createBlock("th", {
							key: 5,
							class: "text-left"
						}, "Invoice")) : createCommentVNode("", true),
						visibleCols.value.registered_at ? (openBlock(), createBlock("th", {
							key: 6,
							class: "whitespace-nowrap text-left"
						}, "Registered At")) : createCommentVNode("", true),
						visibleCols.value.status ? (openBlock(), createBlock("th", {
							key: 7,
							class: "whitespace-nowrap text-left"
						}, "Status")) : createCommentVNode("", true)
					])]), createVNode("tbody", null, [unref(pending) ? (openBlock(), createBlock("tr", {
						key: 0,
						class: "avoid-break"
					}, [createVNode("td", {
						colspan: visibleColspan.value,
						class: "text-center"
					}, "Loading...", 8, ["colspan"])])) : unref(error) ? (openBlock(), createBlock("tr", {
						key: 1,
						class: "avoid-break"
					}, [createVNode("td", {
						colspan: visibleColspan.value,
						class: "text-center text-red-600"
					}, " Failed to load registrations. ", 8, ["colspan"])])) : filteredRows.value.length === 0 ? (openBlock(), createBlock("tr", {
						key: 2,
						class: "avoid-break"
					}, [createVNode("td", {
						colspan: visibleColspan.value,
						class: "text-center"
					}, " No registrations found ", 8, ["colspan"])])) : (openBlock(true), createBlock(Fragment, { key: 3 }, renderList(filteredRows.value, (reg, index) => {
						return openBlock(), createBlock("tr", {
							key: reg.id ?? index,
							class: "avoid-break"
						}, [
							createVNode("td", null, toDisplayString(index + 1), 1),
							visibleCols.value.reg_no ? (openBlock(), createBlock("td", {
								key: 0,
								class: "whitespace-nowrap"
							}, toDisplayString(reg.reg_no || "N/A"), 1)) : createCommentVNode("", true),
							createVNode("td", null, [createVNode("div", { class: "min-w-44" }, [
								createVNode(NuxtLink, {
									to: `/print/event-response/${ev.value.id}/${reg.id}`,
									class: "font-semibold text-brand-700 hover:underline print:text-black print:no-underline"
								}, {
									default: withCtx(() => [createTextVNode(toDisplayString(reg.name), 1)]),
									_: 2
								}, 1032, ["to"]),
								createVNode("p", { class: "text-xs font-bold" }, toDisplayString(reg?.designation || "N/A"), 1),
								createVNode("p", { class: "text-xs" }, toDisplayString(reg?.institute?.name || "N/A"), 1),
								createVNode("p", { class: "text-xs font-semibold" }, [reg?.user?.member ? (openBlock(), createBlock("span", {
									key: 0,
									class: "text-green-700"
								}, toDisplayString(reg?.user?.member?.member_type), 1)) : (openBlock(), createBlock("span", {
									key: 1,
									class: "text-ink-500"
								}, "Non-member"))])
							])]),
							visibleCols.value.phone_email ? (openBlock(), createBlock("td", {
								key: 1,
								class: "whitespace-nowrap"
							}, [createVNode("p", null, [createVNode("a", {
								href: `tel:${reg?.phone}`,
								class: "text-brand-700 hover:underline print:text-black print:no-underline"
							}, toDisplayString(reg?.phone), 9, ["href"])]), createVNode("p", null, [createVNode("a", {
								href: `mailto:${reg?.email}`,
								class: "text-brand-700 hover:underline print:text-black print:no-underline"
							}, toDisplayString(reg?.email), 9, ["href"])])])) : createCommentVNode("", true),
							visibleCols.value.category ? (openBlock(), createBlock("td", { key: 2 }, toDisplayString(reg.registration_category?.name || "N/A"), 1)) : createCommentVNode("", true),
							visibleCols.value.payment ? (openBlock(), createBlock("td", {
								key: 3,
								class: "whitespace-nowrap text-xs"
							}, [reg?.payment_info ? (openBlock(), createBlock("div", { key: 0 }, [
								createVNode("p", null, "Method: " + toDisplayString(reg?.payment_info?.method), 1),
								createVNode("p", null, " Date: " + toDisplayString(new Date(reg?.payment_info?.paid_at).toLocaleDateString("en-GB")), 1),
								createVNode("p", null, toDisplayString(reg?.payment_info?.reference), 1)
							])) : (openBlock(), createBlock("div", { key: 1 }, "Not Found"))])) : createCommentVNode("", true),
							visibleCols.value.fee ? (openBlock(), createBlock("td", {
								key: 4,
								class: "whitespace-nowrap"
							}, toDisplayString(reg.registration_fee) + " " + toDisplayString(reg.registration_currency), 1)) : createCommentVNode("", true),
							visibleCols.value.invoice ? (openBlock(), createBlock("td", {
								key: 5,
								class: "whitespace-nowrap"
							}, toDisplayString(reg?.payment?.id ? invoiceNo(reg?.payment) : "N/A"), 1)) : createCommentVNode("", true),
							visibleCols.value.registered_at ? (openBlock(), createBlock("td", {
								key: 6,
								class: "whitespace-nowrap"
							}, toDisplayString(new Date(reg.created_at).toLocaleDateString("en-GB")), 1)) : createCommentVNode("", true),
							visibleCols.value.status ? (openBlock(), createBlock("td", {
								key: 7,
								class: "whitespace-nowrap"
							}, [createVNode(Status_default, { value: reg.status }, null, 8, ["value"])])) : createCommentVNode("", true)
						]);
					}), 128))])];
				}),
				_: 1
			}, _parent));
			_push(`</div><div class="text-sm text-ink-600 print:hidden"> Is there any problem? `);
			_push(ssrRenderNuxtLink(NuxtLink, {
				to: `/event-list/${ev.value.id}/response`,
				class: "font-bold text-brand-700 hover:underline"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(` Back to Management Page `);
					else return [createTextVNode(" Back to Management Page ")];
				}),
				_: 1
			}, _parent));
			_push(`</div></div>`);
		};
	}
});
// app/pages/print/event-response/[id]/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/print/event-response/[id]/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var _id__default = index_vue_vue_type_script_setup_true_lang_default;

export { _id__default as default };
//# sourceMappingURL=_id_-DseQzQ7H.mjs.map
