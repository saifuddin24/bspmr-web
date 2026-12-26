import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { g as useHead, b as useRoute, f as useState, N as NuxtLink, h as useRuntimeConfig } from '../virtual/entry.mjs';
import { s as ssrRenderList, r as renderList } from './render-list-T7RaFHiu.mjs';
import { S as Shell_default } from './Shell-RBr8q6v-.mjs';
import { v as defineComponent, g as ssrRenderComponent, y as withCtx, a4 as ssrRenderSlot, ak as renderSlot, j as createVNode, a2 as createTextVNode, u as unref, _ as ssrInterpolate, a7 as ssrRenderClass, a3 as toDisplayString, Z as ssrRenderAttr, aa as openBlock, ab as createBlock, Y as Fragment, N as createCommentVNode, q as mergeProps, E as computed, X as useSSRContext } from '../_/vue.mjs';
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
import './usePanelUser-Cqz0jRq-.mjs';
import './_virtual_public-DqK29zmn.mjs';
import './useAuthState-MHVa3w4j.mjs';

// app/layouts/conference-admin.vue?vue&type=script&setup=true&lang.ts
var conference_admin_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "conference-admin",
	__ssrInlineRender: true,
	setup(__props) {
		useHead({ htmlAttrs: { class: "theme-admin" } });
		const route = useRoute();
		const config = useRuntimeConfig();
		const current = useState("conference-admin-current", () => null);
		const conferenceId = computed(() => route.params.id || null);
		const publicSite = computed(() => config.public.conferenceUrl || "https://conference.bspmr.org");
		const sections = computed(() => {
			if (!conferenceId.value) return [];
			const base = `/conference-admin/${conferenceId.value}`;
			return [
				{
					title: "Setup",
					items: [
						{
							to: base,
							label: "Overview",
							icon: "fa-chart-pie",
							exact: true
						},
						{
							to: `${base}/settings`,
							label: "Settings & dates",
							icon: "fa-cog"
						},
						{
							to: `${base}/categories`,
							label: "Fees & categories",
							icon: "fa-tags"
						}
					]
				},
				{
					title: "Website content",
					items: [
						{
							to: `${base}/content`,
							label: "Page content",
							icon: "fa-file-alt"
						},
						{
							to: `${base}/home-highlights`,
							label: "Home highlights",
							icon: "fa-star"
						},
						{
							to: `${base}/committee`,
							label: "Committees",
							icon: "fa-users"
						},
						{
							to: `${base}/program`,
							label: "Program",
							icon: "fa-calendar-alt"
						},
						{
							to: `${base}/guests`,
							label: "Distinguished guests",
							icon: "fa-user-tie"
						},
						{
							to: `${base}/speakers`,
							label: "Speakers",
							icon: "fa-microphone"
						},
						{
							to: `${base}/abstracts`,
							label: "Abstracts",
							icon: "fa-file-medical"
						},
						{
							to: `${base}/journal`,
							label: "Journal page",
							icon: "fa-book-open"
						},
						{
							to: `${base}/gallery`,
							label: "Photo gallery",
							icon: "fa-images"
						},
						{
							to: `${base}/video-gallery`,
							label: "Video gallery",
							icon: "fa-video"
						},
						{
							to: `${base}/diary`,
							label: "PMR Diary",
							icon: "fa-book-medical"
						},
						{
							to: `${base}/sponsors`,
							label: "Sponsors",
							icon: "fa-handshake"
						}
					]
				},
				{
					title: "Awards & donations",
					items: [
						{
							to: `${base}/awards`,
							label: "Prizes & awards",
							icon: "fa-trophy"
						},
						{
							to: `${base}/award-applications`,
							label: "Award applications",
							icon: "fa-inbox"
						},
						{
							to: `${base}/donations`,
							label: "Donations",
							icon: "fa-hand-holding-heart"
						}
					]
				},
				{
					title: "Delegates",
					items: [{
						to: `${base}/registrations`,
						label: "Registrations",
						icon: "fa-id-badge"
					}, {
						to: `${base}/certificates`,
						label: "Certificates",
						icon: "fa-certificate"
					}]
				}
			];
		});
		const isActive = (item) => item.exact ? route.path === item.to : route.path.startsWith(item.to);
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(Shell_default, mergeProps({ panel: "admin" }, _attrs), {
				sidebar: withCtx(({ close }, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<aside class="flex h-full w-72 flex-col bg-ink-950 text-white shadow-2xl shadow-ink-950/30"${_scopeId}><div class="shrink-0 border-b border-white/10 p-4"${_scopeId}><div class="flex items-center justify-between gap-2"${_scopeId}>`);
						_push(ssrRenderNuxtLink(NuxtLink, {
							to: "/admin",
							class: "flex items-center gap-2 text-xs font-bold text-ink-200 transition-colors hover:text-white"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`<i class="far fa-arrow-left"${_scopeId}></i> Admin panel `);
								else return [createVNode("i", { class: "far fa-arrow-left" }), createTextVNode(" Admin panel ")];
							}),
							_: 2
						}, _parent, _scopeId));
						_push(`<button type="button" class="flex size-9 items-center justify-center rounded-full text-ink-200 hover:bg-white/10 hover:text-white lg:hidden" aria-label="Close menu"${_scopeId}><i class="far fa-times text-lg"${_scopeId}></i></button></div><div class="mt-4 flex items-center gap-3"${_scopeId}><span class="flex size-10 items-center justify-center rounded-xl bg-brand-600 text-white"${_scopeId}><i class="far fa-users-class"${_scopeId}></i></span><div class="min-w-0 leading-tight"${_scopeId}><p class="font-[family-name:var(--font-heading)] text-base font-extrabold"${_scopeId}>Conference Admin</p><p class="truncate text-[11px] font-semibold text-brand-300"${_scopeId}>conference.bspmr.org</p></div></div></div><nav class="min-h-0 flex-1 space-y-5 overflow-y-auto p-3" aria-label="Conference admin"${_scopeId}>`);
						_push(ssrRenderNuxtLink(NuxtLink, {
							to: "/conference-admin",
							class: ["flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold transition-colors", unref(route).path === "/conference-admin" || unref(route).path === "/conference-admin/new" ? "bg-white/10 text-white" : "text-ink-100 hover:bg-white/10 hover:text-white"]
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`<i class="far fa-th-list w-5 text-center"${_scopeId}></i> All conferences `);
								else return [createVNode("i", { class: "far fa-th-list w-5 text-center" }), createTextVNode(" All conferences ")];
							}),
							_: 2
						}, _parent, _scopeId));
						if (unref(conferenceId)) {
							_push(`<!--[--><div class="rounded-2xl bg-white/5 p-3"${_scopeId}><p class="text-[10px] font-bold uppercase tracking-[0.16em] text-brand-300"${_scopeId}>Managing</p><p class="truncate font-bold text-white"${_scopeId}>${ssrInterpolate(unref(current)?.short_name || "Loading...")}</p>`);
							if (unref(current)) _push(`<span class="${ssrRenderClass(["mt-1 inline-block rounded-full px-2.5 py-0.5 text-xs font-bold", unref(current).is_published ? "bg-green-500/20 text-green-300" : "bg-white/10 text-ink-200"])}"${_scopeId}>${ssrInterpolate(unref(current).is_published ? "Published" : "Draft")}</span>`);
							else _push(`<!---->`);
							_push(`</div><!--[-->`);
							ssrRenderList(unref(sections), (section) => {
								_push(`<div class="space-y-1"${_scopeId}><p class="px-3 pb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-ink-300"${_scopeId}>${ssrInterpolate(section.title)}</p><!--[-->`);
								ssrRenderList(section.items, (item) => {
									_push(ssrRenderNuxtLink(NuxtLink, {
										key: item.to,
										to: item.to,
										class: ["flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold transition-colors", isActive(item) ? "bg-brand-600 text-white shadow-lg shadow-brand-600/25" : "text-ink-100 hover:bg-white/10 hover:text-white"]
									}, {
										default: withCtx((_, _push, _parent, _scopeId) => {
											if (_push) _push(`<i class="${ssrRenderClass(["far w-5 text-center", item.icon])}"${_scopeId}></i> ${ssrInterpolate(item.label)}`);
											else return [createVNode("i", { class: ["far w-5 text-center", item.icon] }, null, 2), createTextVNode(" " + toDisplayString(item.label), 1)];
										}),
										_: 2
									}, _parent, _scopeId));
								});
								_push(`<!--]--></div>`);
							});
							_push(`<!--]--><!--]-->`);
						} else _push(`<!---->`);
						_push(`</nav><div class="shrink-0 border-t border-white/10 p-3"${_scopeId}><a${ssrRenderAttr("href", String(unref(publicSite)))} target="_blank" rel="noopener" class="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold text-ink-100 transition-colors hover:bg-white/10 hover:text-white"${_scopeId}><i class="far fa-external-link-alt w-5 text-center"${_scopeId}></i> View public site </a></div></aside>`);
					} else return [createVNode("aside", { class: "flex h-full w-72 flex-col bg-ink-950 text-white shadow-2xl shadow-ink-950/30" }, [
						createVNode("div", { class: "shrink-0 border-b border-white/10 p-4" }, [createVNode("div", { class: "flex items-center justify-between gap-2" }, [createVNode(NuxtLink, {
							to: "/admin",
							class: "flex items-center gap-2 text-xs font-bold text-ink-200 transition-colors hover:text-white"
						}, {
							default: withCtx(() => [createVNode("i", { class: "far fa-arrow-left" }), createTextVNode(" Admin panel ")]),
							_: 1
						}), createVNode("button", {
							type: "button",
							class: "flex size-9 items-center justify-center rounded-full text-ink-200 hover:bg-white/10 hover:text-white lg:hidden",
							"aria-label": "Close menu",
							onClick: ($event) => close()
						}, [createVNode("i", { class: "far fa-times text-lg" })], 8, ["onClick"])]), createVNode("div", { class: "mt-4 flex items-center gap-3" }, [createVNode("span", { class: "flex size-10 items-center justify-center rounded-xl bg-brand-600 text-white" }, [createVNode("i", { class: "far fa-users-class" })]), createVNode("div", { class: "min-w-0 leading-tight" }, [createVNode("p", { class: "font-[family-name:var(--font-heading)] text-base font-extrabold" }, "Conference Admin"), createVNode("p", { class: "truncate text-[11px] font-semibold text-brand-300" }, "conference.bspmr.org")])])]),
						createVNode("nav", {
							class: "min-h-0 flex-1 space-y-5 overflow-y-auto p-3",
							"aria-label": "Conference admin"
						}, [createVNode(NuxtLink, {
							to: "/conference-admin",
							class: ["flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold transition-colors", unref(route).path === "/conference-admin" || unref(route).path === "/conference-admin/new" ? "bg-white/10 text-white" : "text-ink-100 hover:bg-white/10 hover:text-white"]
						}, {
							default: withCtx(() => [createVNode("i", { class: "far fa-th-list w-5 text-center" }), createTextVNode(" All conferences ")]),
							_: 1
						}, 8, ["class"]), unref(conferenceId) ? (openBlock(), createBlock(Fragment, { key: 0 }, [createVNode("div", { class: "rounded-2xl bg-white/5 p-3" }, [
							createVNode("p", { class: "text-[10px] font-bold uppercase tracking-[0.16em] text-brand-300" }, "Managing"),
							createVNode("p", { class: "truncate font-bold text-white" }, toDisplayString(unref(current)?.short_name || "Loading..."), 1),
							unref(current) ? (openBlock(), createBlock("span", {
								key: 0,
								class: ["mt-1 inline-block rounded-full px-2.5 py-0.5 text-xs font-bold", unref(current).is_published ? "bg-green-500/20 text-green-300" : "bg-white/10 text-ink-200"]
							}, toDisplayString(unref(current).is_published ? "Published" : "Draft"), 3)) : createCommentVNode("", true)
						]), (openBlock(true), createBlock(Fragment, null, renderList(unref(sections), (section) => {
							return openBlock(), createBlock("div", {
								key: section.title,
								class: "space-y-1"
							}, [createVNode("p", { class: "px-3 pb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-ink-300" }, toDisplayString(section.title), 1), (openBlock(true), createBlock(Fragment, null, renderList(section.items, (item) => {
								return openBlock(), createBlock(NuxtLink, {
									key: item.to,
									to: item.to,
									class: ["flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold transition-colors", isActive(item) ? "bg-brand-600 text-white shadow-lg shadow-brand-600/25" : "text-ink-100 hover:bg-white/10 hover:text-white"]
								}, {
									default: withCtx(() => [createVNode("i", { class: ["far w-5 text-center", item.icon] }, null, 2), createTextVNode(" " + toDisplayString(item.label), 1)]),
									_: 2
								}, 1032, ["to", "class"]);
							}), 128))]);
						}), 128))], 64)) : createCommentVNode("", true)]),
						createVNode("div", { class: "shrink-0 border-t border-white/10 p-3" }, [createVNode("a", {
							href: String(unref(publicSite)),
							target: "_blank",
							rel: "noopener",
							class: "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold text-ink-100 transition-colors hover:bg-white/10 hover:text-white"
						}, [createVNode("i", { class: "far fa-external-link-alt w-5 text-center" }), createTextVNode(" View public site ")], 8, ["href"])])
					])];
				}),
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
					else return [renderSlot(_ctx.$slots, "default")];
				}),
				_: 3
			}, _parent));
		};
	}
});
// app/layouts/conference-admin.vue
var _sfc_setup = conference_admin_vue_vue_type_script_setup_true_lang_default.setup;
conference_admin_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/conference-admin.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var conference_admin_default = conference_admin_vue_vue_type_script_setup_true_lang_default;

export { conference_admin_default as default };
//# sourceMappingURL=conference-admin-tMFGrIYn.mjs.map
