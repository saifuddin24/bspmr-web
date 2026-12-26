import { U as UiPageHero_default } from './UiPageHero-B6vsO87w.mjs';
import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { u as useSiteContentStore } from './site-content-DkZdwGcQ.mjs';
import { d as useAsyncData, N as NuxtLink } from '../virtual/entry.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { v as defineComponent, g as ssrRenderComponent, w as withAsyncContext, x as ssrRenderAttrs, q as mergeProps, u as unref, _ as ssrInterpolate, y as withCtx, j as createVNode, a2 as createTextVNode, E as computed, X as useSSRContext } from '../_/vue.mjs';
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

// app/components/about/AboutContent.vue?vue&type=script&setup=true&lang.ts
var AboutContent_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "AboutContent",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const siteContentStore = useSiteContentStore();
		const { data: siteContent } = ([__temp, __restore] = withAsyncContext(() => useAsyncData("about-site-content", () => siteContentStore.fetchSiteContent())), __temp = await __temp, __restore(), __temp);
		const aboutUs = computed(() => siteContent.value?.about || "");
		const managementDetails = computed(() => siteContent.value?.management_details || "");
		const significance = [
			"Enhancing awareness of PM&R among healthcare providers, policymakers, and the public.",
			"Advocating for accessible and equitable rehabilitation services.",
			"Contributing to government policies for persons with disabilities.",
			"Catalyzing national and international collaborations to expand opportunities for members, including training, scholarships, and research.",
			"Liaising with the government and other agencies."
		];
		const objectives = [
			"Upholding the highest standards of PM&R practice.",
			"Facilitating continuous professional development.",
			"Encouraging clinical research and innovation.",
			"Fostering national and international collaboration.",
			"Raising public awareness about disability prevention and comprehensive rehabilitation care."
		];
		const activities = [
			"Organizing scientific conferences, seminars, and workshops.",
			"Publishing guidelines, journals, and newsletters.",
			"Providing training and capacity-building initiatives.",
			"Advocating for the rights of persons with disabilities.",
			"Supporting research and academic activities.",
			"Conducting community-based rehabilitation awareness programs."
		];
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto max-w-4xl" }, _attrs))}>`);
			if (unref(aboutUs)) {
				_push(`<div class="rounded-3xl border border-ink-100 bg-white p-6 md:p-10"><div class="prose-bspmr whitespace-pre-line text-lg">${unref(aboutUs) ?? ""}</div>`);
				if (unref(managementDetails)) _push(`<div class="mt-8 border-t border-ink-100 pt-8"><h3 class="mb-3 text-xl font-bold text-ink-950">Company and Management Details</h3><div class="prose-bspmr whitespace-pre-line">${unref(managementDetails) ?? ""}</div></div>`);
				else _push(`<!---->`);
				_push(`</div>`);
			} else {
				_push(`<!--[--><div class="rounded-3xl border border-ink-100 bg-white p-6 text-lg leading-relaxed text-ink-700 md:p-10"><p> Established in <strong class="text-ink-950">1995</strong>, the <strong class="text-ink-950">Bangladesh Society of Physical Medicine and Rehabilitation (BSPMR)</strong> is the leading professional organization dedicated to advancing <strong class="text-ink-950">Physical Medicine and Rehabilitation (PM&amp;R)</strong> in Bangladesh. As the primary body of PMR physicians, BSPMR is committed to promoting comprehensive, evidence-based, and patient-centered rehabilitation care. </p><p class="mt-5"> BSPMR unites specialists, academicians, researchers, and allied health professionals to enhance the quality of life for individuals with impairments, disabilities, and functional limitations. The society provides PMR-related medical education through various programs, including <span class="font-semibold text-brand-700">CMEs, workshops, fellowships, and national conferences.</span></p><p class="mt-5"> BSPMR serves as a dynamic platform for knowledge sharing, professional development, advocacy, and collaborative research in rehabilitation medicine. It plays a crucial role in: </p><ul class="mt-4 space-y-3 text-base"><!--[-->`);
				ssrRenderList(significance, (s) => {
					_push(`<li class="flex gap-3"><i class="far fa-check-circle mt-1 text-brand-600"></i><span>${ssrInterpolate(s)}</span></li>`);
				});
				_push(`<!--]--></ul></div><div class="mt-6 grid gap-6 md:grid-cols-2"><div class="rounded-3xl border border-ink-100 bg-white p-6 md:p-8"><h3 class="text-xl font-bold text-ink-950">Key Objectives</h3><ul class="mt-4 space-y-3 text-sm leading-relaxed text-ink-700"><!--[-->`);
				ssrRenderList(objectives, (o) => {
					_push(`<li class="flex gap-3"><i class="far fa-bullseye-arrow mt-0.5 text-brand-600"></i><span>${ssrInterpolate(o)}</span></li>`);
				});
				_push(`<!--]--></ul></div><div class="rounded-3xl border border-ink-100 bg-white p-6 md:p-8"><h3 class="text-xl font-bold text-ink-950">Core Activities</h3><ul class="mt-4 space-y-3 text-sm leading-relaxed text-ink-700"><!--[-->`);
				ssrRenderList(activities, (a) => {
					_push(`<li class="flex gap-3"><i class="far fa-check mt-0.5 text-brand-600"></i><span>${ssrInterpolate(a)}</span></li>`);
				});
				_push(`<!--]--></ul></div></div><div class="relative mt-6 overflow-hidden rounded-3xl bg-ink-900 p-6 text-center text-white md:p-10"><div class="absolute -right-20 -top-20 size-64 rounded-full bg-brand-600/25 blur-3xl"></div><p class="relative text-lg leading-relaxed text-ink-100"> BSPMR is committed to building a healthier, more inclusive, and empowered society where individuals with physical challenges receive the care, respect, and opportunities they deserve. </p><p class="relative mt-3 font-semibold text-brand-300"> Join us in our mission to advance rehabilitation medicine in Bangladesh. </p></div><!--]-->`);
			}
			_push(`<div class="mt-8 flex justify-center">`);
			_push(ssrRenderNuxtLink(NuxtLink, {
				to: "/join",
				class: "ui-btn-primary px-7 py-3"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<i class="far fa-sign-in text-xs"${_scopeId}></i> Login `);
					else return [createVNode("i", { class: "far fa-sign-in text-xs" }), createTextVNode(" Login ")];
				}),
				_: 1
			}, _parent));
			_push(`</div></div>`);
		};
	}
});
// app/components/about/AboutContent.vue
var _sfc_setup$1 = AboutContent_vue_vue_type_script_setup_true_lang_default.setup;
AboutContent_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/about/AboutContent.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var AboutContent_default = Object.assign(AboutContent_vue_vue_type_script_setup_true_lang_default, { __name: "AboutContent" });
// app/pages/about.vue?vue&type=script&setup=true&lang.ts
var about_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "about",
	__ssrInlineRender: true,
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[-->`);
			_push(ssrRenderComponent(UiPageHero_default, {
				eyebrow: "Who we are",
				title: "About BSPMR",
				subtitle: "The leading professional organization dedicated to advancing Physical Medicine and Rehabilitation in Bangladesh.",
				crumbs: [{ label: "About" }]
			}, null, _parent));
			_push(`<section class="py-16"><div class="wrap">`);
			_push(ssrRenderComponent(AboutContent_default, null, null, _parent));
			_push(`</div></section><!--]-->`);
		};
	}
});
// app/pages/about.vue
var _sfc_setup = about_vue_vue_type_script_setup_true_lang_default.setup;
about_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/about.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var about_default = about_vue_vue_type_script_setup_true_lang_default;

export { about_default as default };
//# sourceMappingURL=about-D6z-U14-.mjs.map
