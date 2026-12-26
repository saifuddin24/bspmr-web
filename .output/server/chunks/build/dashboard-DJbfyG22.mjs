import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { u as usePanelUser } from './usePanelUser-Cqz0jRq-.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { N as NuxtLink } from '../virtual/entry.mjs';
import { u as useNoticeStore } from './notice-DyYCj7ao.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { I as Item_default } from './Item-B3qnjOH3.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { v as defineComponent, w as withAsyncContext, x as ssrRenderAttrs, q as mergeProps, u as unref, _ as ssrInterpolate, y as withCtx, a7 as ssrRenderClass, j as createVNode, a3 as toDisplayString, g as ssrRenderComponent, E as computed, a2 as createTextVNode, D as ref, X as useSSRContext } from '../_/vue.mjs';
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

// app/components/notice/3Items.vue?vue&type=script&setup=true&lang.ts
var _3Items_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "3Items",
	__ssrInlineRender: true,
	setup(__props) {
		useNoticeStore();
		const loading = ref(true);
		const publishedNotices = ref([]);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<section${ssrRenderAttrs(_attrs)}><div class="mb-4 flex items-end justify-between gap-4 border-b border-ink-100 pb-3"><h2 class="text-xl font-extrabold text-ink-900">Latest Published Notices</h2>`);
			_push(ssrRenderNuxtLink(NuxtLink, {
				to: "/notices",
				class: "group text-sm font-bold text-brand-700"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(` See All <i class="far fa-arrow-right ml-1 text-xs transition-transform group-hover:translate-x-1"${_scopeId}></i>`);
					else return [createTextVNode(" See All "), createVNode("i", { class: "far fa-arrow-right ml-1 text-xs transition-transform group-hover:translate-x-1" })];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
			if (unref(loading)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else {
				_push(`<!--[-->`);
				if (unref(publishedNotices).length > 0) {
					_push(`<div class="space-y-3"><!--[-->`);
					ssrRenderList(unref(publishedNotices), (notice) => {
						_push(ssrRenderComponent(Item_default, {
							key: notice.id,
							notice
						}, null, _parent));
					});
					_push(`<!--]--></div>`);
				} else _push(ssrRenderComponent(UiEmpty_default, {
					icon: "fa-bullhorn",
					message: "No published notices available."
				}, null, _parent));
				_push(`<!--]-->`);
			}
			_push(`</section>`);
		};
	}
});
// app/components/notice/3Items.vue
var _sfc_setup$1 = _3Items_vue_vue_type_script_setup_true_lang_default.setup;
_3Items_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/notice/3Items.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var _3Items_default = Object.assign(_3Items_vue_vue_type_script_setup_true_lang_default, { __name: "Notice3Items" });
// app/pages/dashboard/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const { data: user } = ([__temp, __restore] = withAsyncContext(() => usePanelUser()), __temp = await __temp, __restore(), __temp);
		const isMember = computed(() => {
			const id = user.value?.member?.id;
			return !!id && id !== 0;
		});
		const cards = computed(() => [
			{
				label: "My Profile",
				to: "/my-profile",
				icon: "fa-user",
				hint: "Personal information"
			},
			{
				label: "My Membership",
				to: "/my-membership",
				icon: "fa-id-card",
				hint: "Status and renewal"
			},
			{
				label: "My Event Activities",
				to: "/my-registrations",
				icon: "fa-calendar-check",
				hint: "Registrations"
			},
			{
				label: "My Publications",
				to: "/my-publication",
				icon: "fa-books",
				hint: "Orders and downloads"
			},
			...isMember.value ? [{
				label: "My Activities",
				to: "/my-activities",
				icon: "fa-list",
				hint: "News, research, videos"
			}] : [],
			{
				label: "My Payments",
				to: "/my-payments",
				icon: "fa-money-bill-wave",
				hint: "Payment history"
			}
		]);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-8" }, _attrs))}><section class="relative overflow-hidden rounded-3xl bg-ink-900 p-6 text-white md:p-10"><div class="absolute -right-20 -top-28 size-80 rounded-full bg-brand-600/30 blur-3xl"></div><div class="absolute inset-0 opacity-[0.08]" style="background-image:radial-gradient(#fff 1px, transparent 1px);background-size:22px 22px;"></div>`);
			if (unref(user)) _push(`<div class="relative"><p class="text-sm font-semibold text-ink-200"> Hello <span class="font-bold text-white">${ssrInterpolate(unref(user)?.name)}!</span></p><h1 class="mt-2 text-3xl font-extrabold leading-tight sm:text-4xl">Welcome back</h1></div>`);
			else _push(`<div class="relative h-16"></div>`);
			_push(`</section><section><div class="grid grid-cols-2 gap-4 md:grid-cols-3"><!--[-->`);
			ssrRenderList(unref(cards), (c) => {
				_push(ssrRenderNuxtLink(NuxtLink, {
					key: c.to,
					to: c.to,
					class: "ui-card-hover group flex flex-col gap-4 p-5 md:p-6"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<span class="flex size-12 items-center justify-center rounded-xl bg-brand-50 text-xl text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white"${_scopeId}><i class="${ssrRenderClass(["far", c.icon])}"${_scopeId}></i></span><span class="min-w-0"${_scopeId}><span class="block text-base font-extrabold text-ink-900"${_scopeId}>${ssrInterpolate(c.label)}</span><span class="mt-0.5 hidden text-xs font-semibold text-ink-600 sm:block"${_scopeId}>${ssrInterpolate(c.hint)}</span></span>`);
						else return [createVNode("span", { class: "flex size-12 items-center justify-center rounded-xl bg-brand-50 text-xl text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white" }, [createVNode("i", { class: ["far", c.icon] }, null, 2)]), createVNode("span", { class: "min-w-0" }, [createVNode("span", { class: "block text-base font-extrabold text-ink-900" }, toDisplayString(c.label), 1), createVNode("span", { class: "mt-0.5 hidden text-xs font-semibold text-ink-600 sm:block" }, toDisplayString(c.hint), 1)])];
					}),
					_: 2
				}, _parent));
			});
			_push(`<!--]--></div></section>`);
			_push(ssrRenderComponent(_3Items_default, null, null, _parent));
			_push(`</div>`);
		};
	}
});
// app/pages/dashboard/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/dashboard/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var dashboard_default = index_vue_vue_type_script_setup_true_lang_default;

export { dashboard_default as default };
//# sourceMappingURL=dashboard-DJbfyG22.mjs.map
