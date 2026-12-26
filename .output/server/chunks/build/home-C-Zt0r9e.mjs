import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { _ as _plugin_vue_export_helper_default, b as useRoute, N as NuxtLink, h as useRuntimeConfig, d as useAsyncData } from '../virtual/entry.mjs';
import { u as useAuthState } from './useAuthState-MHVa3w4j.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { _ as _virtual_public__2Flogo_80_default } from './_virtual_public-DqK29zmn.mjs';
import { _ as _sfc_main$1 } from './Modal-DCDXYNZr.mjs';
import { u as useSiteContentStore } from './site-content-DkZdwGcQ.mjs';
import { _ as _virtual_public__2Flogo_default } from './_virtual_public-C90oZgW0.mjs';
import { x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, a4 as ssrRenderSlot, v as defineComponent, I as watch, Z as ssrRenderAttr, u as unref, a7 as ssrRenderClass, y as withCtx, j as createVNode, a2 as createTextVNode, _ as ssrInterpolate, a3 as toDisplayString, aa as openBlock, ab as createBlock, N as createCommentVNode, D as ref, E as computed, w as withAsyncContext, X as useSSRContext } from '../_/vue.mjs';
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

// app/utils/navLinks.ts
var primaryNav = [
	{
		label: "Home",
		to: "/",
		match: "=/"
	},
	{
		label: "About",
		to: "/about"
	},
	{
		label: "Membership",
		to: "/membership",
		children: [
			{
				label: "Membership Info",
				to: "/membership",
				match: "=/membership"
			},
			{
				label: "Life Members",
				to: "/life-members"
			},
			{
				label: "General Members",
				to: "/general-members"
			}
		]
	},
	{
		label: "Events",
		to: "/events"
	},
	{
		label: "Journal",
		to: "/journal"
	},
	{
		label: "News",
		to: "/news"
	},
	{
		label: "Notices",
		to: "/notices"
	},
	{
		label: "Researches",
		to: "/researches/published",
		match: "/researches"
	},
	{
		label: "Find Physiatrist",
		to: "/find-physiatrist"
	}
];
var moreNav = [
	{
		label: "Academic Activities",
		to: "/academic-activities"
	},
	{
		label: "EC Committee",
		to: "/ec-committee"
	},
	{
		label: "Videos",
		to: "/videos"
	},
	{
		label: "Publications",
		to: "/publications"
	}
];
// app/components/layout/home/Header.vue?vue&type=script&setup=true&lang.ts
var Header_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Header",
	__ssrInlineRender: true,
	setup(__props) {
		const route = useRoute();
		const config = useRuntimeConfig();
		const { isAuthenticated} = useAuthState();
		const isAuthModalOpen = ref(false);
		const isDrawerOpen = ref(false);
		const scrolled = ref(false);
		const openMenu = ref(null);
		const isActive = (link) => {
			if (link.children?.some(isActive)) return true;
			if (link.match?.startsWith("=")) return route.path === link.match.slice(1);
			return route.path.startsWith(link.match ?? link.to);
		};
		const moreActive = computed(() => moreNav.some(isActive));
		watch(() => route.fullPath, () => {
			isDrawerOpen.value = false;
			openMenu.value = null;
		});
		watch(isDrawerOpen, (open) => {});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[--><div class="bg-ink-950 text-white print:hidden" data-v-8d7be136><div class="wrap flex h-9 items-center justify-between text-xs font-semibold" data-v-8d7be136><span class="flex items-center gap-2 text-ink-100" data-v-8d7be136><i class="far fa-calendar-alt text-brand-400" data-v-8d7be136></i> Serving PM&amp;R since 1995 </span><a${ssrRenderAttr("href", String(unref(config).public.conferenceUrl))} target="_blank" rel="noopener" class="flex items-center gap-1.5 hover:text-brand-300" data-v-8d7be136> BSPMRCON Conference <i class="far fa-external-link text-[10px]" data-v-8d7be136></i></a></div></div><header class="${ssrRenderClass(["sticky top-0 z-40 border-b bg-white transition-shadow print:hidden", unref(scrolled) ? "border-ink-100 shadow-md shadow-ink-900/5" : "border-ink-100"])}" data-v-8d7be136><div class="wrap flex h-16 items-center justify-between gap-4 lg:h-[72px]" data-v-8d7be136>`);
			_push(ssrRenderNuxtLink(NuxtLink, {
				to: "/",
				class: "flex min-w-0 items-center gap-3"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<img${ssrRenderAttr("src", _virtual_public__2Flogo_80_default)} alt="BSPMR logo" class="size-11 shrink-0 rounded-full lg:size-12" data-v-8d7be136${_scopeId}><span class="min-w-0 leading-tight" data-v-8d7be136${_scopeId}><span class="block font-[family-name:var(--font-heading)] text-lg font-extrabold tracking-tight text-ink-900" data-v-8d7be136${_scopeId}> BSPMR </span><span class="block truncate text-[11px] font-medium text-ink-600" data-v-8d7be136${_scopeId}> Bangladesh Society of Physical Medicine &amp; Rehabilitation </span></span>`);
					else return [createVNode("img", {
						src: _virtual_public__2Flogo_80_default,
						alt: "BSPMR logo",
						class: "size-11 shrink-0 rounded-full lg:size-12"
					}), createVNode("span", { class: "min-w-0 leading-tight" }, [createVNode("span", { class: "block font-[family-name:var(--font-heading)] text-lg font-extrabold tracking-tight text-ink-900" }, " BSPMR "), createVNode("span", { class: "block truncate text-[11px] font-medium text-ink-600" }, " Bangladesh Society of Physical Medicine & Rehabilitation ")])];
				}),
				_: 1
			}, _parent));
			_push(`<div class="flex items-center gap-2" data-v-8d7be136>`);
			if (unref(isAuthenticated)) _push(ssrRenderNuxtLink(NuxtLink, {
				to: "/dashboard",
				class: "inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-brand-600/25 transition-colors hover:bg-brand-700"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(` Dashboard <i class="far fa-arrow-right text-xs" data-v-8d7be136${_scopeId}></i>`);
					else return [createTextVNode(" Dashboard "), createVNode("i", { class: "far fa-arrow-right text-xs" })];
				}),
				_: 1
			}, _parent));
			else _push(`<button type="button" class="inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-brand-600/25 transition-colors hover:bg-brand-700" data-v-8d7be136> Login <i class="far fa-arrow-right text-xs" data-v-8d7be136></i></button>`);
			_push(`<button type="button" class="flex size-10 items-center justify-center rounded-full text-ink-900 hover:bg-ink-50 lg:hidden" aria-label="Open menu" data-v-8d7be136><i class="far fa-bars text-xl" data-v-8d7be136></i></button></div></div><nav class="hidden border-t border-ink-100 lg:block" data-v-8d7be136><div class="wrap flex items-center justify-center gap-7" data-v-8d7be136><!--[-->`);
			ssrRenderList("primaryNav" in _ctx ? _ctx.primaryNav : unref(primaryNav), (link) => {
				_push(`<!--[-->`);
				if (link.children) {
					_push(`<div data-nav-dropdown class="relative" data-v-8d7be136><button type="button"${ssrRenderAttr("aria-expanded", unref(openMenu) === link.to)} class="${ssrRenderClass(["relative flex items-center gap-1.5 py-3 text-[13px] font-bold transition-colors", isActive(link) || unref(openMenu) === link.to ? "text-brand-600" : "text-ink-900 hover:text-brand-600"])}" data-v-8d7be136>${ssrInterpolate(link.label)} <i class="${ssrRenderClass(["far fa-chevron-down text-[9px] transition-transform", unref(openMenu) === link.to ? "rotate-180" : ""])}" data-v-8d7be136></i>`);
					if (isActive(link)) _push(`<span class="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-brand-600" data-v-8d7be136></span>`);
					else _push(`<!---->`);
					_push(`</button>`);
					if (unref(openMenu) === link.to) {
						_push(`<div class="absolute left-0 top-full z-10 mt-1 w-56 overflow-hidden rounded-2xl border border-ink-100 bg-white p-1.5 shadow-xl shadow-ink-900/10" data-v-8d7be136><!--[-->`);
						ssrRenderList(link.children, (child) => {
							_push(ssrRenderNuxtLink(NuxtLink, {
								key: child.to,
								to: child.to,
								class: ["block rounded-xl px-3 py-2 text-[13px] font-bold transition-colors", isActive(child) ? "bg-brand-50 text-brand-700" : "text-ink-900 hover:bg-ink-50 hover:text-brand-600"]
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(`${ssrInterpolate(child.label)}`);
									else return [createTextVNode(toDisplayString(child.label), 1)];
								}),
								_: 2
							}, _parent));
						});
						_push(`<!--]--></div>`);
					} else _push(`<!---->`);
					_push(`</div>`);
				} else _push(ssrRenderNuxtLink(NuxtLink, {
					to: link.to,
					class: ["relative py-3 text-[13px] font-bold transition-colors", isActive(link) ? "text-brand-600" : "text-ink-900 hover:text-brand-600"]
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(`${ssrInterpolate(link.label)} `);
							if (isActive(link)) _push(`<span class="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-brand-600" data-v-8d7be136${_scopeId}></span>`);
							else _push(`<!---->`);
						} else return [createTextVNode(toDisplayString(link.label) + " ", 1), isActive(link) ? (openBlock(), createBlock("span", {
							key: 0,
							class: "absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-brand-600"
						})) : createCommentVNode("", true)];
					}),
					_: 2
				}, _parent));
				_push(`<!--]-->`);
			});
			_push(`<!--]--><div data-nav-dropdown class="relative" data-v-8d7be136><button type="button"${ssrRenderAttr("aria-expanded", unref(openMenu) === "more")} class="${ssrRenderClass(["relative flex items-center gap-1.5 py-3 text-[13px] font-bold transition-colors", unref(moreActive) || unref(openMenu) === "more" ? "text-brand-600" : "text-ink-900 hover:text-brand-600"])}" data-v-8d7be136> More <i class="${ssrRenderClass(["far fa-chevron-down text-[9px] transition-transform", unref(openMenu) === "more" ? "rotate-180" : ""])}" data-v-8d7be136></i>`);
			if (unref(moreActive)) _push(`<span class="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-brand-600" data-v-8d7be136></span>`);
			else _push(`<!---->`);
			_push(`</button>`);
			if (unref(openMenu) === "more") {
				_push(`<div class="absolute right-0 top-full z-10 mt-1 w-60 overflow-hidden rounded-2xl border border-ink-100 bg-white p-1.5 shadow-xl shadow-ink-900/10" data-v-8d7be136><!--[-->`);
				ssrRenderList("moreNav" in _ctx ? _ctx.moreNav : unref(moreNav), (link) => {
					_push(ssrRenderNuxtLink(NuxtLink, {
						key: link.to,
						to: link.to,
						class: ["block rounded-xl px-3 py-2 text-[13px] font-bold transition-colors", isActive(link) ? "bg-brand-50 text-brand-700" : "text-ink-900 hover:bg-ink-50 hover:text-brand-600"]
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`${ssrInterpolate(link.label)}`);
							else return [createTextVNode(toDisplayString(link.label), 1)];
						}),
						_: 2
					}, _parent));
				});
				_push(`<!--]--></div>`);
			} else _push(`<!---->`);
			_push(`</div></div></nav></header>`);
			if (unref(isDrawerOpen)) {
				_push(`<div class="fixed inset-0 z-50 lg:hidden" data-v-8d7be136><div class="absolute inset-0 bg-ink-950/60 backdrop-blur-xs" data-v-8d7be136></div><aside class="absolute inset-y-0 right-0 flex w-80 max-w-[85vw] flex-col bg-white shadow-2xl" data-v-8d7be136><div class="flex h-16 items-center justify-between border-b border-ink-100 px-5" data-v-8d7be136><span class="font-[family-name:var(--font-heading)] text-lg font-extrabold text-ink-900" data-v-8d7be136>Menu</span><button type="button" class="flex size-10 items-center justify-center rounded-full hover:bg-ink-50" aria-label="Close menu" data-v-8d7be136><i class="far fa-times text-xl" data-v-8d7be136></i></button></div><nav class="flex-1 space-y-1 overflow-y-auto p-3" data-v-8d7be136><!--[-->`);
				ssrRenderList([..."primaryNav" in _ctx ? _ctx.primaryNav : unref(primaryNav), ..."moreNav" in _ctx ? _ctx.moreNav : unref(moreNav)], (link) => {
					_push(`<!--[-->`);
					if (link.children) {
						_push(`<!--[--><p class="px-4 pb-1 pt-3 text-[11px] font-bold uppercase tracking-wider text-brand-600" data-v-8d7be136>${ssrInterpolate(link.label)}</p><!--[-->`);
						ssrRenderList(link.children, (child) => {
							_push(ssrRenderNuxtLink(NuxtLink, {
								key: child.to,
								to: child.to,
								class: ["block rounded-xl py-3 pl-7 pr-4 text-sm font-bold", isActive(child) ? "bg-brand-50 text-brand-700" : "text-ink-900 hover:bg-ink-50"]
							}, {
								default: withCtx((_, _push, _parent, _scopeId) => {
									if (_push) _push(`${ssrInterpolate(child.label)}`);
									else return [createTextVNode(toDisplayString(child.label), 1)];
								}),
								_: 2
							}, _parent));
						});
						_push(`<!--]--><!--]-->`);
					} else _push(ssrRenderNuxtLink(NuxtLink, {
						to: link.to,
						class: ["block rounded-xl px-4 py-3 text-sm font-bold", isActive(link) ? "bg-brand-50 text-brand-700" : "text-ink-900 hover:bg-ink-50"]
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) _push(`${ssrInterpolate(link.label)}`);
							else return [createTextVNode(toDisplayString(link.label), 1)];
						}),
						_: 2
					}, _parent));
					_push(`<!--]-->`);
				});
				_push(`<!--]--></nav><div class="border-t border-ink-100 p-4" data-v-8d7be136>`);
				if (unref(isAuthenticated)) _push(ssrRenderNuxtLink(NuxtLink, {
					to: "/dashboard",
					class: "block rounded-full bg-brand-600 px-4 py-3 text-center text-sm font-bold text-white"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(` Dashboard `);
						else return [createTextVNode(" Dashboard ")];
					}),
					_: 1
				}, _parent));
				else _push(`<button type="button" class="block w-full rounded-full bg-brand-600 px-4 py-3 text-center text-sm font-bold text-white" data-v-8d7be136> Login </button>`);
				_push(`</div></aside></div>`);
			} else _push(`<!---->`);
			_push(ssrRenderComponent(_sfc_main$1, {
				isOpen: unref(isAuthModalOpen),
				onClose: ($event) => isAuthModalOpen.value = false
			}, null, _parent));
			_push(`<!--]-->`);
		};
	}
});
// app/components/layout/home/Header.vue
var _sfc_setup$2 = Header_vue_vue_type_script_setup_true_lang_default.setup;
Header_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/layout/home/Header.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var Header_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(Header_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-8d7be136"]]), { __name: "LayoutHomeHeader" });
// app/components/layout/home/Footer.vue?vue&type=script&setup=true&lang.ts
var Footer_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Footer",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const currentYear = (/* @__PURE__ */ new Date()).getFullYear();
		const route = useRoute();
		const siteContentStore = useSiteContentStore();
		const { data: siteContent } = ([__temp, __restore] = withAsyncContext(() => useAsyncData("footer-site-content", () => siteContentStore.fetchSiteContent())), __temp = await __temp, __restore(), __temp);
		const phone = computed(() => siteContent.value?.phone_number || "01958060780");
		const whatsappPhone = computed(() => {
			const digits = String(phone.value).replace(/\D/g, "");
			return digits.startsWith("880") ? digits : `88${digits}`;
		});
		const email = computed(() => {
			if (route.path === "/journal" || route.path.startsWith("/journal/")) return "journalbspmr@gmail.com";
			return siteContent.value?.email || "bspmrcon@gmail.com";
		});
		const fbLink = computed(() => siteContent.value?.fb_link || "https://www.facebook.com/groups/1585757698700992/");
		const ytLink = computed(() => siteContent.value?.yt_link || "https://www.youtube.com");
		const quickLinks = [
			{
				label: "Home",
				to: "/"
			},
			{
				label: "Articles",
				to: "/articles/published"
			},
			{
				label: "Events",
				to: "/events"
			},
			{
				label: "Contact Us",
				to: "/contact"
			}
		];
		const companyLinks = [
			{
				label: "Privacy Policy",
				to: "/privacy"
			},
			{
				label: "Terms & Conditions",
				to: "/terms"
			},
			{
				label: "Return & Refund Policy",
				to: "/return-refund-policy"
			}
		];
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<footer${ssrRenderAttrs(mergeProps({ class: "border-t-4 border-brand-600 bg-ink-950 text-ink-200" }, _attrs))}><div class="wrap grid gap-10 py-14 md:grid-cols-12"><div class="md:col-span-5"><div class="flex items-center gap-3"><img${ssrRenderAttr("src", _virtual_public__2Flogo_default)} alt="BSPMR logo" class="size-12 rounded-full"><div class="leading-tight"><p class="text-xl font-extrabold text-white">BSPMR</p><p class="text-xs text-ink-300">Established 1995</p></div></div><p class="mt-4 max-w-sm text-sm leading-relaxed text-ink-300"> Bangladesh Society of Physical Medicine and Rehabilitation, the national body of PM&amp;R physicians. </p><p class="mt-4 flex max-w-sm gap-2 text-sm text-ink-300"><i class="far fa-map-marker-alt mt-1 text-brand-400"></i><span> Room:130, Block: C, Bangladesh Medical University, Shahbag, Dhaka-1000 </span></p><div class="mt-5 flex gap-3"><a${ssrRenderAttr("href", unref(fbLink))} target="_blank" rel="noopener" aria-label="Facebook" class="flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-brand-600"><i class="fab fa-facebook-f"></i></a><a${ssrRenderAttr("href", unref(ytLink))} target="_blank" rel="noopener" aria-label="YouTube" class="flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-brand-600"><i class="fab fa-youtube"></i></a></div></div><div class="md:col-span-2"><h4 class="text-sm font-bold uppercase tracking-wider text-white">Quick Links</h4><ul class="mt-4 space-y-2.5 text-sm"><!--[-->`);
			ssrRenderList(quickLinks, (l) => {
				_push(`<li>`);
				_push(ssrRenderNuxtLink(NuxtLink, {
					to: l.to,
					class: "text-ink-300 transition-colors hover:text-white"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`${ssrInterpolate(l.label)}`);
						else return [createTextVNode(toDisplayString(l.label), 1)];
					}),
					_: 2
				}, _parent));
				_push(`</li>`);
			});
			_push(`<!--]--></ul></div><div class="md:col-span-2"><h4 class="text-sm font-bold uppercase tracking-wider text-white">Company</h4><ul class="mt-4 space-y-2.5 text-sm"><!--[-->`);
			ssrRenderList(companyLinks, (l) => {
				_push(`<li>`);
				_push(ssrRenderNuxtLink(NuxtLink, {
					to: l.to,
					class: "text-ink-300 transition-colors hover:text-white"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`${ssrInterpolate(l.label)}`);
						else return [createTextVNode(toDisplayString(l.label), 1)];
					}),
					_: 2
				}, _parent));
				_push(`</li>`);
			});
			_push(`<!--]--></ul></div><div class="md:col-span-3"><h4 class="text-sm font-bold uppercase tracking-wider text-white">Contact</h4><ul class="mt-4 space-y-3 text-sm"><li><a${ssrRenderAttr("href", `tel:${unref(phone)}`)} class="flex items-center gap-3 text-ink-300 transition-colors hover:text-white"><i class="far fa-phone-alt w-4 text-brand-400"></i>${ssrInterpolate(unref(phone))}</a></li><li><a${ssrRenderAttr("href", `https://wa.me/${unref(whatsappPhone)}`)} target="_blank" rel="noopener" class="flex items-center gap-3 text-ink-300 transition-colors hover:text-white"><i class="fab fa-whatsapp w-4 text-brand-400"></i>${ssrInterpolate(unref(phone))}</a></li><li><a${ssrRenderAttr("href", `mailto:${unref(email)}`)} class="flex items-center gap-3 break-all text-ink-300 transition-colors hover:text-white"><i class="far fa-envelope w-4 text-brand-400"></i>${ssrInterpolate(unref(email))}</a></li></ul></div></div><div class="border-t border-white/10"><div class="wrap py-6"><div class="rounded-xl bg-white p-3"><img class="mx-auto md:hidden" src="https://securepay.sslcommerz.com/public/image/SSLCommerz-Pay-With-logo-All-Size-04.png" alt="Mobile Payment Logo"><img class="mx-auto hidden md:block" src="https://securepay.sslcommerz.com/public/image/SSLCommerz-Pay-With-logo-All-Size-01.png" alt="Desktop Payment Logo"></div></div></div><div class="border-t border-white/10 bg-black/20"><div class="wrap flex flex-col items-center justify-between gap-2 py-4 text-xs text-ink-300 md:flex-row"><p>© ${ssrInterpolate(unref(currentYear))} bspmr.org. All rights reserved.</p><p> Developed by <a href="https://medigeneit.com" target="_blank" rel="noopener" class="font-semibold text-white hover:underline">Medigene IT</a></p><a href="tel:+8801714109492">Helpline: <strong class="text-white">01714-109492</strong></a></div></div></footer>`);
		};
	}
});
// app/components/layout/home/Footer.vue
var _sfc_setup$1 = Footer_vue_vue_type_script_setup_true_lang_default.setup;
Footer_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/layout/home/Footer.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var Footer_default = Object.assign(Footer_vue_vue_type_script_setup_true_lang_default, { __name: "LayoutHomeFooter" });
// app/layouts/home.vue
var _sfc_main = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
	_push(`<div${ssrRenderAttrs(mergeProps({ class: "home-root flex min-h-screen flex-col bg-ink-50 font-(family-name:--font-body) text-ink-900" }, _attrs))}>`);
	_push(ssrRenderComponent(Header_default, null, null, _parent));
	_push(`<main class="grow">`);
	ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
	_push(`</main>`);
	_push(ssrRenderComponent(Footer_default, { class: "print:hidden" }, null, _parent));
	_push(`</div>`);
}
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/home.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var home_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["ssrRender", _sfc_ssrRender]]);

export { home_default as default };
//# sourceMappingURL=home-C-Zt0r9e.mjs.map
