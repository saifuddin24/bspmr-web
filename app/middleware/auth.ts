import { useAuthStore } from "@/stores/auth";

export default defineNuxtRouteMiddleware(async (to) => {
  const authStore = useAuthStore();

  const token =
    authStore.token || decodeURIComponent(useCookie("auth_token").value || "");
  const isAuthenticated = !!token;

  if (to.meta.requiresAuth && !isAuthenticated) {
    console.log("Redirecting to login: User not authenticated");
    return navigateTo({
      path: "/join",
      query: { next: encodeURIComponent(to.fullPath.toUpperCase()) },
    });
  }

  // const protectedMemberRoutes = [
  //   "/my-activities",
  //   "/my-activities/news",
  //   "/my-activities/academic-activity",
  // ];

  // if (protectedMemberRoutes.includes(to.path) && !authStore.user?.member) {
  //   console.log("Redirecting to dashboard: User already authenticated");
  //   return navigateTo("/dashboard");
  // }

  if (isAuthenticated && !authStore.user) {
    try {
      await authStore.fetchUser();
    } catch (error) {
      console.error("Error fetching user:", error);
      authStore.logout();
      return navigateTo({
        path: "/join",
        query: { next: encodeURIComponent(to.fullPath.toUpperCase()) },
      });
    }
  }

  const roles = to.meta.roles as string[] | undefined;
  const userRole = authStore.user?.role || "guest";

  if (roles && !roles.includes(userRole)) {
    console.log("Redirecting to dashboard: User role does not match");
    return navigateTo("/dashboard");
  }
});
