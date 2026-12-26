import { l as defineNuxtRouteMiddleware, c as useAuthStore, e as useCookie, n as navigateTo, m as executeAsync } from '../virtual/entry.mjs';
import '../nitro/nitro.mjs';
import 'unhead/server';
import '../_/vue.mjs';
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

// app/middleware/auth.ts
var auth_default = defineNuxtRouteMiddleware(async (to) => {
	let __temp, __restore;
	const authStore = useAuthStore();
	const isAuthenticated = !!(authStore.token || decodeURIComponent(useCookie("auth_token").value || ""));
	if (to.meta.requiresAuth && !isAuthenticated) {
		console.log("Redirecting to login: User not authenticated");
		return navigateTo({
			path: "/join",
			query: { next: encodeURIComponent(to.fullPath.toUpperCase()) }
		});
	}
	if (isAuthenticated && !authStore.user) try {
		[__temp, __restore] = executeAsync(() => authStore.fetchUser()), await __temp, __restore();
	} catch (error) {
		console.error("Error fetching user:", error);
		authStore.logout();
		return navigateTo({
			path: "/join",
			query: { next: encodeURIComponent(to.fullPath.toUpperCase()) }
		});
	}
	const roles = to.meta.roles;
	const userRole = authStore.user?.role || "guest";
	if (roles && !roles.includes(userRole)) {
		console.log("Redirecting to dashboard: User role does not match");
		return navigateTo("/dashboard");
	}
});

export { auth_default as default };
//# sourceMappingURL=auth-DqoX5ZV9.mjs.map
