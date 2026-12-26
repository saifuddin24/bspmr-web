// Panel layout/পেজগুলো একই "user" key ব্যবহার করে; handler এক জায়গায় রাখলে Nuxt-এর
// "Incompatible options detected for user" warning আসে না। লজিক আগের মতোই (না থাকলে fetchUser)।
export const usePanelUser = () => {
  const authStore = useAuthStore();
  return useAsyncData("user", async () => {
    if (!authStore.user) {
      await authStore.fetchUser();
    }
    return authStore.user || {};
  });
};
