import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { u as useEventRegistrationStore } from './event-registration-C-87FXuO.mjs';
import { a as useRouter, N as NuxtLink } from '../virtual/entry.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { u as useEventAbstractStore } from './event-abstract-re4euDrK.mjs';
import { v as defineComponent, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, u as unref, _ as ssrInterpolate, a7 as ssrRenderClass, y as withCtx, j as createVNode, a2 as createTextVNode, a3 as toDisplayString, E as computed, Z as ssrRenderAttr, D as ref, X as useSSRContext } from '../_/vue.mjs';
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

// app/components/my-registration/List.vue?vue&type=script&setup=true&lang.ts
var List_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "List",
	__ssrInlineRender: true,
	setup(__props) {
		const registrationStore = useEventRegistrationStore();
		useRouter();
		const loading = computed(() => registrationStore.loading);
		const registrations = computed(() => registrationStore.registrations || []);
		const feeOf = (reg) => Number(reg?.registration_fee ?? reg?.registration_category?.registration_fee ?? 0);
		const isFree = (reg) => feeOf(reg) === 0;
		const statusClass = (status) => ({
			"bg-amber-50 text-amber-700": status === "pending",
			"bg-green-50 text-green-700": status === "approved",
			"bg-red-50 text-red-700": status === "rejected",
			"bg-ink-100 text-ink-700": ![
				"pending",
				"approved",
				"rejected"
			].includes(status)
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "space-y-4" }, _attrs))}><h2 class="text-xl font-extrabold text-ink-900">My Event Registrations</h2>`);
			if (unref(loading)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (unref(registrations).length > 0) {
				_push(`<!--[--><div class="ui-card hidden overflow-x-auto md:block"><table class="min-w-full text-sm"><thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600"><tr><th class="px-4 py-3 text-left">#</th><th class="px-4 py-3 text-left">Event</th><th class="px-4 py-3 text-left">Name</th><th class="px-4 py-3 text-left">Category</th><th class="px-4 py-3 text-left">Fee</th><th class="px-4 py-3 text-left">Status</th><th class="px-4 py-3 text-left">Certificate</th><th class="whitespace-nowrap px-4 py-3 text-left">Registered At</th><th class="px-4 py-3 text-center">Actions</th></tr></thead><tbody><!--[-->`);
				ssrRenderList(unref(registrations), (reg, index) => {
					_push(`<tr class="border-t border-ink-100 hover:bg-ink-50"><td class="px-4 py-3 text-ink-600">${ssrInterpolate(index + 1)}</td><td class="px-4 py-3 font-semibold text-ink-900">${ssrInterpolate(reg.event?.name || "")}</td><td class="whitespace-nowrap px-4 py-3">${ssrInterpolate(reg.name)}</td><td class="px-4 py-3">${ssrInterpolate(reg.registration_category?.name)}</td><td class="whitespace-nowrap px-4 py-3">`);
					if (isFree(reg)) _push(`<span class="rounded-full bg-green-50 px-2.5 py-1 text-xs font-bold text-green-700">Free</span>`);
					else _push(`<!--[-->${ssrInterpolate(reg.registration_fee ?? reg.registration_category?.registration_fee)} ${ssrInterpolate(reg.registration_currency ?? reg.registration_category?.registration_currency)}<!--]-->`);
					_push(`</td><td class="px-4 py-3"><span class="${ssrRenderClass([statusClass(reg.status), "rounded-full px-2.5 py-1 text-xs font-bold capitalize"])}">${ssrInterpolate(reg.status)}</span></td><td class="px-4 py-3">`);
					if (reg.certificate_issued) _push(`<button type="button" class="rounded-full bg-brand-600 px-4 py-1.5 text-xs font-bold text-white transition-colors hover:bg-brand-700"> View </button>`);
					else _push(`<span class="text-ink-500">Not issued</span>`);
					_push(`</td><td class="whitespace-nowrap px-4 py-3">${ssrInterpolate(new Date(reg.created_at).toLocaleDateString("en-GB"))}</td><td class="px-4 py-3"><div class="flex items-center justify-center gap-2">`);
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/my-registrations/${reg.id}/show`,
						"aria-label": "View registration",
						title: "View",
						class: "flex size-9 items-center justify-center rounded-full border border-ink-200 text-ink-700 transition-colors hover:border-brand-600 hover:text-brand-600"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-eye"${_scopeId}></i>`);
							else return [createVNode("i", { class: "far fa-eye" })];
						}),
						_: 2
					}, _parent));
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/my-registrations/${reg.id}/edit`,
						"aria-label": "Edit registration",
						title: "Edit",
						class: "flex size-9 items-center justify-center rounded-full border border-ink-200 text-ink-700 transition-colors hover:border-brand-600 hover:text-brand-600"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-pencil"${_scopeId}></i>`);
							else return [createVNode("i", { class: "far fa-pencil" })];
						}),
						_: 2
					}, _parent));
					if (!isFree(reg)) _push(ssrRenderNuxtLink(NuxtLink, {
						to: `/events/${reg.event?.id}/registrations/${reg.id}/payment`,
						class: "shrink-0 whitespace-nowrap rounded-full bg-brand-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-brand-700",
						title: "Pay Now"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`${ssrInterpolate(!reg.payment_info?.reference && reg.event?.id ? "Pay Now" : "Edit Payment")}`);
							else return [createTextVNode(toDisplayString(!reg.payment_info?.reference && reg.event?.id ? "Pay Now" : "Edit Payment"), 1)];
						}),
						_: 2
					}, _parent));
					else _push(`<!---->`);
					_push(`</div></td></tr>`);
				});
				_push(`<!--]--></tbody></table></div><div class="space-y-3 md:hidden"><!--[-->`);
				ssrRenderList(unref(registrations), (reg, index) => {
					_push(`<article class="ui-card space-y-3 p-4"><div class="flex items-start justify-between gap-3"><div class="min-w-0"><p class="text-xs font-bold text-ink-500">#${ssrInterpolate(index + 1)}</p><h3 class="break-words text-base font-extrabold text-ink-900">${ssrInterpolate(reg.event?.name || "")}</h3><p class="text-sm text-ink-600">${ssrInterpolate(reg.name)}</p></div><span class="${ssrRenderClass([statusClass(reg.status), "shrink-0 rounded-full px-2.5 py-1 text-xs font-bold capitalize"])}">${ssrInterpolate(reg.status)}</span></div><dl class="grid grid-cols-2 gap-3 text-sm"><div class="rounded-xl bg-ink-50 px-3 py-2"><dt class="text-[11px] font-semibold uppercase text-ink-500">Category</dt><dd class="font-semibold text-ink-900">${ssrInterpolate(reg.registration_category?.name || "-")}</dd></div><div class="rounded-xl bg-ink-50 px-3 py-2"><dt class="text-[11px] font-semibold uppercase text-ink-500">Fee</dt><dd class="font-semibold text-ink-900">`);
					if (isFree(reg)) _push(`<!--[-->Free<!--]-->`);
					else _push(`<!--[-->${ssrInterpolate(reg.registration_fee ?? reg.registration_category?.registration_fee)} ${ssrInterpolate(reg.registration_currency ?? reg.registration_category?.registration_currency)}<!--]-->`);
					_push(`</dd></div><div class="rounded-xl bg-ink-50 px-3 py-2"><dt class="text-[11px] font-semibold uppercase text-ink-500">Certificate</dt><dd class="font-semibold text-ink-900">`);
					if (reg.certificate_issued) _push(`<button type="button" class="text-brand-700 underline"> View </button>`);
					else _push(`<span class="text-ink-500">Not issued</span>`);
					_push(`</dd></div><div class="rounded-xl bg-ink-50 px-3 py-2"><dt class="text-[11px] font-semibold uppercase text-ink-500">Registered At</dt><dd class="font-semibold text-ink-900">${ssrInterpolate(new Date(reg.created_at).toLocaleDateString("en-GB"))}</dd></div></dl><div class="flex flex-wrap items-center gap-2 border-t border-ink-100 pt-3">`);
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/my-registrations/${reg.id}/show`,
						"aria-label": "View registration",
						class: "flex size-9 items-center justify-center rounded-full border border-ink-200 text-ink-700 transition-colors hover:border-brand-600 hover:text-brand-600"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-eye"${_scopeId}></i>`);
							else return [createVNode("i", { class: "far fa-eye" })];
						}),
						_: 2
					}, _parent));
					_push(ssrRenderNuxtLink(NuxtLink, {
						to: `/my-registrations/${reg.id}/edit`,
						"aria-label": "Edit registration",
						class: "flex size-9 items-center justify-center rounded-full border border-ink-200 text-ink-700 transition-colors hover:border-brand-600 hover:text-brand-600"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`<i class="far fa-pencil"${_scopeId}></i>`);
							else return [createVNode("i", { class: "far fa-pencil" })];
						}),
						_: 2
					}, _parent));
					if (!isFree(reg)) _push(ssrRenderNuxtLink(NuxtLink, {
						to: `/events/${reg.event?.id}/registrations/${reg.id}/payment`,
						class: "ml-auto rounded-full bg-brand-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-brand-700",
						title: "Pay Now"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`${ssrInterpolate(!reg.payment_info?.reference && reg.event?.id ? "Pay Now" : "Edit Payment")}`);
							else return [createTextVNode(toDisplayString(!reg.payment_info?.reference && reg.event?.id ? "Pay Now" : "Edit Payment"), 1)];
						}),
						_: 2
					}, _parent));
					else _push(`<!---->`);
					_push(`</div></article>`);
				});
				_push(`<!--]--></div><!--]-->`);
			} else _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-ticket",
				message: "No registrations found"
			}, null, _parent));
			_push(`</section>`);
		};
	}
});
// app/components/my-registration/List.vue
var _sfc_setup$2 = List_vue_vue_type_script_setup_true_lang_default.setup;
List_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/my-registration/List.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var List_default = Object.assign(List_vue_vue_type_script_setup_true_lang_default, { __name: "MyRegistrationList" });
// app/components/my-registration/Abstracts.vue?vue&type=script&setup=true&lang.ts
var Abstracts_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Abstracts",
	__ssrInlineRender: true,
	setup(__props) {
		const loading = ref();
		const eventAbstractStore = useEventAbstractStore();
		const selectedFileName = ref(null);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "space-y-4" }, _attrs))}><input type="file" accept=".pdf, .docx, .doc" class="hidden"><h2 class="text-xl font-extrabold text-ink-900">My Submitted Abstracts</h2>`);
			if (unref(loading)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (unref(eventAbstractStore).my_abstract_responses?.length > 0) {
				_push(`<!--[--><div class="ui-card hidden overflow-x-auto md:block"><table class="min-w-full text-sm"><thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600"><tr><th class="px-4 py-3 text-left">#</th><th class="px-4 py-3 text-left">Event</th><th class="px-4 py-3 text-left">Title</th><th class="px-4 py-3 text-left">Created At</th><th class="px-4 py-3 text-center">Attachment</th></tr></thead><tbody><!--[-->`);
				ssrRenderList(unref(eventAbstractStore).my_abstract_responses, (eventAbstract, index) => {
					_push(`<tr class="border-t border-ink-100 hover:bg-ink-50"><td class="px-4 py-3 text-ink-600">${ssrInterpolate(index + 1)}</td><td class="px-4 py-3 font-semibold text-ink-900">${ssrInterpolate(eventAbstract.event?.name)}</td><td class="px-4 py-3">${ssrInterpolate(eventAbstract.title)}</td><td class="whitespace-nowrap px-4 py-3">${ssrInterpolate(new Date(eventAbstract.created_at).toLocaleDateString("en-GB"))}</td><td class="px-4 py-3">`);
					if (eventAbstract.file) _push(`<div class="flex flex-col items-center gap-2"><a${ssrRenderAttr("href", eventAbstract.file)} target="_blank" class="font-bold text-brand-700 hover:underline"> View File </a><button type="button" class="rounded-full border border-ink-200 px-4 py-1.5 text-xs font-bold text-ink-900 transition-colors hover:border-ink-900"> Replace </button></div>`);
					else {
						_push(`<div class="flex flex-col items-center gap-2"><button type="button" class="rounded-full bg-brand-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-brand-700"> Attachment </button>`);
						if (unref(selectedFileName)) _push(`<span class="text-xs text-ink-500">${ssrInterpolate(unref(selectedFileName))}</span>`);
						else _push(`<!---->`);
						_push(`</div>`);
					}
					_push(`</td></tr>`);
				});
				_push(`<!--]--></tbody></table></div><div class="space-y-3 md:hidden"><!--[-->`);
				ssrRenderList(unref(eventAbstractStore).my_abstract_responses, (eventAbstract, index) => {
					_push(`<article class="ui-card space-y-3 p-4"><div><p class="text-xs font-bold text-ink-500">#${ssrInterpolate(index + 1)}</p><h3 class="break-words text-base font-extrabold text-ink-900">${ssrInterpolate(eventAbstract.title)}</h3><p class="text-sm text-ink-600">${ssrInterpolate(eventAbstract.event?.name)}</p><p class="text-xs text-ink-500">${ssrInterpolate(new Date(eventAbstract.created_at).toLocaleDateString("en-GB"))}</p></div><div class="flex flex-wrap items-center gap-3 border-t border-ink-100 pt-3">`);
					if (eventAbstract.file) _push(`<!--[--><a${ssrRenderAttr("href", eventAbstract.file)} target="_blank" class="text-sm font-bold text-brand-700 hover:underline"> View File </a><button type="button" class="rounded-full border border-ink-200 px-4 py-1.5 text-xs font-bold text-ink-900 transition-colors hover:border-ink-900"> Replace </button><!--]-->`);
					else {
						_push(`<!--[--><button type="button" class="rounded-full bg-brand-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-brand-700"> Attachment </button>`);
						if (unref(selectedFileName)) _push(`<span class="text-xs text-ink-500">${ssrInterpolate(unref(selectedFileName))}</span>`);
						else _push(`<!---->`);
						_push(`<!--]-->`);
					}
					_push(`</div></article>`);
				});
				_push(`<!--]--></div><!--]-->`);
			} else _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-file-alt",
				message: "No abstract found"
			}, null, _parent));
			_push(`</section>`);
		};
	}
});
// app/components/my-registration/Abstracts.vue
var _sfc_setup$1 = Abstracts_vue_vue_type_script_setup_true_lang_default.setup;
Abstracts_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/my-registration/Abstracts.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var Abstracts_default = Object.assign(Abstracts_vue_vue_type_script_setup_true_lang_default, { __name: "MyRegistrationAbstracts" });
// app/pages/my-registrations/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "My Event Activities",
				subtitle: "Your event registrations and submitted abstracts.",
				crumbs: [{
					label: "Dashboard",
					to: "/dashboard"
				}, { label: "My Event Activities" }]
			}, null, _parent));
			_push(ssrRenderComponent(List_default, null, null, _parent));
			_push(`<hr class="border-ink-100">`);
			_push(ssrRenderComponent(Abstracts_default, null, null, _parent));
			_push(`</div>`);
		};
	}
});
// app/pages/my-registrations/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/my-registrations/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var my_registrations_default = index_vue_vue_type_script_setup_true_lang_default;

export { my_registrations_default as default };
//# sourceMappingURL=my-registrations-BIzKZQfs.mjs.map
