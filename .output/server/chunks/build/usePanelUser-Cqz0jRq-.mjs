import { c as useAuthStore, d as useAsyncData } from '../virtual/entry.mjs';

// app/composables/usePanelUser.ts
var usePanelUser = () => {
	const authStore = useAuthStore();
	return useAsyncData("user", async () => {
		if (!authStore.user) await authStore.fetchUser();
		return authStore.user || {};
	});
};

export { usePanelUser as u };
//# sourceMappingURL=usePanelUser-Cqz0jRq-.mjs.map
