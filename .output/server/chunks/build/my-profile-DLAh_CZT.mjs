import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { c as useAuthStore, d as useAsyncData, N as NuxtLink } from '../virtual/entry.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { L as LightboxImage_default } from './LightboxImage-CMx4ir_Q.mjs';
import { v as defineComponent, w as withAsyncContext, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, j as createVNode, a2 as createTextVNode, u as unref, _ as ssrInterpolate, a7 as ssrRenderClass, $ as includeBooleanAttr, D as ref, E as computed, X as useSSRContext } from '../_/vue.mjs';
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

// app/pages/my-profile/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const authStore = useAuthStore();
		const { data: user, pending: loading } = ([__temp, __restore] = withAsyncContext(async () => useAsyncData("user", async () => {
			if (!authStore.user) await authStore.fetchUser();
			return authStore.user;
		})), __temp = await __temp, __restore(), __temp);
		const photoFile = ref(null);
		const photoPreview = ref(null);
		const uploading = ref(false);
		const fields = computed(() => [
			{
				label: "Name",
				value: user.value?.name,
				icon: "fa-user"
			},
			{
				label: "Phone",
				value: user.value?.phone,
				icon: "fa-phone"
			},
			{
				label: "Email",
				value: user.value?.email || "N/A",
				icon: "fa-envelope"
			},
			{
				label: "Designation",
				value: user.value?.designation || "N/A",
				icon: "fa-briefcase"
			},
			{
				label: "Institute",
				value: user.value?.institute?.name || "N/A",
				icon: "fa-hospital"
			}
		]);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "My Profile",
				subtitle: "Your personal information and account settings",
				crumbs: [{
					label: "Dashboard",
					to: "/dashboard"
				}, { label: "My Profile" }]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderNuxtLink(NuxtLink, {
							to: "/my-profile/update",
							class: "ui-btn-primary"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`<i class="far fa-edit"${_scopeId}></i> Edit `);
								else return [createVNode("i", { class: "far fa-edit" }), createTextVNode(" Edit ")];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderNuxtLink(NuxtLink, {
							to: "/my-profile/change-password",
							class: "ui-btn-outline"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`<i class="far fa-lock"${_scopeId}></i> Change Password `);
								else return [createVNode("i", { class: "far fa-lock" }), createTextVNode(" Change Password ")];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(NuxtLink, {
						to: "/my-profile/update",
						class: "ui-btn-primary"
					}, {
						default: withCtx(() => [createVNode("i", { class: "far fa-edit" }), createTextVNode(" Edit ")]),
						_: 1
					}), createVNode(NuxtLink, {
						to: "/my-profile/change-password",
						class: "ui-btn-outline"
					}, {
						default: withCtx(() => [createVNode("i", { class: "far fa-lock" }), createTextVNode(" Change Password ")]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			if (unref(loading)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (unref(user)) {
				_push(`<div class="grid gap-6 lg:grid-cols-[18rem_1fr]"><section class="ui-card flex flex-col items-center gap-4 p-5 md:p-8"><div class="relative">`);
				if (!unref(photoPreview) && !unref(user).photo) _push(`<div class="flex size-40 items-center justify-center rounded-2xl bg-ink-50 text-5xl text-ink-300 ring-1 ring-ink-200"><i class="far fa-user"></i></div>`);
				else _push(`<!---->`);
				_push(ssrRenderComponent(LightboxImage_default, {
					src: unref(photoPreview) || unref(user).photo || "",
					alt: "Profile Picture",
					caption: unref(user)?.name || "",
					"thumb-class": "size-40 rounded-2xl object-cover ring-1 ring-ink-200 transition hover:ring-brand-500"
				}, null, _parent));
				_push(`<input type="file" accept="image/*" class="hidden"></div><p class="text-center text-lg font-extrabold text-ink-900">${ssrInterpolate(unref(user).name)}</p><button type="button" class="${ssrRenderClass(unref(photoFile) ? "ui-btn-primary" : "ui-btn-outline")}"${includeBooleanAttr(unref(uploading)) ? " disabled" : ""}><i class="far fa-camera"></i> ${ssrInterpolate(unref(photoFile) ? unref(uploading) ? "Uploading..." : "Upload Photo" : "Change Photo")}</button></section><section class="ui-card p-5 md:p-8"><h2 class="text-lg font-extrabold text-ink-900">Personal information</h2><dl class="mt-4 grid gap-4 sm:grid-cols-2"><!--[-->`);
				ssrRenderList(unref(fields), (f) => {
					_push(`<div class="flex items-start gap-3 rounded-xl border border-ink-100 bg-ink-50 p-4"><span class="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600"><i class="${ssrRenderClass(["far", f.icon])}"></i></span><div class="min-w-0"><dt class="text-xs font-bold uppercase tracking-wide text-ink-600">${ssrInterpolate(f.label)}</dt><dd class="mt-0.5 break-words text-base font-semibold text-ink-900">${ssrInterpolate(f.value)}</dd></div></div>`);
				});
				_push(`<!--]--></dl></section></div>`);
			} else _push(`<p class="text-center text-sm text-ink-600">Loading profile...</p>`);
			_push(`</div>`);
		};
	}
});
// app/pages/my-profile/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/my-profile/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var my_profile_default = index_vue_vue_type_script_setup_true_lang_default;

export { my_profile_default as default };
//# sourceMappingURL=my-profile-DLAh_CZT.mjs.map
