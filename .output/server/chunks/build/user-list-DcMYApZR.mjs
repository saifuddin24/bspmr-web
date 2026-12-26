import { s as ssrRenderNuxtLink } from './nuxt-link-ssr-render-D8MenVSh.mjs';
import { u as useUserStore } from './user-tYs5Neib.mjs';
import { b as useRoute, a as useRouter, d as useAsyncData, u as useNuxtApp, N as NuxtLink } from '../virtual/entry.mjs';
import { c as composables_exports } from './composables-DlwI-nmj.mjs';
import { s as ssrRenderList } from './render-list-T7RaFHiu.mjs';
import { U as UiPanelHead_default } from './UiPanelHead-DC94gYEF.mjs';
import { B as BackButton_default } from './BackButton-DsiA_2jw.mjs';
import { U as UiSearch_default } from './UiSearch-cdkTcJCZ.mjs';
import { c as common_default } from './common-Dax6_jlC.mjs';
import { U as UiEmpty_default } from './UiEmpty-CuVakKzJ.mjs';
import { I as IconBtn_default } from './IconBtn-DVqXMpo4.mjs';
import { v as defineComponent, w as withAsyncContext, D as ref, x as ssrRenderAttrs, q as mergeProps, g as ssrRenderComponent, y as withCtx, j as createVNode, a2 as createTextVNode, O as isRef, u as unref, $ as includeBooleanAttr, a0 as ssrLooseContain, a1 as ssrLooseEqual, _ as ssrInterpolate, Z as ssrRenderAttr, a7 as ssrRenderClass, X as useSSRContext } from '../_/vue.mjs';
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

// app/pages/settings/user-list/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const userStore = useUserStore();
		const route = useRoute();
		const router = useRouter();
		const { data } = ([__temp, __restore] = withAsyncContext(async () => useAsyncData("users", async () => {
			return await userStore.fetchUsers() ?? [];
		})), __temp = await __temp, __restore(), __temp);
		const search = ref(route.query.search?.toString() || "");
		const role = ref(route.query.status?.toString() || "");
		const onSearchInput = async (val) => {
			const query = {
				...route.query,
				search: val || void 0
			};
			router.replace({
				path: route.path,
				query
			});
			await userStore.fetchUsers({
				search: search.value,
				role: role.value
			});
		};
		const { users, loading } = (0, composables_exports.storeToRefs)(userStore);
		if (Array.isArray(data)) userStore.users = data;
		const showUploadButton = ref({});
		const { $swal } = useNuxtApp();
		const handleDelete = async (userId) => {
			if ((await $swal.fire({
				title: "Are you sure?",
				text: "You won't be able to revert this!",
				icon: "warning",
				showCancelButton: true,
				confirmButtonText: "Yes, delete it!",
				cancelButtonText: "Cancel"
			})).isConfirmed) try {
				await userStore.deleteUser(userId);
				await userStore.fetchUsers({
					search: search.value,
					role: role.value
				});
				$swal.fire("Deleted!", "User has been deleted.", "success");
				setTimeout(() => {
					(void 0).location.reload();
				}, 1e3);
			} catch (error) {
				$swal.fire("Error", "Failed to delete user.", "error");
			}
		};
		const roleTone = (r) => r === "Super Admin" ? "bg-brand-50 text-brand-700" : r === "Admin" ? "bg-amber-50 text-amber-700" : "bg-ink-100 text-ink-700";
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-6xl space-y-6" }, _attrs))}>`);
			_push(ssrRenderComponent(UiPanelHead_default, {
				title: "User List",
				subtitle: "All user accounts and their roles.",
				crumbs: [
					{
						label: "Admin",
						to: "/admin"
					},
					{
						label: "Settings",
						to: "/settings"
					},
					{ label: "User List" }
				]
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(BackButton_default, null, null, _parent, _scopeId));
						_push(ssrRenderNuxtLink(NuxtLink, {
							to: "/settings/user-list/add",
							class: "ui-btn-primary"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`<i class="far fa-plus"${_scopeId}></i> Add User `);
								else return [createVNode("i", { class: "far fa-plus" }), createTextVNode(" Add User ")];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(BackButton_default), createVNode(NuxtLink, {
						to: "/settings/user-list/add",
						class: "ui-btn-primary"
					}, {
						default: withCtx(() => [createVNode("i", { class: "far fa-plus" }), createTextVNode(" Add User ")]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(`<div class="ui-card flex flex-col gap-3 p-4 sm:flex-row sm:items-center">`);
			_push(ssrRenderComponent(UiSearch_default, {
				modelValue: unref(search),
				"onUpdate:modelValue": ($event) => isRef(search) ? search.value = $event : null,
				"min-length": 3,
				placeholder: "Search by name, phone",
				class: "min-w-0 flex-1",
				onSearch: onSearchInput
			}, null, _parent));
			_push(`<select aria-label="Filter by role" class="ui-input sm:w-52"><option value=""${includeBooleanAttr(Array.isArray(unref(role)) ? ssrLooseContain(unref(role), "") : ssrLooseEqual(unref(role), "")) ? " selected" : ""}>All Role</option><option value="Super Admin"${includeBooleanAttr(Array.isArray(unref(role)) ? ssrLooseContain(unref(role), "Super Admin") : ssrLooseEqual(unref(role), "Super Admin")) ? " selected" : ""}>Super Admin</option><option value="Admin"${includeBooleanAttr(Array.isArray(unref(role)) ? ssrLooseContain(unref(role), "Admin") : ssrLooseEqual(unref(role), "Admin")) ? " selected" : ""}>Admin</option><option value="User"${includeBooleanAttr(Array.isArray(unref(role)) ? ssrLooseContain(unref(role), "User") : ssrLooseEqual(unref(role), "User")) ? " selected" : ""}>User</option></select></div>`);
			if (unref(loading)) _push(ssrRenderComponent(common_default, null, null, _parent));
			else if (!unref(users).length) _push(ssrRenderComponent(UiEmpty_default, {
				icon: "fa-users",
				message: "No users found"
			}, null, _parent));
			else {
				_push(`<!--[--><div class="ui-card hidden overflow-x-auto md:block"><table class="min-w-full text-left text-sm"><thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600"><tr><th class="px-4 py-3">#</th><th class="px-4 py-3">Photo</th><th class="px-4 py-3">Name</th><th class="px-4 py-3">Phone</th><th class="px-4 py-3">Role</th><th class="px-4 py-3 text-center">Actions</th></tr></thead><tbody><!--[-->`);
				ssrRenderList(unref(users), (user, index) => {
					_push(`<tr class="border-t border-ink-100 align-middle hover:bg-ink-50"><td class="px-4 py-3 text-ink-600">${ssrInterpolate(index + 1)}</td><td class="px-4 py-3"><div class="flex items-center gap-2"><div class="relative inline-block">`);
					if (user.photo) _push(`<img${ssrRenderAttr("src", user.photo)} alt="User Photo" class="size-10 cursor-pointer rounded-full border border-ink-100 object-cover">`);
					else _push(`<div role="button" tabindex="0" aria-label="Upload photo" class="flex size-10 cursor-pointer items-center justify-center rounded-full bg-ink-100 text-ink-500"><i class="far fa-user"></i></div>`);
					_push(`<input type="file" accept="image/*" class="hidden"></div>`);
					if (unref(showUploadButton)[user.id]) _push(`<button type="button" class="ui-btn-primary px-3 py-1 text-xs"> Upload </button>`);
					else _push(`<!---->`);
					_push(`</div></td><td class="px-4 py-3 font-semibold text-ink-900">${ssrInterpolate(user.name)}</td><td class="whitespace-nowrap px-4 py-3">${ssrInterpolate(user.phone)}</td><td class="px-4 py-3"><span class="${ssrRenderClass(["inline-block rounded-full px-2.5 py-1 text-xs font-bold", roleTone(user.role)])}">${ssrInterpolate(user.role || "N/A")}</span></td><td class="px-4 py-3"><div class="flex justify-center gap-2">`);
					_push(ssrRenderComponent(IconBtn_default, {
						to: `/settings/user-list/${user.id}`,
						icon: "fa-edit",
						label: "Edit"
					}, null, _parent));
					_push(ssrRenderComponent(IconBtn_default, {
						icon: "fa-trash",
						label: "Delete",
						danger: "",
						onClick: () => handleDelete(user.id)
					}, null, _parent));
					_push(`</div></td></tr>`);
				});
				_push(`<!--]--></tbody></table></div><div class="space-y-3 md:hidden"><!--[-->`);
				ssrRenderList(unref(users), (user) => {
					_push(`<div class="ui-card space-y-3 p-4"><div class="flex items-center gap-3"><div class="relative shrink-0">`);
					if (user.photo) _push(`<img${ssrRenderAttr("src", user.photo)} alt="User Photo" class="size-12 cursor-pointer rounded-full border border-ink-100 object-cover">`);
					else _push(`<div role="button" tabindex="0" aria-label="Upload photo" class="flex size-12 cursor-pointer items-center justify-center rounded-full bg-ink-100 text-ink-500"><i class="far fa-user"></i></div>`);
					_push(`</div><div class="min-w-0 flex-1"><p class="truncate font-bold text-ink-900">${ssrInterpolate(user.name)}</p><p class="text-sm text-ink-600">${ssrInterpolate(user.phone)}</p></div><span class="${ssrRenderClass(["shrink-0 rounded-full px-2.5 py-1 text-xs font-bold", roleTone(user.role)])}">${ssrInterpolate(user.role || "N/A")}</span></div><div class="flex items-center gap-2 border-t border-ink-100 pt-3">`);
					if (unref(showUploadButton)[user.id]) _push(`<button type="button" class="ui-btn-primary px-4 py-2 text-xs"> Upload photo </button>`);
					else _push(`<!---->`);
					_push(`<div class="ml-auto flex gap-2">`);
					_push(ssrRenderComponent(IconBtn_default, {
						to: `/settings/user-list/${user.id}`,
						icon: "fa-edit",
						label: "Edit"
					}, null, _parent));
					_push(ssrRenderComponent(IconBtn_default, {
						icon: "fa-trash",
						label: "Delete",
						danger: "",
						onClick: () => handleDelete(user.id)
					}, null, _parent));
					_push(`</div></div></div>`);
				});
				_push(`<!--]--></div><!--]-->`);
			}
			_push(`</div>`);
		};
	}
});
// app/pages/settings/user-list/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/settings/user-list/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var user_list_default = index_vue_vue_type_script_setup_true_lang_default;

export { user_list_default as default };
//# sourceMappingURL=user-list-DcMYApZR.mjs.map
