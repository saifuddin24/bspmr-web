import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { u as useGalleryStore } from './gallery-Bud07rvt.mjs';
import { _ as _plugin_vue_export_helper_default, d as useAsyncData, N as NuxtLink, a as useRouter, u as useNuxtApp } from '../virtual/entry.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { _ as _virtual_public__2Flogo_default } from './_virtual_public-C90oZgW0.mjs';
import { u as useEventStore } from './event-BZ3ugBk3.mjs';
import { c as composables_exports } from './composables-DlwI-nmj.mjs';
import { E as EventCard_default } from './EventCard-CcLoUrH8.mjs';
import { u as useResearchStore } from './research-F2Zb8r2q.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { u as useAuthState } from './useAuthState-MHVa3w4j.mjs';
import { _ as _sfc_main } from './Modal-DCDXYNZr.mjs';
import { u as useChamberStore, a as useAddressStore } from './address-ByHI_fu7.mjs';
import { u as useNoticeStore } from './notice-DyYCj7ao.mjs';
import { u as useVideoStore } from './video-Bo0Kz760.mjs';
import { u as useSiteContentStore } from './site-content-DkZdwGcQ.mjs';
import { v as defineComponent, g as ssrRenderComponent, w as withAsyncContext, x as ssrRenderAttrs, q as mergeProps, y as withCtx, a2 as createTextVNode, j as createVNode, u as unref, a8 as ssrRenderStyle, Z as ssrRenderAttr, _ as ssrInterpolate, a7 as ssrRenderClass, a3 as toDisplayString, E as computed, D as ref, aa as openBlock, ab as createBlock, I as watch, $ as includeBooleanAttr, a0 as ssrLooseContain, a1 as ssrLooseEqual, af as ssrRenderTeleport, X as useSSRContext } from '../_/vue.mjs';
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
import './Step4-CpN-P89z.mjs';

// app/components/home/HeroBanner.vue?vue&type=script&setup=true&lang.ts
var HeroBanner_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "HeroBanner",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const galleryStore = useGalleryStore();
		const { data: galleries } = ([__temp, __restore] = withAsyncContext(() => useAsyncData("galleries-active", () => galleryStore.fetchGalleries({ status: "Active" }), { default: () => [] })), __temp = await __temp, __restore(), __temp);
		const slides = computed(() => (Array.isArray(galleries.value) ? galleries.value : []).filter((p) => p?.photo));
		const index = ref(0);
		const highlights = [
			{
				icon: "fa-id-card",
				label: "Membership",
				text: "Join the national PM&R community",
				to: "/membership"
			},
			{
				icon: "fa-calendar-alt",
				label: "Events",
				text: "Conferences, CMEs and workshops",
				to: "/events"
			},
			{
				icon: "fa-user-md",
				label: "Find a Physiatrist",
				text: "Search by division, district, area",
				to: "/find-physiatrist"
			},
			{
				icon: "fa-book-medical",
				label: "Journal",
				text: "Read the official BSPMR journal",
				to: "/journal"
			}
		];
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "relative" }, _attrs))}><div class="absolute inset-0 overflow-hidden bg-ink-900"><div class="absolute -right-24 -top-24 size-[30rem] rounded-full bg-brand-600/30 blur-3xl"></div><div class="absolute -bottom-40 -left-24 size-[28rem] rounded-full bg-brand-600/15 blur-3xl"></div><div class="absolute inset-0 opacity-[0.08]" style="background-image:radial-gradient(#fff 1px, transparent 1px);background-size:22px 22px;"></div><svg class="absolute inset-x-0 bottom-24 h-24 w-full text-brand-500/60 lg:bottom-28" viewBox="0 0 1440 96" preserveAspectRatio="none" fill="none" aria-hidden="true"><path d="M0 56 H820 L850 56 L868 22 L896 88 L920 10 L944 56 H1180 L1205 56 L1220 38 L1240 70 L1258 56 H1440" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"></path></svg></div><div class="wrap relative grid items-center gap-12 pb-40 pt-14 lg:grid-cols-12 lg:pb-44 lg:pt-20"><div class="min-w-0 lg:col-span-6"><span class="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-ink-100"><span class="size-1.5 rounded-full bg-brand-400"></span> Serving PM&amp;R since 1995 </span><h1 class="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl xl:text-6xl"> Advancing <span class="text-brand-400">rehabilitation medicine</span> in Bangladesh </h1><p class="mt-5 max-w-xl text-base leading-relaxed text-ink-200 md:text-lg"> The Bangladesh Society of Physical Medicine and Rehabilitation brings together specialists, researchers and allied professionals for evidence-based, patient-centered care. </p><div class="mt-8 flex flex-wrap gap-3">`);
			_push(ssrRenderNuxtLink(NuxtLink, {
				to: "/membership",
				class: "inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-600/30 transition-colors hover:bg-brand-700"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(` Become a Member <i class="far fa-arrow-right text-xs"${_scopeId}></i>`);
					else return [createTextVNode(" Become a Member "), createVNode("i", { class: "far fa-arrow-right text-xs" })];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderNuxtLink(NuxtLink, {
				to: "/events",
				class: "inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/10"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(` Explore Events `);
					else return [createTextVNode(" Explore Events ")];
				}),
				_: 1
			}, _parent));
			_push(`</div></div><div class="min-w-0 lg:col-span-6">`);
			if (unref(slides).length) {
				_push(`<div class="group relative overflow-hidden rounded-3xl border border-white/10 bg-ink-900 shadow-2xl ring-1 ring-white/10"><div class="flex transition-transform duration-700 ease-out" style="${ssrRenderStyle({ transform: `translateX(-${unref(index) * 100}%)` })}"><!--[-->`);
				ssrRenderList(unref(slides), (photo, i) => {
					_push(`<figure class="relative aspect-[4/3] min-w-full"><img${ssrRenderAttr("src", photo.photo)}${ssrRenderAttr("alt", photo.title || "BSPMR gallery photo")} class="size-full select-none object-cover" draggable="false"${ssrRenderAttr("loading", i === 0 ? "eager" : "lazy")}>`);
					if (photo.title || photo.description || photo.link) {
						_push(`<figcaption class="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink-950/90 via-ink-950/60 to-transparent p-5 pt-16 text-white">`);
						if (photo.title) _push(`<h2 class="text-lg font-bold">${ssrInterpolate(photo.title)}</h2>`);
						else _push(`<!---->`);
						if (photo.description) _push(`<p class="mt-1 line-clamp-2 text-sm text-ink-100">${ssrInterpolate(photo.description)}</p>`);
						else _push(`<!---->`);
						if (photo.link) _push(`<a${ssrRenderAttr("href", photo.link)} target="_blank" rel="noopener" class="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-brand-300 hover:text-brand-200"> Learn More <i class="far fa-external-link text-xs"></i></a>`);
						else _push(`<!---->`);
						_push(`</figcaption>`);
					} else _push(`<!---->`);
					_push(`</figure>`);
				});
				_push(`<!--]--></div>`);
				if (unref(slides).length > 1) {
					_push(`<!--[--><button type="button" aria-label="Previous slide" class="absolute left-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink-900 opacity-0 shadow-md transition-opacity hover:bg-white group-hover:opacity-100 focus:opacity-100"><i class="far fa-chevron-left"></i></button><button type="button" aria-label="Next slide" class="absolute right-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink-900 opacity-0 shadow-md transition-opacity hover:bg-white group-hover:opacity-100 focus:opacity-100"><i class="far fa-chevron-right"></i></button><div class="absolute right-4 top-4 flex gap-1.5"><!--[-->`);
					ssrRenderList(unref(slides), (_, i) => {
						_push(`<button type="button"${ssrRenderAttr("aria-label", `Go to slide ${i + 1}`)} class="${ssrRenderClass(["h-1.5 rounded-full transition-all", i === unref(index) ? "w-6 bg-white" : "w-1.5 bg-white/50 hover:bg-white/80"])}"></button>`);
					});
					_push(`<!--]--></div><!--]-->`);
				} else _push(`<!---->`);
				_push(`</div>`);
			} else _push(`<div class="flex aspect-[4/3] items-center justify-center rounded-3xl border border-white/10 bg-white/5 ring-1 ring-white/10"><img${ssrRenderAttr("src", _virtual_public__2Flogo_default)} alt="BSPMR" class="size-48 rounded-full shadow-2xl md:size-60"></div>`);
			_push(`</div></div><div class="wrap relative -mt-28 pb-2 lg:-mt-32"><div class="overflow-hidden rounded-3xl border-t-[3px] border-brand-600 bg-white shadow-2xl shadow-ink-900/15"><div class="grid divide-ink-100 sm:grid-cols-2 sm:divide-x lg:grid-cols-4"><!--[-->`);
			ssrRenderList(highlights, (h) => {
				_push(ssrRenderNuxtLink(NuxtLink, {
					key: h.to,
					to: h.to,
					class: "group flex items-start gap-4 border-b border-ink-100 p-6 transition-colors last:border-b-0 hover:bg-brand-50/60 sm:[&:nth-last-child(-n+2)]:border-b-0 lg:border-b-0"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<span class="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-lg text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white"${_scopeId}><i class="${ssrRenderClass(["far", h.icon])}"${_scopeId}></i></span><span${_scopeId}><span class="block font-[family-name:var(--font-heading)] text-base font-bold text-ink-900"${_scopeId}>${ssrInterpolate(h.label)}</span><span class="mt-0.5 block text-sm leading-snug text-ink-600"${_scopeId}>${ssrInterpolate(h.text)}</span></span>`);
						else return [createVNode("span", { class: "flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-lg text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white" }, [createVNode("i", { class: ["far", h.icon] }, null, 2)]), createVNode("span", null, [createVNode("span", { class: "block font-[family-name:var(--font-heading)] text-base font-bold text-ink-900" }, toDisplayString(h.label), 1), createVNode("span", { class: "mt-0.5 block text-sm leading-snug text-ink-600" }, toDisplayString(h.text), 1)])];
					}),
					_: 2
				}, _parent));
			});
			_push(`<!--]--></div></div></div></section>`);
		};
	}
});
// app/components/home/HeroBanner.vue
var _sfc_setup$9 = HeroBanner_vue_vue_type_script_setup_true_lang_default.setup;
HeroBanner_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/home/HeroBanner.vue");
	return _sfc_setup$9 ? _sfc_setup$9(props, ctx) : void 0;
};
var HeroBanner_default = Object.assign(HeroBanner_vue_vue_type_script_setup_true_lang_default, { __name: "HomeHeroBanner" });
// app/components/home/SectionHead.vue?vue&type=script&setup=true&lang.ts
var SectionHead_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "SectionHead",
	__ssrInlineRender: true,
	props: {
		eyebrow: {},
		title: {},
		subtitle: {},
		linkLabel: {},
		linkTo: {},
		center: { type: Boolean },
		dark: { type: Boolean }
	},
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: ["mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between", __props.center ? "items-center text-center md:flex-col md:items-center md:justify-center" : ""] }, _attrs))}><div class="${ssrRenderClass(__props.center ? "mx-auto max-w-2xl" : "min-w-0 max-w-2xl flex-1")}">`);
			if (__props.eyebrow) _push(`<p class="${ssrRenderClass(["mb-2 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em]", __props.dark ? "text-brand-300" : "text-brand-600"])}"><span class="${ssrRenderClass(["h-px w-6", __props.dark ? "bg-brand-300" : "bg-brand-600"])}"></span> ${ssrInterpolate(__props.eyebrow)}</p>`);
			else _push(`<!---->`);
			_push(`<h2 class="${ssrRenderClass(["text-3xl font-extrabold tracking-tight md:text-4xl", __props.dark ? "text-white" : "text-ink-950"])}">${ssrInterpolate(__props.title)}</h2>`);
			if (__props.subtitle) _push(`<p class="${ssrRenderClass(["mt-3 text-base leading-relaxed", __props.dark ? "text-ink-200" : "text-ink-600"])}">${ssrInterpolate(__props.subtitle)}</p>`);
			else _push(`<!---->`);
			_push(`</div>`);
			if (__props.linkTo && __props.linkLabel) _push(ssrRenderNuxtLink(NuxtLink, {
				to: __props.linkTo,
				class: ["group inline-flex shrink-0 items-center gap-2 text-sm font-semibold", __props.dark ? "text-white" : "text-brand-700"]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(__props.linkLabel)} <i class="far fa-arrow-right text-xs transition-transform group-hover:translate-x-1"${_scopeId}></i>`);
					else return [createTextVNode(toDisplayString(__props.linkLabel) + " ", 1), createVNode("i", { class: "far fa-arrow-right text-xs transition-transform group-hover:translate-x-1" })];
				}),
				_: 1
			}, _parent));
			else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
// app/components/home/SectionHead.vue
var _sfc_setup$8 = SectionHead_vue_vue_type_script_setup_true_lang_default.setup;
SectionHead_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/home/SectionHead.vue");
	return _sfc_setup$8 ? _sfc_setup$8(props, ctx) : void 0;
};
var SectionHead_default = Object.assign(SectionHead_vue_vue_type_script_setup_true_lang_default, { __name: "HomeSectionHead" });
// app/components/home/EventsSection.vue?vue&type=script&setup=true&lang.ts
var EventsSection_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "EventsSection",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const eventStore = useEventStore();
		const { events } = (0, composables_exports.storeToRefs)(eventStore);
		const shownEvents = computed(() => (events.value ?? []).slice(0, 6));
		[__temp, __restore] = withAsyncContext(async () => useAsyncData("events", async () => {
			return await eventStore.fetchPublishedEvents() ?? [];
		})), await __temp, __restore();
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "py-20" }, _attrs))}><div class="wrap">`);
			_push(ssrRenderComponent(SectionHead_default, {
				eyebrow: "What's on",
				title: "Upcoming Events",
				subtitle: "Conferences, CMEs and workshops organised by BSPMR. Register early to secure your seat.",
				"link-label": "View all events",
				"link-to": "/events"
			}, null, _parent));
			if (unref(shownEvents).length) {
				_push(`<div class="grid items-stretch gap-6 md:grid-cols-2"><!--[-->`);
				ssrRenderList(unref(shownEvents), (event) => {
					_push(ssrRenderComponent(EventCard_default, {
						key: event.id,
						event
					}, null, _parent));
				});
				_push(`<!--]--></div>`);
			} else _push(`<div class="rounded-2xl border border-dashed border-ink-200 bg-ink-50 py-14 text-center"><i class="far fa-calendar-times text-3xl text-ink-300"></i><p class="mt-3 font-semibold text-ink-800">No upcoming events right now</p><p class="mt-1 text-sm text-ink-500">Please check back soon.</p></div>`);
			_push(`</div></section>`);
		};
	}
});
// app/components/home/EventsSection.vue
var _sfc_setup$7 = EventsSection_vue_vue_type_script_setup_true_lang_default.setup;
EventsSection_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/home/EventsSection.vue");
	return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
var EventsSection_default = Object.assign(EventsSection_vue_vue_type_script_setup_true_lang_default, { __name: "HomeEventsSection" });
// app/components/home/ResearchSection.vue?vue&type=script&setup=true&lang.ts
var ResearchSection_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "ResearchSection",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const researchStore = useResearchStore();
		[__temp, __restore] = withAsyncContext(async () => useAsyncData("published-researches", async () => {
			return await researchStore.fetchPublishedResearches(6) ?? [];
		})), await __temp, __restore();
		const { researches, loading } = (0, composables_exports.storeToRefs)(researchStore);
		const initial = (name) => (name || "?").trim().charAt(0).toUpperCase();
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "bg-white py-20" }, _attrs))}><div class="wrap">`);
			_push(ssrRenderComponent(SectionHead_default, {
				eyebrow: "Knowledge",
				title: "Published Research",
				subtitle: "Explore our collection of verified and published research.",
				"link-label": "View all researches",
				"link-to": "/researches/published"
			}, null, _parent));
			if (unref(loading)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (unref(researches).length > 0) {
				_push(`<div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3"><!--[-->`);
				ssrRenderList(unref(researches), (research) => {
					_push(ssrRenderNuxtLink(NuxtLink, {
						key: research.id,
						to: `/researches/${research.id}/public-show`,
						class: "group flex flex-col rounded-2xl border border-ink-100 bg-white p-6 transition-all hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-ink-900/5"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(`<div class="flex items-center gap-3"${_scopeId}>`);
								if (research.member?.user?.photo) _push(`<img${ssrRenderAttr("src", research.member.user.photo)} alt="" class="size-11 rounded-full border border-ink-100 object-cover"${_scopeId}>`);
								else _push(`<span class="flex size-11 items-center justify-center rounded-full bg-brand-50 font-bold text-brand-700"${_scopeId}>${ssrInterpolate(initial(research.member?.user?.name))}</span>`);
								_push(`<div class="min-w-0"${_scopeId}><h4 class="truncate text-sm font-bold text-ink-950"${_scopeId}>${ssrInterpolate(research.member?.user?.name || "Unknown Author")}</h4><p class="truncate text-xs text-ink-500"${_scopeId}>${ssrInterpolate(research.member?.user?.designation || "Unknown Designation")}</p></div></div><h3 class="mt-5 line-clamp-2 text-lg font-bold leading-snug text-ink-950 transition-colors group-hover:text-brand-700"${_scopeId}>${ssrInterpolate(research.title)}</h3><p class="mt-2 line-clamp-3 grow text-sm leading-relaxed text-ink-600"${_scopeId}>${ssrInterpolate(research.description)}</p><span class="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700"${_scopeId}> View details <i class="far fa-arrow-right text-xs transition-transform group-hover:translate-x-1"${_scopeId}></i></span>`);
							} else return [
								createVNode("div", { class: "flex items-center gap-3" }, [research.member?.user?.photo ? (openBlock(), createBlock("img", {
									key: 0,
									src: research.member.user.photo,
									alt: "",
									class: "size-11 rounded-full border border-ink-100 object-cover"
								}, null, 8, ["src"])) : (openBlock(), createBlock("span", {
									key: 1,
									class: "flex size-11 items-center justify-center rounded-full bg-brand-50 font-bold text-brand-700"
								}, toDisplayString(initial(research.member?.user?.name)), 1)), createVNode("div", { class: "min-w-0" }, [createVNode("h4", { class: "truncate text-sm font-bold text-ink-950" }, toDisplayString(research.member?.user?.name || "Unknown Author"), 1), createVNode("p", { class: "truncate text-xs text-ink-500" }, toDisplayString(research.member?.user?.designation || "Unknown Designation"), 1)])]),
								createVNode("h3", { class: "mt-5 line-clamp-2 text-lg font-bold leading-snug text-ink-950 transition-colors group-hover:text-brand-700" }, toDisplayString(research.title), 1),
								createVNode("p", { class: "mt-2 line-clamp-3 grow text-sm leading-relaxed text-ink-600" }, toDisplayString(research.description), 1),
								createVNode("span", { class: "mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700" }, [createTextVNode(" View details "), createVNode("i", { class: "far fa-arrow-right text-xs transition-transform group-hover:translate-x-1" })])
							];
						}),
						_: 2
					}, _parent));
				});
				_push(`<!--]--></div>`);
			} else _push(`<div class="rounded-2xl border border-dashed border-ink-200 bg-white py-14 text-center"><i class="far fa-flask text-3xl text-ink-300"></i><h3 class="mt-3 font-semibold text-ink-800">No research found</h3><p class="mt-1 text-sm text-ink-500"> There are currently no published researches available. </p></div>`);
			_push(`</div></section>`);
		};
	}
});
// app/components/home/ResearchSection.vue
var _sfc_setup$6 = ResearchSection_vue_vue_type_script_setup_true_lang_default.setup;
ResearchSection_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/home/ResearchSection.vue");
	return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
var ResearchSection_default = Object.assign(ResearchSection_vue_vue_type_script_setup_true_lang_default, { __name: "HomeResearchSection" });
// app/components/home/MembershipCta.vue?vue&type=script&setup=true&lang.ts
var MembershipCta_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "MembershipCta",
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
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "py-20" }, _attrs))}><div class="wrap"><div class="relative overflow-hidden rounded-3xl bg-ink-900 px-6 py-12 text-white md:px-12 md:py-16"><div class="absolute -right-24 -top-24 size-96 rounded-full bg-brand-600/25 blur-3xl"></div><div class="absolute -bottom-32 -left-20 size-96 rounded-full bg-ink-500/25 blur-3xl"></div><div class="relative grid items-center gap-12 lg:grid-cols-12"><div class="lg:col-span-7">`);
			_push(ssrRenderComponent(SectionHead_default, {
				dark: "",
				eyebrow: "Membership",
				title: "Become a BSPMR Member",
				subtitle: "Join the Bangladesh Society of Physical Medicine and Rehabilitation today and connect with a dynamic community of medical professionals dedicated to advancing rehabilitation science across the nation.",
				class: "!mb-8"
			}, null, _parent));
			_push(`<ul class="grid gap-3 sm:grid-cols-2"><!--[-->`);
			ssrRenderList(benefits, (b) => {
				_push(`<li class="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-4"><span class="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-600/90 text-sm"><i class="${ssrRenderClass(["far", b.icon])}"></i></span><span class="text-sm leading-snug text-ink-100">${ssrInterpolate(b.text)}</span></li>`);
			});
			_push(`<!--]--></ul><button type="button" class="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-600/30 transition-colors hover:bg-brand-700"> Apply for Membership <i class="far fa-arrow-right text-xs"></i></button></div><div class="hidden lg:col-span-5 lg:flex lg:justify-center"><div class="relative"><div class="absolute inset-0 -m-6 rounded-full border border-white/10"></div><div class="absolute inset-0 -m-12 rounded-full border border-white/5"></div><img${ssrRenderAttr("src", _virtual_public__2Flogo_default)} alt="Join BSPMR" class="relative size-72 rounded-full shadow-2xl ring-8 ring-white/10"></div></div></div></div></div>`);
			_push(ssrRenderComponent(_sfc_main, {
				isOpen: unref(isAuthModalOpen),
				target: "/my-membership",
				onClose: ($event) => isAuthModalOpen.value = false
			}, null, _parent));
			_push(`</section>`);
		};
	}
});
// app/components/home/MembershipCta.vue
var _sfc_setup$5 = MembershipCta_vue_vue_type_script_setup_true_lang_default.setup;
MembershipCta_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/home/MembershipCta.vue");
	return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
var MembershipCta_default = Object.assign(MembershipCta_vue_vue_type_script_setup_true_lang_default, { __name: "HomeMembershipCta" });
// app/components/home/FindPhysiatrist.vue?vue&type=script&setup=true&lang.ts
var selectClass = "w-full rounded-xl border border-ink-200 bg-ink-50 px-4 py-3 text-sm text-ink-900 transition focus:border-brand-500 focus:outline-hidden focus:ring-4 focus:ring-brand-100 disabled:cursor-not-allowed disabled:bg-ink-50 disabled:text-ink-300";
var FindPhysiatrist_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "FindPhysiatrist",
	__ssrInlineRender: true,
	setup(__props) {
		const chamberStore = useChamberStore();
		const addressStore = useAddressStore();
		const filters = ref({
			division_id: void 0,
			district_id: void 0,
			area_id: void 0
		});
		const searched = ref(false);
		watch(() => filters.value.division_id, (newVal) => {
			if (newVal) {
				addressStore.fetchDistricts(newVal);
				filters.value.district_id = void 0;
				filters.value.area_id = void 0;
			} else {
				addressStore.districts = [];
				addressStore.areas = [];
			}
		});
		watch(() => filters.value.district_id, (newVal) => {
			if (newVal) {
				addressStore.fetchAreas(newVal);
				filters.value.area_id = void 0;
			} else addressStore.areas = [];
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "py-20" }, _attrs))}><div class="wrap">`);
			_push(ssrRenderComponent(SectionHead_default, {
				center: "",
				eyebrow: "Directory",
				title: "Find a Physiatrist",
				subtitle: "Search for physiatrists by location."
			}, null, _parent));
			_push(`<div class="mx-auto max-w-5xl rounded-3xl border border-ink-100 bg-white p-5 shadow-xl shadow-ink-900/5 md:p-8"><div class="grid gap-4 md:grid-cols-3"><div><label for="division" class="mb-1.5 block text-sm font-semibold text-ink-800">Division</label><select id="division" class="${ssrRenderClass(selectClass)}"><option${ssrRenderAttr("value", void 0)}${includeBooleanAttr(Array.isArray(unref(filters).division_id) ? ssrLooseContain(unref(filters).division_id, void 0) : ssrLooseEqual(unref(filters).division_id, void 0)) ? " selected" : ""}>Select Division</option><!--[-->`);
			ssrRenderList(unref(addressStore).divisions, (d) => {
				_push(`<option${ssrRenderAttr("value", d.id)}${includeBooleanAttr(Array.isArray(unref(filters).division_id) ? ssrLooseContain(unref(filters).division_id, d.id) : ssrLooseEqual(unref(filters).division_id, d.id)) ? " selected" : ""}>${ssrInterpolate(d.name)}</option>`);
			});
			_push(`<!--]--></select></div><div><label for="district" class="mb-1.5 block text-sm font-semibold text-ink-800">District</label><select id="district"${includeBooleanAttr(!unref(filters).division_id || unref(addressStore).loading) ? " disabled" : ""} class="${ssrRenderClass(selectClass)}"><option${ssrRenderAttr("value", void 0)}${includeBooleanAttr(Array.isArray(unref(filters).district_id) ? ssrLooseContain(unref(filters).district_id, void 0) : ssrLooseEqual(unref(filters).district_id, void 0)) ? " selected" : ""}>Select District</option><!--[-->`);
			ssrRenderList(unref(addressStore).districts, (d) => {
				_push(`<option${ssrRenderAttr("value", d.id)}${includeBooleanAttr(Array.isArray(unref(filters).district_id) ? ssrLooseContain(unref(filters).district_id, d.id) : ssrLooseEqual(unref(filters).district_id, d.id)) ? " selected" : ""}>${ssrInterpolate(d.name)}</option>`);
			});
			_push(`<!--]--></select></div><div><label for="area" class="mb-1.5 block text-sm font-semibold text-ink-800">Area</label><select id="area"${includeBooleanAttr(!unref(filters).district_id || unref(addressStore).loading) ? " disabled" : ""} class="${ssrRenderClass(selectClass)}"><option${ssrRenderAttr("value", void 0)}${includeBooleanAttr(Array.isArray(unref(filters).area_id) ? ssrLooseContain(unref(filters).area_id, void 0) : ssrLooseEqual(unref(filters).area_id, void 0)) ? " selected" : ""}>Select Area</option><!--[-->`);
			ssrRenderList(unref(addressStore).areas, (a) => {
				_push(`<option${ssrRenderAttr("value", a.id)}${includeBooleanAttr(Array.isArray(unref(filters).area_id) ? ssrLooseContain(unref(filters).area_id, a.id) : ssrLooseEqual(unref(filters).area_id, a.id)) ? " selected" : ""}>${ssrInterpolate(a.name)}</option>`);
			});
			_push(`<!--]--></select></div></div><div class="mt-6 flex justify-end gap-3"><button type="button" class="rounded-full border border-ink-200 bg-white px-5 py-2.5 text-sm font-semibold text-ink-700 transition-colors hover:bg-ink-100"> Clear </button><button type="button"${includeBooleanAttr(unref(chamberStore).loading) ? " disabled" : ""} class="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60">`);
			if (unref(chamberStore).loading) _push(`<!--[--><i class="fas fa-spinner fa-spin"></i> Searching... <!--]-->`);
			else _push(`<!--[--><i class="far fa-search text-xs"></i> Search <!--]-->`);
			_push(`</button></div></div>`);
			if (unref(chamberStore).error) _push(`<div class="mx-auto mt-6 flex max-w-5xl items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"><i class="far fa-exclamation-circle text-red-500"></i> ${ssrInterpolate(unref(chamberStore).error)}</div>`);
			else _push(`<!---->`);
			if (unref(chamberStore).chambers.length > 0) {
				_push(`<div class="mt-10"><div class="mb-5 flex items-center justify-between"><h3 class="text-xl font-bold text-ink-950">Search Results</h3><span class="text-sm text-ink-500">${ssrInterpolate(unref(chamberStore).chambers.length)} results found</span></div><div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3"><!--[-->`);
				ssrRenderList(unref(chamberStore).chambers, (chamber) => {
					_push(`<article class="rounded-2xl border border-ink-100 bg-white p-6 transition-shadow hover:shadow-lg hover:shadow-ink-900/5">`);
					if (chamber.doctor) {
						_push(`<div class="flex items-center gap-4">`);
						if (chamber.doctor.photo) _push(`<img${ssrRenderAttr("src", chamber.doctor.photo)} alt="Doctor Photo" class="size-14 rounded-full border border-ink-100 object-cover">`);
						else _push(`<!---->`);
						_push(`<div class="min-w-0"><h4 class="font-bold text-ink-950">${ssrInterpolate(chamber.doctor.name)}</h4><p class="text-sm text-ink-600">${ssrInterpolate(chamber.doctor.designation)}</p><p class="text-sm text-ink-500">${ssrInterpolate(chamber.doctor.institute)}</p></div></div>`);
					} else _push(`<!---->`);
					_push(`<div class="mt-5 space-y-3 border-t border-ink-100 pt-5 text-sm text-ink-700"><p class="text-xs font-bold uppercase tracking-wider text-brand-600">Chamber details</p>`);
					if (chamber.chamber_name) _push(`<p class="flex gap-3"><i class="far fa-hospital mt-0.5 w-4 text-ink-400"></i>${ssrInterpolate(chamber.chamber_name)}</p>`);
					else _push(`<!---->`);
					if (chamber.institute) _push(`<p class="flex gap-3"><i class="far fa-hospital mt-0.5 w-4 text-ink-400"></i>${ssrInterpolate(chamber.institute)}</p>`);
					else _push(`<!---->`);
					_push(`<p class="flex gap-3"><i class="far fa-clock mt-0.5 w-4 text-ink-400"></i> ${ssrInterpolate(chamber.schedule || "Schedule not available")}</p><p class="flex gap-3"><i class="far fa-phone-alt mt-0.5 w-4 text-ink-400"></i> ${ssrInterpolate(chamber.serial_contact || "Contact not available")}</p><p class="flex gap-3"><i class="far fa-map-marker-alt mt-0.5 w-4 text-ink-400"></i> ${ssrInterpolate(chamber.division?.name || "N/A")} &gt; ${ssrInterpolate(chamber.district?.name || "N/A")} &gt; ${ssrInterpolate(chamber.area?.name || "N/A")}</p></div></article>`);
				});
				_push(`<!--]--></div></div>`);
			} else if (unref(searched) && !unref(chamberStore).loading && unref(chamberStore).chambers.length === 0) _push(`<div class="mx-auto mt-10 max-w-5xl rounded-2xl border border-dashed border-ink-200 bg-white py-12 text-center"><i class="far fa-search-location text-3xl text-ink-300"></i><h3 class="mt-3 font-semibold text-ink-900">No physiatrists found</h3><p class="mt-1 text-sm text-ink-500"> Try adjusting your search criteria or broaden your search </p><button type="button" class="mt-5 inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"><i class="far fa-times text-xs"></i> Clear filters </button></div>`);
			else _push(`<!---->`);
			_push(`</div></section>`);
		};
	}
});
// app/components/home/FindPhysiatrist.vue
var _sfc_setup$4 = FindPhysiatrist_vue_vue_type_script_setup_true_lang_default.setup;
FindPhysiatrist_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/home/FindPhysiatrist.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var FindPhysiatrist_default = Object.assign(FindPhysiatrist_vue_vue_type_script_setup_true_lang_default, { __name: "HomeFindPhysiatrist" });
// app/components/home/NoticesSection.vue?vue&type=script&setup=true&lang.ts
var NoticesSection_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "NoticesSection",
	__ssrInlineRender: true,
	setup(__props) {
		useNoticeStore();
		const { $swal } = useNuxtApp();
		const loading = ref(true);
		const publishedNotices = ref([]);
		const fmt = (d) => new Date(d).toLocaleDateString("en-GB");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "bg-white py-20" }, _attrs))}><div class="wrap">`);
			_push(ssrRenderComponent(SectionHead_default, {
				eyebrow: "Announcements",
				title: "Latest Notices",
				subtitle: "Important announcements and circulars from BSPMR.",
				"link-label": "See all notices",
				"link-to": "/notices"
			}, null, _parent));
			if (unref(loading)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else {
				_push(`<!--[-->`);
				if (unref(publishedNotices).length > 0) {
					_push(`<ul class="grid gap-6 md:grid-cols-2 lg:grid-cols-3"><!--[-->`);
					ssrRenderList(unref(publishedNotices), (notice) => {
						_push(`<li class="flex flex-col rounded-2xl border border-ink-100 bg-ink-50 p-6 transition-all hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-ink-900/5"><div class="flex items-center justify-between gap-3"><span class="flex size-11 items-center justify-center rounded-xl bg-white text-brand-600"><i class="far fa-bullhorn"></i></span><span class="text-xs font-semibold text-ink-600"><i class="far fa-calendar-alt mr-1"></i>${ssrInterpolate(fmt(notice.publish_date))}</span></div><p class="mt-4 line-clamp-2 grow text-lg font-bold leading-snug text-ink-900">${ssrInterpolate(notice.title)}</p><div class="mt-5 flex gap-2 border-t border-ink-100 pt-5">`);
						if (notice.file) _push(`<button type="button" class="inline-flex items-center gap-1.5 rounded-full bg-brand-600 px-4 py-2 text-xs font-bold text-white shadow-md shadow-brand-600/25 transition-colors hover:bg-brand-700"><i class="far fa-file-download"></i> Download </button>`);
						else _push(`<!---->`);
						_push(ssrRenderNuxtLink(NuxtLink, {
							to: `/notices/${notice.id}/show`,
							class: "inline-flex items-center gap-1.5 rounded-full border border-ink-200 bg-white px-4 py-2 text-xs font-bold text-ink-900 transition-colors hover:border-ink-900"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`<i class="far fa-eye"${_scopeId}></i> Details `);
								else return [createVNode("i", { class: "far fa-eye" }), createTextVNode(" Details ")];
							}),
							_: 2
						}, _parent));
						_push(`</div></li>`);
					});
					_push(`<!--]--></ul>`);
				} else _push(`<p class="rounded-2xl border border-dashed border-ink-200 bg-ink-50 py-10 text-center text-sm text-ink-600"> No published notices available. </p>`);
				_push(`<!--]-->`);
			}
			_push(`</div></section>`);
		};
	}
});
// app/components/home/NoticesSection.vue
var _sfc_setup$3 = NoticesSection_vue_vue_type_script_setup_true_lang_default.setup;
NoticesSection_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/home/NoticesSection.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var NoticesSection_default = Object.assign(NoticesSection_vue_vue_type_script_setup_true_lang_default, { __name: "HomeNoticesSection" });
// app/components/home/VideosSection.vue?vue&type=script&setup=true&lang.ts
var VideosSection_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "VideosSection",
	__ssrInlineRender: true,
	props: { count: { default: 2 } },
	setup(__props) {
		const videoStore = useVideoStore();
		const loading = ref(true);
		const selectedVideo = ref(null);
		const showModal = ref(false);
		const iframeLoading = ref(true);
		function extractYouTubeId(url) {
			try {
				const u = new URL(url);
				if (u.hostname.includes("youtube.com") && u.searchParams.get("v")) return u.searchParams.get("v");
				if (u.hostname === "youtu.be") return u.pathname.split("/")[1] ?? null;
				if (u.pathname.startsWith("/shorts/")) return u.pathname.split("/")[2] ?? null;
				if (u.pathname.startsWith("/embed/")) return u.pathname.split("/")[2] ?? null;
				const match = url.match(/[A-Za-z0-9_-]{11}/);
				return match ? match[0] : null;
			} catch {
				return null;
			}
		}
		function getYoutubeThumbnail(url) {
			const id = extractYouTubeId(url);
			return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : "https://via.placeholder.com/480x360?text=No+Thumbnail";
		}
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[-->`);
			if (unref(videoStore).videos.length > 0) {
				_push(`<section class="py-20"><div class="wrap">`);
				_push(ssrRenderComponent(SectionHead_default, {
					eyebrow: "Watch",
					title: "Latest Videos",
					subtitle: "Recent talks, workshops and highlights from BSPMR.",
					"link-label": "See all videos",
					"link-to": "/videos"
				}, null, _parent));
				if (unref(loading)) _push(ssrRenderComponent(common_default, null, null, _parent));
				else _push(`<!---->`);
				_push(`<div class="grid gap-6 md:grid-cols-2"><!--[-->`);
				ssrRenderList(unref(videoStore).videos, (video) => {
					_push(`<article class="group overflow-hidden rounded-2xl border border-ink-100 bg-white transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-ink-900/5"><button type="button" class="relative block w-full text-left"${ssrRenderAttr("aria-label", `Play ${video.title}`)}><img${ssrRenderAttr("src", video.thumbnail || getYoutubeThumbnail(video.link))}${ssrRenderAttr("alt", video.title)} class="aspect-video w-full object-cover"><span class="absolute inset-0 flex items-center justify-center bg-ink-950/30 transition-colors group-hover:bg-ink-950/40"><span class="flex size-16 items-center justify-center rounded-full bg-white text-brand-600 shadow-lg transition-transform group-hover:scale-110"><i class="fas fa-play ml-0.5 text-lg"></i></span></span></button><div class="p-5"><h3 class="line-clamp-2 text-lg font-bold leading-snug text-ink-900">${ssrInterpolate(video.title)}</h3></div></article>`);
				});
				_push(`<!--]--></div></div></section>`);
			} else _push(`<!---->`);
			ssrRenderTeleport(_push, (_push) => {
				if (unref(showModal)) {
					_push(`<div class="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/80 px-4 backdrop-blur-xs"><div class="relative aspect-video w-full max-w-3xl overflow-hidden rounded-2xl bg-black shadow-2xl"><button type="button" class="absolute right-3 top-3 z-20 flex size-10 items-center justify-center rounded-full bg-white/90 text-ink-900 hover:bg-white" aria-label="Close video"><i class="far fa-times"></i></button>`);
					if (unref(iframeLoading)) _push(`<div class="absolute inset-0 z-10 flex items-center justify-center text-white"><i class="fas fa-spinner fa-spin text-2xl"></i></div>`);
					else _push(`<!---->`);
					if (unref(selectedVideo)) _push(`<iframe class="size-full"${ssrRenderAttr("src", unref(selectedVideo).embedUrl)} frameborder="0" allowfullscreen></iframe>`);
					else _push(`<!---->`);
					_push(`</div></div>`);
				} else _push(`<!---->`);
			}, "body", false, _parent);
			_push(`<!--]-->`);
		};
	}
});
// app/components/home/VideosSection.vue
var _sfc_setup$2 = VideosSection_vue_vue_type_script_setup_true_lang_default.setup;
VideosSection_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/home/VideosSection.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var VideosSection_default = Object.assign(VideosSection_vue_vue_type_script_setup_true_lang_default, { __name: "HomeVideosSection" });
// app/components/home/AboutSection.vue?vue&type=script&setup=true&lang.ts
var AboutSection_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "AboutSection",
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
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "bg-white py-20" }, _attrs))} data-v-c9bb401a><div class="wrap" data-v-c9bb401a>`);
			_push(ssrRenderComponent(SectionHead_default, {
				center: "",
				eyebrow: "Who we are",
				title: "About BSPMR"
			}, null, _parent));
			_push(`<div class="mx-auto max-w-4xl" data-v-c9bb401a>`);
			if (unref(aboutUs)) {
				_push(`<div class="rounded-3xl border border-ink-100 bg-ink-50 p-6 md:p-10" data-v-c9bb401a><div class="rich-content whitespace-pre-line leading-relaxed text-ink-700" data-v-c9bb401a>${unref(aboutUs) ?? ""}</div>`);
				if (unref(managementDetails)) _push(`<div class="mt-8 border-t border-ink-100 pt-8" data-v-c9bb401a><h3 class="mb-3 text-xl font-bold text-ink-950" data-v-c9bb401a>Company and Management Details</h3><div class="rich-content whitespace-pre-line leading-relaxed text-ink-700" data-v-c9bb401a>${unref(managementDetails) ?? ""}</div></div>`);
				else _push(`<!---->`);
				_push(`</div>`);
			} else {
				_push(`<!--[--><div class="rounded-3xl border border-ink-100 bg-ink-50 p-6 text-lg leading-relaxed text-ink-700 md:p-10" data-v-c9bb401a><p data-v-c9bb401a> Established in <strong class="text-ink-950" data-v-c9bb401a>1995</strong>, the <strong class="text-ink-950" data-v-c9bb401a>Bangladesh Society of Physical Medicine and Rehabilitation (BSPMR)</strong> is the leading professional organization dedicated to advancing <strong class="text-ink-950" data-v-c9bb401a>Physical Medicine and Rehabilitation (PM&amp;R)</strong> in Bangladesh. As the primary body of PMR physicians, BSPMR is committed to promoting comprehensive, evidence-based, and patient-centered rehabilitation care. </p><p class="mt-5" data-v-c9bb401a> BSPMR unites specialists, academicians, researchers, and allied health professionals to enhance the quality of life for individuals with impairments, disabilities, and functional limitations. The society provides PMR-related medical education through various programs, including <span class="font-semibold text-brand-700" data-v-c9bb401a>CMEs, workshops, fellowships, and national conferences.</span></p><p class="mt-5" data-v-c9bb401a> BSPMR serves as a dynamic platform for knowledge sharing, professional development, advocacy, and collaborative research in rehabilitation medicine. It plays a crucial role in: </p><ul class="mt-4 space-y-3 text-base" data-v-c9bb401a><!--[-->`);
				ssrRenderList(significance, (s) => {
					_push(`<li class="flex gap-3" data-v-c9bb401a><i class="far fa-check-circle mt-1 text-brand-600" data-v-c9bb401a></i><span data-v-c9bb401a>${ssrInterpolate(s)}</span></li>`);
				});
				_push(`<!--]--></ul></div><div class="mt-6 grid gap-6 md:grid-cols-2" data-v-c9bb401a><div class="rounded-3xl border border-ink-100 bg-ink-50 p-6 md:p-8" data-v-c9bb401a><h3 class="text-xl font-bold text-ink-950" data-v-c9bb401a>Key Objectives</h3><ul class="mt-4 space-y-3 text-sm leading-relaxed text-ink-700" data-v-c9bb401a><!--[-->`);
				ssrRenderList(objectives, (o) => {
					_push(`<li class="flex gap-3" data-v-c9bb401a><i class="far fa-bullseye-arrow mt-0.5 text-brand-600" data-v-c9bb401a></i><span data-v-c9bb401a>${ssrInterpolate(o)}</span></li>`);
				});
				_push(`<!--]--></ul></div><div class="rounded-3xl border border-ink-100 bg-ink-50 p-6 md:p-8" data-v-c9bb401a><h3 class="text-xl font-bold text-ink-950" data-v-c9bb401a>Core Activities</h3><ul class="mt-4 space-y-3 text-sm leading-relaxed text-ink-700" data-v-c9bb401a><!--[-->`);
				ssrRenderList(activities, (a) => {
					_push(`<li class="flex gap-3" data-v-c9bb401a><i class="far fa-check mt-0.5 text-brand-600" data-v-c9bb401a></i><span data-v-c9bb401a>${ssrInterpolate(a)}</span></li>`);
				});
				_push(`<!--]--></ul></div></div><div class="mt-6 rounded-3xl bg-ink-950 p-6 text-center text-white md:p-10" data-v-c9bb401a><p class="text-lg leading-relaxed text-ink-100" data-v-c9bb401a> BSPMR is committed to building a healthier, more inclusive, and empowered society where individuals with physical challenges receive the care, respect, and opportunities they deserve. </p><p class="mt-3 font-semibold text-brand-300" data-v-c9bb401a> Join us in our mission to advance rehabilitation medicine in Bangladesh. </p></div><!--]-->`);
			}
			_push(`<div class="mt-8 flex justify-center" data-v-c9bb401a>`);
			_push(ssrRenderNuxtLink(NuxtLink, {
				to: "/join",
				class: "inline-flex items-center gap-2 rounded-full bg-ink-950 px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-600"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<i class="far fa-sign-in text-xs" data-v-c9bb401a${_scopeId}></i> Login `);
					else return [createVNode("i", { class: "far fa-sign-in text-xs" }), createTextVNode(" Login ")];
				}),
				_: 1
			}, _parent));
			_push(`</div></div></div></section>`);
		};
	}
});
// app/components/home/AboutSection.vue
var _sfc_setup$1 = AboutSection_vue_vue_type_script_setup_true_lang_default.setup;
AboutSection_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/home/AboutSection.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var AboutSection_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(AboutSection_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-c9bb401a"]]), { __name: "HomeAboutSection" });
// app/pages/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[-->`);
			_push(ssrRenderComponent(HeroBanner_default, null, null, _parent));
			_push(ssrRenderComponent(EventsSection_default, null, null, _parent));
			_push(ssrRenderComponent(ResearchSection_default, null, null, _parent));
			_push(ssrRenderComponent(MembershipCta_default, null, null, _parent));
			_push(ssrRenderComponent(FindPhysiatrist_default, null, null, _parent));
			_push(ssrRenderComponent(NoticesSection_default, null, null, _parent));
			_push(ssrRenderComponent(VideosSection_default, { count: 2 }, null, _parent));
			_push(ssrRenderComponent(AboutSection_default, null, null, _parent));
			_push(`<!--]-->`);
		};
	}
});
// app/pages/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var pages_default = index_vue_vue_type_script_setup_true_lang_default;

export { pages_default as default };
//# sourceMappingURL=pages-BjwdM5P-.mjs.map
