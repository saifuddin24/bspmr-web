import { defineStore } from "pinia";
import { ref } from "vue";
import type { AxiosInstance } from "axios";
import { useNuxtApp } from "#app";

interface User {
  id: number | string;
  name: string;
  phone: string;
  email?: string;
  designation?: string;
  institute?: {
    id: number | string;
    name: string;
  } | null;
  photo?: string;
  institute_id?: number | string | null;
  role?: string;
  member?: Object | null;
}

export const useAuthStore = defineStore("auth", () => {
  const authCookie = useCookie<string | null>("auth_token", {
    path: "/",
    sameSite: "lax",
  });
  const storedUser = (() => {
    if (!process.client) return null;

    try {
      const value = localStorage.getItem("auth_user");
      return value ? (JSON.parse(value) as User) : null;
    } catch {
      return null;
    }
  })();
  const user = ref<User | null>(storedUser);
  const token = ref<string | null>(authCookie.value || (process.client ? localStorage.getItem("auth_token") : null));
  const router = useRouter();

  const persistUser = (value: User | null) => {
    if (!process.client) return;

    if (value) {
      localStorage.setItem("auth_user", JSON.stringify(value));
    } else {
      localStorage.removeItem("auth_user");
    }
  };

  const {
    $apiClient,
    $apiClientPub,
  }: { $apiClient: AxiosInstance; $apiClientPub: AxiosInstance } = useNuxtApp();

  const checkPhone = async (phone: string) => {
    try {
      const response = await $apiClientPub.post("/check-phone", { phone });
      return response;
    } catch (err) {
      throw new Error("Phone check failed");
    }
  };

  const register = async (payload: {
    phone: string;
    name: string;
    password: string;
  }) => {
    try {
      const response = await $apiClientPub.post("/register", payload);
      await login({
        phone: payload.phone,
        password: payload.password,
      });
      return response;
    } catch (err: any) {
      throw new Error(
        err?.response?.data?.message || err.message || "Register failed"
      );
    }
  };

  const login = async (payload: { phone: string; password: string }) => {
    try {
      const response = await $apiClientPub.post("/login", payload);
      token.value = response.data.access_token;

      authCookie.value = token.value;
      if (process.client) {
        localStorage.setItem("auth_token", token.value);
      }

      await fetchUser();
    } catch (err: any) {
      throw new Error(
        err?.response?.data?.message || err.message || "Login failed"
      );
    }
  };

  const fetchUser = async (params: object = {}) => {
    try {
      if (!token.value) return;

      const response = await $apiClient.get("/user", { params });

      user.value = response.data;
      persistUser(user.value);
    } catch (err) {
      await logout();
    }
  };

  const changePassword = async (payload: {
    old_password: string;
    new_password: string;
    new_password_confirmation: string;
  }) => {
    try {
      const response = await $apiClient.post("/change-password", payload);
      return response.data;
    } catch (err: any) {
      throw new Error(
        err?.response?.data?.message || err.message || "Password change failed"
      );
    }
  };

  const updateProfile = async (payload: {
    name?: string;
    email?: string;
    designation?: string;
    institute?: string;
  }) => {
    try {
      const response = await $apiClient.post("/profile-update", payload);

      user.value = response.data.user;
      return response.data;
    } catch (err: any) {
      throw new Error(
        err?.response?.data?.message || err.message || "Profile update failed"
      );
    }
  };

  const uploadPhoto = async (file: File) => {
    if (!user.value) {
      throw new Error("User not authenticated");
    }

    try {
      const formData = new FormData();
      formData.append("photo", file);

      const response = await $apiClient.post(
        `/users/${user.value.id}/photo`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      user.value.photo = response.data.photo;

      persistUser(user.value);

      return response.data;
    } catch (err: any) {
      throw new Error(
        err?.response?.data?.message || err.message || "Photo upload failed"
      );
    }
  };

  const logout = async () => {
    try {
      await $apiClient.post("/logout", {});
    } catch (err) {
      // ignore error
    }

    user.value = null;
    token.value = null;

    authCookie.value = null;
    if (process.client) {
      localStorage.removeItem("auth_token");
    }
    persistUser(null);

    await router.push("/join");
  };

  const sendOtp = async (phone: string) => {
    try {
      const response = await $apiClient.post("/send-otp", { phone });
      return response;
    } catch (err: any) {
      throw new Error(
        err?.response?.data?.message || err.message || "Login failed"
      );
    }
  };

  const resetPasswordWithOtp = async (payload: {
    phone: string;
    otp: string;
    new_password: string;
    new_password_confirmation: string;
  }) => {
    try {
      const response = await $apiClient.post("/reset-password", payload);
      return response;
    } catch (err: any) {
      throw new Error(
        err?.response?.data?.message || err.message || "Login failed"
      );
    }
  };

  return {
    user,
    token,
    register,
    login,
    fetchUser,
    checkPhone,
    changePassword,
    updateProfile,
    uploadPhoto,
    logout,
    sendOtp,
    resetPasswordWithOtp,
  };
});
