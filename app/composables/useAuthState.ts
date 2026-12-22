// লগইন অবস্থা: শুধু cookie/token থাকলেই "লগইন" ধরা হয় না, সার্ভার থেকে যাচাই করা হয়।
// কারণ localhost-এ cookie সব পোর্টে শেয়ার হয়, তাই পুরনো/মেয়াদোত্তীর্ণ token থেকে যেতে পারে।
export const useAuthState = () => {
  const authStore = useAuthStore();
  const authCookie = useCookie<string | null>("auth_token");
  const { $apiClient } = useNuxtApp();

  const invalid = useState<boolean>("auth_token_invalid", () => false);
  const checked = useState<boolean>("auth_token_checked", () => false);

  const hasToken = computed(() => !!authStore.token || !!authCookie.value);
  const isAuthenticated = computed(() => hasToken.value && !invalid.value);

  // নতুন করে লগইন করলে আগের "invalid" চিহ্ন মুছে যাবে
  watch(
    () => authStore.token,
    (t) => {
      if (t) invalid.value = false;
    },
  );

  function clearSession() {
    authCookie.value = null;
    authStore.token = null;
    authStore.user = null;
    if (import.meta.client) {
      localStorage.removeItem("auth_token");
      localStorage.removeItem("auth_user");
    }
  }

  // ক্লায়েন্টে একবার token যাচাই। অকার্যকর হলে লোকাল সেশন মুছে ফেলে (কোথাও redirect করে না)।
  async function verify() {
    if (!import.meta.client || checked.value || !hasToken.value) return;
    checked.value = true;
    try {
      const res = await $apiClient.get("/user");
      authStore.user = res.data;
    } catch (err: any) {
      const status = err?.response?.status;
      if (status === 401 || status === 403 || status === 419) {
        invalid.value = true;
        clearSession();
      }
    }
  }

  return { isAuthenticated, verify };
};
