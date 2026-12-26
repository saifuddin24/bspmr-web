import { c as useAuthStore, e as useCookie, u as useNuxtApp, f as useState } from '../virtual/entry.mjs';
import { I as watch, E as computed } from '../_/vue.mjs';

// app/composables/useAuthState.ts
var useAuthState = () => {
	const authStore = useAuthStore();
	const authCookie = useCookie("auth_token");
	const { $apiClient } = useNuxtApp();
	const invalid = useState("auth_token_invalid", () => false);
	useState("auth_token_checked", () => false);
	const hasToken = computed(() => !!authStore.token || !!authCookie.value);
	const isAuthenticated = computed(() => hasToken.value && !invalid.value);
	watch(() => authStore.token, (t) => {
		if (t) invalid.value = false;
	});
	async function verify() {}
	return {
		isAuthenticated,
		verify
	};
};

export { useAuthState as u };
//# sourceMappingURL=useAuthState-MHVa3w4j.mjs.map
