import { _ as _plugin_vue_export_helper_default, b as useRoute, N as NuxtLink, c as useAuthStore } from '../virtual/entry.mjs';
import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { u as usePanelUser } from './usePanelUser-Cqz0jRq-.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { _ as _virtual_public__2Flogo_80_default } from './_virtual_public-DqK29zmn.mjs';
import { u as useAuthState } from './useAuthState-MHVa3w4j.mjs';
import { v as defineComponent, p as provide, I as watch, x as ssrRenderAttrs, q as mergeProps, a7 as ssrRenderClass, u as unref, a4 as ssrRenderSlot, g as ssrRenderComponent, O as isRef, D as ref, am as useModel, w as withAsyncContext, y as withCtx, Z as ssrRenderAttr, _ as ssrInterpolate, j as createVNode, a3 as toDisplayString, an as mergeModels, E as computed, aa as openBlock, ab as createBlock, N as createCommentVNode, a2 as createTextVNode, X as useSSRContext } from '../_/vue.mjs';

// app/components/layout/app/Sidebar.vue?vue&type=script&setup=true&lang.ts
var Sidebar_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Sidebar",
	__ssrInlineRender: true,
	props: /*@__PURE__*/ mergeModels({ panel: { default: "member" } }, {
		"collapsed": {
			type: Boolean,
			default: false
		},
		"collapsedModifiers": {}
	}),
	emits: /*@__PURE__*/ mergeModels(["close"], ["update:collapsed"]),
	async setup(__props) {
		let __temp, __restore;
		const props = __props;
		const collapsed = useModel(__props, "collapsed");
		const route = useRoute();
		const { data: user } = ([__temp, __restore] = withAsyncContext(() => usePanelUser()), __temp = await __temp, __restore(), __temp);
		const isMember = computed(() => {
			const id = user.value?.member?.id;
			return !!id && id !== 0;
		});
		const memberItems = [
			{
				label: "My Dashboard",
				to: "/dashboard",
				icon: "fa-table"
			},
			{
				label: "My Profile",
				to: "/my-profile",
				icon: "fa-user"
			},
			{
				label: "My Membership",
				to: "/my-membership",
				icon: "fa-id-card"
			},
			{
				label: "My Event Activities",
				to: "/my-registrations",
				icon: "fa-calendar-check"
			},
			{
				label: "My Publications",
				to: "/my-publication",
				icon: "fa-books"
			},
			{
				label: "My Activities",
				to: "/my-activities",
				icon: "fa-list",
				memberOnly: true
			},
			{
				label: "My Payments",
				to: "/my-payments",
				icon: "fa-money-bill-wave"
			}
		];
		const adminItems = [
			{
				label: "Admin Dashboard",
				to: "/admin",
				icon: "fa-table",
				exact: true
			},
			{
				label: "Manage Members",
				to: "/members",
				icon: "fa-users"
			},
			{
				label: "Manage Applications",
				to: "/applications",
				icon: "fa-file"
			},
			{
				label: "Manage Events",
				to: "/event-list",
				icon: "fa-copy"
			},
			{
				label: "Conferences",
				to: "/conference-admin",
				icon: "fa-users-class"
			},
			{
				label: "Manage Researches",
				to: "/researches",
				icon: "fa-newspaper"
			},
			{
				label: "Report & Printing",
				to: "/print",
				icon: "fa-print"
			},
			{
				label: "Settings",
				to: "/settings",
				icon: "fa-cog"
			}
		];
		const visibleItems = computed(() => props.panel === "admin" ? adminItems : memberItems.filter((i) => !i.memberOnly || isMember.value));
		const isActive = (item) => item.exact ? route.path === item.to : route.path === item.to || route.path.startsWith(item.to + "/");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<aside${ssrRenderAttrs(mergeProps({ class: ["flex h-full flex-col overflow-hidden bg-ink-950 text-white shadow-2xl shadow-ink-950/30 transition-[width] duration-300", collapsed.value ? "w-72 lg:w-[76px]" : "w-72"] }, _attrs))}><div class="flex h-16 shrink-0 items-center justify-between gap-2 border-b border-white/10 px-[18px]">`);
			_push(ssrRenderNuxtLink(NuxtLink, {
				to: __props.panel === "admin" ? "/admin" : "/dashboard",
				class: "flex min-w-0 items-center gap-3 overflow-hidden"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<img${ssrRenderAttr("src", _virtual_public__2Flogo_80_default)} alt="BSPMR logo" class="size-10 shrink-0 rounded-full"${_scopeId}><span class="min-w-0 whitespace-nowrap leading-tight"${_scopeId}><span class="block font-[family-name:var(--font-heading)] text-base font-extrabold"${_scopeId}>BSPMR</span><span class="block text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-300"${_scopeId}>${ssrInterpolate(__props.panel === "admin" ? "Admin panel" : "Member panel")}</span></span>`);
					else return [createVNode("img", {
						src: _virtual_public__2Flogo_80_default,
						alt: "BSPMR logo",
						class: "size-10 shrink-0 rounded-full"
					}), createVNode("span", { class: "min-w-0 whitespace-nowrap leading-tight" }, [createVNode("span", { class: "block font-[family-name:var(--font-heading)] text-base font-extrabold" }, "BSPMR"), createVNode("span", { class: "block text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-300" }, toDisplayString(__props.panel === "admin" ? "Admin panel" : "Member panel"), 1)])];
				}),
				_: 1
			}, _parent));
			_push(`<button type="button" class="flex size-9 items-center justify-center rounded-full text-ink-200 hover:bg-white/10 hover:text-white lg:hidden" aria-label="Close menu"><i class="far fa-times text-lg"></i></button></div><nav class="min-h-0 flex-1 space-y-1 overflow-y-auto p-3"${ssrRenderAttr("aria-label", __props.panel === "admin" ? "Admin panel" : "Member panel")}><!--[-->`);
			ssrRenderList(unref(visibleItems), (item) => {
				_push(ssrRenderNuxtLink(NuxtLink, {
					key: item.to,
					to: item.to,
					title: collapsed.value ? item.label : void 0,
					class: ["group flex items-center gap-3 overflow-hidden rounded-xl px-4 py-2.5 text-sm font-bold transition-colors", isActive(item) ? "bg-brand-600 text-white shadow-lg shadow-brand-600/25" : "text-ink-100 hover:bg-white/10 hover:text-white"]
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<i class="${ssrRenderClass([
							"far",
							item.icon,
							"w-5 shrink-0 text-center text-base"
						])}"${_scopeId}></i><span class="${ssrRenderClass(["truncate whitespace-nowrap transition-opacity", collapsed.value ? "lg:opacity-0" : ""])}"${_scopeId}>${ssrInterpolate(item.label)}</span>`);
						else return [createVNode("i", { class: [
							"far",
							item.icon,
							"w-5 shrink-0 text-center text-base"
						] }, null, 2), createVNode("span", { class: ["truncate whitespace-nowrap transition-opacity", collapsed.value ? "lg:opacity-0" : ""] }, toDisplayString(item.label), 3)];
					}),
					_: 2
				}, _parent));
			});
			_push(`<!--]--></nav><div class="shrink-0 space-y-1 border-t border-white/10 p-3">`);
			_push(ssrRenderNuxtLink(NuxtLink, {
				to: "/",
				title: collapsed.value ? "Visit website" : void 0,
				class: "flex items-center gap-3 overflow-hidden rounded-xl px-4 py-2.5 text-sm font-bold text-ink-100 transition-colors hover:bg-white/10 hover:text-white"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<i class="far fa-globe w-5 shrink-0 text-center text-base"${_scopeId}></i><span class="${ssrRenderClass(["truncate whitespace-nowrap transition-opacity", collapsed.value ? "lg:opacity-0" : ""])}"${_scopeId}>Visit Website</span>`);
					else return [createVNode("i", { class: "far fa-globe w-5 shrink-0 text-center text-base" }), createVNode("span", { class: ["truncate whitespace-nowrap transition-opacity", collapsed.value ? "lg:opacity-0" : ""] }, "Visit Website", 2)];
				}),
				_: 1
			}, _parent));
			_push(`<button type="button" class="hidden w-full items-center gap-3 overflow-hidden rounded-xl px-4 py-2 text-xs font-semibold text-ink-300 transition-colors hover:bg-white/10 hover:text-white lg:flex"${ssrRenderAttr("aria-label", collapsed.value ? "Expand sidebar" : "Collapse sidebar")}><i class="${ssrRenderClass(["far fa-chevron-double-left w-5 shrink-0 text-center transition-transform", collapsed.value ? "rotate-180" : ""])}"></i><span class="${ssrRenderClass(["whitespace-nowrap transition-opacity", collapsed.value ? "opacity-0" : ""])}">Collapse</span></button></div></aside>`);
		};
	}
});
// app/components/layout/app/Sidebar.vue
var _sfc_setup$4 = Sidebar_vue_vue_type_script_setup_true_lang_default.setup;
Sidebar_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/layout/app/Sidebar.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var Sidebar_default = Object.assign(Sidebar_vue_vue_type_script_setup_true_lang_default, { __name: "LayoutAppSidebar" });
// app/components/layout/app/ProfileMenu.vue?vue&type=script&setup=true&lang.ts
var itemBase = "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold transition-colors";
var ProfileMenu_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "ProfileMenu",
	__ssrInlineRender: true,
	props: {
		panel: {},
		user: {}
	},
	setup(__props) {
		const props = __props;
		useAuthStore();
		const route = useRoute();
		const open = ref(false);
		const root = ref(null);
		const isAdmin = computed(() => ["Admin", "Super Admin"].includes(props.user?.role));
		const initial = computed(() => props.user?.name?.charAt(0)?.toUpperCase() || "");
		watch(() => route.fullPath, () => {
			open.value = false;
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({
				ref_key: "root",
				ref: root,
				class: "relative"
			}, _attrs))} data-v-34a58fd1><button type="button" aria-haspopup="menu"${ssrRenderAttr("aria-expanded", unref(open))} class="flex items-center gap-2 rounded-full border border-ink-100 bg-ink-50 py-1 pl-1 pr-2 text-sm font-bold text-ink-900 transition-colors hover:border-brand-200 hover:bg-white md:pr-3" data-v-34a58fd1><span class="flex size-8 items-center justify-center overflow-hidden rounded-full bg-brand-600 text-white" data-v-34a58fd1>`);
			if (__props.user?.photo) _push(`<img${ssrRenderAttr("src", __props.user.photo)} alt="" class="size-full object-cover" data-v-34a58fd1>`);
			else _push(`<span class="text-sm font-bold" data-v-34a58fd1>${ssrInterpolate(unref(initial))}</span>`);
			_push(`</span><span class="line-clamp-1 hidden max-w-[12rem] break-all md:block" data-v-34a58fd1>${ssrInterpolate(__props.user?.name || "")}</span><i class="${ssrRenderClass(["far fa-chevron-down text-[10px] text-ink-600 transition-transform", unref(open) ? "rotate-180" : ""])}" data-v-34a58fd1></i></button>`);
			if (unref(open)) {
				_push(`<div role="menu" class="absolute right-0 top-full z-50 mt-2 w-64 overflow-hidden rounded-2xl border border-ink-100 bg-white p-1.5 shadow-xl shadow-ink-900/10" data-v-34a58fd1><div class="px-3 pb-2 pt-2.5" data-v-34a58fd1><p class="truncate text-sm font-extrabold text-ink-900" data-v-34a58fd1>${ssrInterpolate(__props.user?.name)}</p><p class="truncate text-xs font-semibold text-ink-600" data-v-34a58fd1>${ssrInterpolate(__props.user?.phone)}</p></div><div class="my-1 h-px bg-ink-100" data-v-34a58fd1></div>`);
				_push(ssrRenderNuxtLink(NuxtLink, {
					to: "/dashboard",
					role: "menuitem",
					class: [itemBase, __props.panel === "member" ? "bg-brand-50 text-brand-700" : "text-ink-900 hover:bg-ink-50 hover:text-brand-600"]
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(`<i class="far fa-user-circle w-5 text-center" data-v-34a58fd1${_scopeId}></i><span class="flex-1" data-v-34a58fd1${_scopeId}>Member Panel</span>`);
							if (__props.panel === "member") _push(`<i class="far fa-check text-xs" data-v-34a58fd1${_scopeId}></i>`);
							else _push(`<!---->`);
						} else return [
							createVNode("i", { class: "far fa-user-circle w-5 text-center" }),
							createVNode("span", { class: "flex-1" }, "Member Panel"),
							__props.panel === "member" ? (openBlock(), createBlock("i", {
								key: 0,
								class: "far fa-check text-xs"
							})) : createCommentVNode("", true)
						];
					}),
					_: 1
				}, _parent));
				if (unref(isAdmin)) _push(ssrRenderNuxtLink(NuxtLink, {
					to: "/admin",
					role: "menuitem",
					class: [itemBase, __props.panel === "admin" ? "bg-brand-50 text-brand-700" : "text-ink-900 hover:bg-ink-50 hover:text-brand-600"]
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(`<i class="far fa-user-shield w-5 text-center" data-v-34a58fd1${_scopeId}></i><span class="flex-1" data-v-34a58fd1${_scopeId}>Admin Panel</span>`);
							if (__props.panel === "admin") _push(`<i class="far fa-check text-xs" data-v-34a58fd1${_scopeId}></i>`);
							else _push(`<!---->`);
						} else return [
							createVNode("i", { class: "far fa-user-shield w-5 text-center" }),
							createVNode("span", { class: "flex-1" }, "Admin Panel"),
							__props.panel === "admin" ? (openBlock(), createBlock("i", {
								key: 0,
								class: "far fa-check text-xs"
							})) : createCommentVNode("", true)
						];
					}),
					_: 1
				}, _parent));
				else _push(`<!---->`);
				_push(`<div class="my-1 h-px bg-ink-100" data-v-34a58fd1></div>`);
				_push(ssrRenderNuxtLink(NuxtLink, {
					to: "/my-profile",
					role: "menuitem",
					class: [itemBase, "text-ink-900 hover:bg-ink-50 hover:text-brand-600"]
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<i class="far fa-id-badge w-5 text-center" data-v-34a58fd1${_scopeId}></i> My Profile `);
						else return [createVNode("i", { class: "far fa-id-badge w-5 text-center" }), createTextVNode(" My Profile ")];
					}),
					_: 1
				}, _parent));
				_push(`<button type="button" role="menuitem" class="${ssrRenderClass([itemBase, "w-full text-left text-red-600 hover:bg-red-50"])}" data-v-34a58fd1><i class="far fa-sign-out-alt w-5 text-center" data-v-34a58fd1></i> Logout </button></div>`);
			} else _push(`<!---->`);
			_push(`</div>`);
		};
	}
});
// app/components/layout/app/ProfileMenu.vue
var _sfc_setup$3 = ProfileMenu_vue_vue_type_script_setup_true_lang_default.setup;
ProfileMenu_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/layout/app/ProfileMenu.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var ProfileMenu_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(ProfileMenu_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-34a58fd1"]]), { __name: "LayoutAppProfileMenu" });
// app/components/layout/app/Header.vue?vue&type=script&setup=true&lang.ts
var Header_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Header",
	__ssrInlineRender: true,
	props: { panel: { default: "member" } },
	emits: ["toggle-sidebar"],
	async setup(__props) {
		let __temp, __restore;
		useAuthState();
		const { data: user } = ([__temp, __restore] = withAsyncContext(() => usePanelUser()), __temp = await __temp, __restore(), __temp);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<header${ssrRenderAttrs(mergeProps({ class: "sticky top-0 z-20 border-b border-ink-100 bg-white/90 backdrop-blur print:hidden" }, _attrs))}><div class="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8"><div class="flex items-center gap-2"><button type="button" class="flex size-10 items-center justify-center rounded-full text-ink-900 hover:bg-ink-50 lg:hidden" aria-label="Open menu"><i class="far fa-bars text-xl"></i></button>`);
			_push(ssrRenderNuxtLink(NuxtLink, {
				to: __props.panel === "admin" ? "/admin" : "/dashboard",
				class: "flex items-center gap-2 lg:hidden"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<img${ssrRenderAttr("src", _virtual_public__2Flogo_80_default)} alt="BSPMR logo" class="size-9 rounded-full"${_scopeId}>`);
					else return [createVNode("img", {
						src: _virtual_public__2Flogo_80_default,
						alt: "BSPMR logo",
						class: "size-9 rounded-full"
					})];
				}),
				_: 1
			}, _parent));
			_push(`<p class="hidden text-xs font-bold uppercase tracking-[0.18em] text-brand-600 lg:block">${ssrInterpolate(__props.panel === "admin" ? "Admin panel" : "Member panel")}</p></div><div class="flex items-center gap-2">`);
			_push(ssrRenderNuxtLink(NuxtLink, {
				to: "/notices",
				class: "flex size-10 items-center justify-center rounded-full text-ink-700 transition-colors hover:bg-ink-50 hover:text-brand-600",
				"aria-label": "Notices",
				title: "Notices"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<i class="far fa-bell text-lg"${_scopeId}></i>`);
					else return [createVNode("i", { class: "far fa-bell text-lg" })];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(ProfileMenu_default, {
				panel: __props.panel,
				user: unref(user)
			}, null, _parent));
			_push(`</div></div></header>`);
		};
	}
});
// app/components/layout/app/Header.vue
var _sfc_setup$2 = Header_vue_vue_type_script_setup_true_lang_default.setup;
Header_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/layout/app/Header.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var Header_default = Object.assign(Header_vue_vue_type_script_setup_true_lang_default, { __name: "LayoutAppHeader" });
// app/components/layout/app/Footer.vue
var _sfc_main = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
	_push(`<footer${ssrRenderAttrs(mergeProps({ class: "border-t border-ink-100 bg-white px-4 py-4 text-center text-xs font-semibold text-ink-600 sm:px-6 lg:px-8 print:hidden" }, _attrs))}> © ${ssrInterpolate((/* @__PURE__ */ new Date()).getFullYear())} bspmr.org </footer>`);
}
var _sfc_setup$1 = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/layout/app/Footer.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var Footer_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(_sfc_main, [["ssrRender", _sfc_ssrRender]]), { __name: "LayoutAppFooter" });
// app/components/layout/app/Shell.vue?vue&type=script&setup=true&lang.ts
var Shell_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Shell",
	__ssrInlineRender: true,
	props: { panel: { default: "member" } },
	setup(__props) {
		const route = useRoute();
		const sidebarVisible = ref(false);
		const collapsed = ref(false);
		const toggleSidebar = () => {
			sidebarVisible.value = !sidebarVisible.value;
		};
		const closeSidebar = () => {
			sidebarVisible.value = false;
		};
		provide("toggleSidebar", toggleSidebar);
		provide("hideSidebar", closeSidebar);
		watch(() => route.fullPath, () => {
			sidebarVisible.value = false;
		});
		watch(sidebarVisible, (open) => {});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "home-root min-h-screen bg-ink-50 font-(family-name:--font-body) text-ink-900 lg:flex" }, _attrs))} data-v-10c6eaea><div class="${ssrRenderClass(["fixed inset-y-0 left-0 z-50 transition-[transform,visibility] duration-300 lg:visible lg:sticky lg:top-0 lg:z-30 lg:h-screen lg:translate-x-0 print:hidden", unref(sidebarVisible) ? "visible translate-x-0" : "invisible -translate-x-full"])}" data-v-10c6eaea>`);
			ssrRenderSlot(_ctx.$slots, "sidebar", {
				collapsed: unref(collapsed),
				close: closeSidebar
			}, () => {
				_push(ssrRenderComponent(Sidebar_default, {
					collapsed: unref(collapsed),
					"onUpdate:collapsed": ($event) => isRef(collapsed) ? collapsed.value = $event : null,
					panel: __props.panel,
					onClose: closeSidebar
				}, null, _parent));
			}, _push, _parent);
			_push(`</div>`);
			if (unref(sidebarVisible)) _push(`<div class="fixed inset-0 z-40 bg-ink-950/60 backdrop-blur-xs lg:hidden print:hidden" data-v-10c6eaea></div>`);
			else _push(`<!---->`);
			_push(`<div class="flex min-h-screen min-w-0 flex-1 flex-col" data-v-10c6eaea>`);
			_push(ssrRenderComponent(Header_default, {
				panel: __props.panel,
				onToggleSidebar: toggleSidebar
			}, null, _parent));
			_push(`<main class="grow p-4 sm:p-6 lg:p-8 print:p-0" data-v-10c6eaea>`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`</main>`);
			_push(ssrRenderComponent(Footer_default, null, null, _parent));
			_push(`</div></div>`);
		};
	}
});
// app/components/layout/app/Shell.vue
var _sfc_setup = Shell_vue_vue_type_script_setup_true_lang_default.setup;
Shell_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/layout/app/Shell.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var Shell_default = /*#__PURE__*/ Object.assign(_plugin_vue_export_helper_default(Shell_vue_vue_type_script_setup_true_lang_default, [["__scopeId", "data-v-10c6eaea"]]), { __name: "LayoutAppShell" });

export { Shell_default as S };
//# sourceMappingURL=Shell-RBr8q6v-.mjs.map
