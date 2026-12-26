import { U as UiPageHero_default } from './UiPageHero-B6vsO87w.mjs';
import { a as useRouter } from '../virtual/entry.mjs';
import { u as useAuthState } from './useAuthState-MHVa3w4j.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { _ as _virtual_public__2Flogo_default } from './_virtual_public-C90oZgW0.mjs';
import { _ as _sfc_main } from './Modal-DCDXYNZr.mjs';
import { v as defineComponent, g as ssrRenderComponent, x as ssrRenderAttrs, q as mergeProps, a7 as ssrRenderClass, _ as ssrInterpolate, Z as ssrRenderAttr, u as unref, D as ref, X as useSSRContext } from '../_/vue.mjs';
import './nuxt-link-ssr-render-D8MenVSh.mjs';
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
import './Step4-CpN-P89z.mjs';

// app/components/membership/MembershipInfo.vue?vue&type=script&setup=true&lang.ts
var MembershipInfo_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "MembershipInfo",
	__ssrInlineRender: true,
	setup(__props) {
		useRouter();
		useAuthState();
		const isAuthModalOpen = ref(false);
		const benefits = [
			{
				icon: "fa-chalkboard-teacher",
				text: "Exclusive access to seminars & workshops"
			},
			{
				icon: "fa-award",
				text: "Recognition & certificate from BSPMR"
			},
			{
				icon: "fa-pen-nib",
				text: "Publish articles in our official portal"
			},
			{
				icon: "fa-network-wired",
				text: "Join our nationwide professional network"
			},
			{
				icon: "fa-users",
				text: "Participate in national conferences"
			}
		];
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "grid items-center gap-10 lg:grid-cols-12" }, _attrs))}><div class="lg:col-span-7"><p class="text-lg leading-relaxed text-ink-700"> Join the Bangladesh Society of Physical Medicine and Rehabilitation (BSPMR) today and connect with a dynamic community of medical professionals dedicated to advancing rehabilitation science across the nation. </p><ul class="mt-8 grid gap-4 sm:grid-cols-2"><!--[-->`);
			ssrRenderList(benefits, (b) => {
				_push(`<li class="ui-card flex items-start gap-3 p-5"><span class="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600"><i class="${ssrRenderClass(["far", b.icon])}"></i></span><span class="text-sm font-medium leading-snug text-ink-800">${ssrInterpolate(b.text)}</span></li>`);
			});
			_push(`<!--]--></ul><button type="button" class="ui-btn-primary mt-8 px-7 py-3.5"> Apply for Membership <i class="far fa-arrow-right text-xs"></i></button></div><div class="flex justify-center py-8 lg:col-span-5 lg:py-0"><div class="relative"><div class="absolute inset-0 -m-6 rounded-full border border-ink-100"></div><div class="absolute inset-0 -m-12 rounded-full border border-ink-100/60"></div><img${ssrRenderAttr("src", _virtual_public__2Flogo_default)} alt="Join BSPMR" class="relative size-56 rounded-full shadow-2xl ring-8 ring-white md:size-72"></div></div>`);
			_push(ssrRenderComponent(_sfc_main, {
				isOpen: unref(isAuthModalOpen),
				target: "/my-membership",
				onClose: ($event) => isAuthModalOpen.value = false
			}, null, _parent));
			_push(`</div>`);
		};
	}
});
// app/components/membership/MembershipInfo.vue
var _sfc_setup$1 = MembershipInfo_vue_vue_type_script_setup_true_lang_default.setup;
MembershipInfo_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/membership/MembershipInfo.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var MembershipInfo_default = Object.assign(MembershipInfo_vue_vue_type_script_setup_true_lang_default, { __name: "MembershipInfo" });
// app/pages/membership.vue?vue&type=script&setup=true&lang.ts
var membership_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "membership",
	__ssrInlineRender: true,
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[-->`);
			_push(ssrRenderComponent(UiPageHero_default, {
				eyebrow: "Membership",
				title: "Become a BSPMR Member",
				crumbs: [{ label: "Membership Info" }]
			}, null, _parent));
			_push(`<section class="py-16"><div class="wrap">`);
			_push(ssrRenderComponent(MembershipInfo_default, null, null, _parent));
			_push(`</div></section><!--]-->`);
		};
	}
});
// app/pages/membership.vue
var _sfc_setup = membership_vue_vue_type_script_setup_true_lang_default.setup;
membership_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/membership.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var membership_default = membership_vue_vue_type_script_setup_true_lang_default;

export { membership_default as default };
//# sourceMappingURL=membership-xMY1uxVv.mjs.map
