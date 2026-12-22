import { useNuxtApp } from "#app";
import type { AxiosInstance } from "axios";
import { defineStore } from "pinia";
import { ref } from "vue";

export interface UserInstitute {
  id: number;
  name: string;
}

export interface User {
  id: number;
  name: string;
  phone: string;
  email: string;
  designation?: string;
  photo?: string;
  institute?: UserInstitute | null;
}

export interface EducationInfo {
  degree: string;
  year: number;
  institute: string;
}

export interface Member {
  id: number;
  user_id: number;
  user: User;
  member_type?: string;
  father_name?: string;
  mother_name?: string;
  spouse_name?: string;
  date_of_birth?: string;
  marital_status?: string;
  mailing_address?: string;
  permanent_address?: string;
  bmdc_reg_no?: string;
  national_id_no?: string;
  orchid_id?: string;
  specialty?: string;
  field_of_special_interest?: string;
  member_of_other_society?: string;
  number_of_publications?: number;
  education_info?: EducationInfo[];
  chambers?: Chamber[];
  chambers_count?: number;
  status?: "Active" | "Inactive" | "Pending";
  lm_no?: number;
  activate_at?: string;
  is_expired?: boolean;
  days_left?: any;
  already_member?: {
    is_member: boolean;
    type: string | null;
  };
  ongoing_course?: {
    name: string;
    institute: string;
    status: string;
  };
}

export const useMemberStore = defineStore("member", () => {
  const members = ref<Member[]>([]);
  const lifeMembers = ref<[]>([]);
  const generalMembers = ref<[]>([]);
  const member = ref<Member | null>(null);
  const loading = ref<boolean>(false);
  const error = ref<string | null>(null);

  const {
    $apiClient,
    $apiClientPub,
  }: { $apiClient: AxiosInstance; $apiClientPub: AxiosInstance } = useNuxtApp();

  const fetchMembers = async (params = {}) => {
    loading.value = true;
    try {
      const response = await $apiClient.get("/members", {
        params: params,
      });
      const incoming =
        response?.data?.data ?? response?.data?.members ?? response?.data ?? [];
      members.value = Array.isArray(incoming)
        ? JSON.parse(JSON.stringify(incoming))
        : [];
      error.value = null;
      return members.value;
    } catch (err: any) {
      error.value = err.message;
    } finally {
      loading.value = false;
    }
  };

  const fetchMemberList = async () => {
    loading.value = true;
    try {
      const response = await $apiClient.get("/member-list");
      const incoming =
        response?.data?.data ?? response?.data?.members ?? response?.data ?? [];
      members.value = Array.isArray(incoming)
        ? JSON.parse(JSON.stringify(incoming))
        : [];
      error.value = null;
      return members.value;
    } catch (err: any) {
      error.value = err.message;
    } finally {
      loading.value = false;
    }
  };

  const fetchLifeMembers = async (params = {}) => {
    loading.value = true;
    try {
      const response = await $apiClientPub.get("/life-members", {
        params: params,
      });
      const incoming =
        response?.data?.data ??
        response?.data?.lifeMembers ??
        response?.data ??
        [];
      lifeMembers.value = Array.isArray(incoming)
        ? JSON.parse(JSON.stringify(incoming))
        : [];
      error.value = null;
      return lifeMembers.value;
    } catch (err: any) {
      error.value = err.message;
    } finally {
      loading.value = false;
    }
  };

  const fetchGeneralMembers = async (params = {}) => {
    loading.value = true;
    try {
      const response = await $apiClientPub.get("/general-members", {
        params: params,
      });
      const incoming =
        response?.data?.data ??
        response?.data?.generalMembers ??
        response?.data ??
        [];
      generalMembers.value = Array.isArray(incoming)
        ? JSON.parse(JSON.stringify(incoming))
        : [];
      error.value = null;
      return generalMembers.value;
    } catch (err: any) {
      error.value = err.message;
    } finally {
      loading.value = false;
    }
  };

  const fetchMember = async (id: number) => {
    try {
      const response = await $apiClient.get(`/members/${id}`);
      member.value = response.data;
      return member.value; // ✅ এটি যোগ করো
    } catch (err: any) {
      error.value = err.message;
      throw err;
    }
  };

  const fetchMyMembership = async () => {
    loading.value = true;
    try {
      const response = await $apiClient.get("/my-membership");
      member.value = response.data;
      error.value = null;
      return member.value;
    } catch (err: any) {
      error.value = err.response?.data?.message || err.message;
      member.value = null;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const createMember = async (memberData: Member): Promise<Member> => {
    try {
      const res = await $apiClient.post("/members", memberData);
      return res.data.member;
    } catch (err: any) {
      error.value = err.message;
      throw err;
    }
  };

  const submitPaymentInfo = async (memberId: number, formData: FormData) => {
    try {
      loading.value = true;

      const response = await $apiClient.post(
        `/members/${memberId}/make-payment`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );

      await fetchMember(memberId);
      return response.data;
    } catch (err: any) {
      error.value = err.response?.data?.message || err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const initiateSslCommerzPayment = async (memberId: number) => {
    try {
      loading.value = true;
      const response = await $apiClient.post('/payments/sslcommerz/init', {
        payable_type: 'membership',
        payable_id: memberId,
      });
      
      if (response.data?.gateway_url) {
        // Redirect to SSLCommerz gateway
        window.location.href = response.data.gateway_url;
      }
      return response.data;
    } catch (err: any) {
      error.value = err.response?.data?.message || err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const updateMember = async (id: number, memberData: Partial<Member>) => {
    try {
      await $apiClient.put(`/members/${id}`, memberData);
      await fetchMembers();
    } catch (err: any) {
      error.value = err.message;
      throw err;
    }
  };

  const updateMyMembership = async (memberData: Partial<Member>) => {
    loading.value = true;
    try {
      const response = await $apiClient.put("/my-membership", memberData);
      member.value = response.data.member;
      error.value = null;
      return member.value;
    } catch (err: any) {
      error.value = err.response?.data?.message || err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const updateMemberStatus = async (
    id: number,
    status: "Active" | "Inactive",
    activateAt: string | null = null,
  ) => {
    try {
      await $apiClient.patch(`/members/${id}/status`, { status, activateAt });
      await fetchMembers(); // optionally refresh list
    } catch (err: any) {
      error.value = err.message;
      throw err;
    }
  };

  const updateMemberLmNo = async (
    id: number,
    lm_no: number,
    params: object,
  ) => {
    try {
      await $apiClient.patch(`/members/${id}/lm-no`, { lm_no });
      await fetchMembers(params); // optionally refresh list
    } catch (err: any) {
      error.value = err.message;
      throw err;
    }
  };

  const submitAttachments = async (memberId: number, formData: FormData) => {
    try {
      loading.value = true;
      const response = await $apiClient.post(
        `/members/${memberId}/attachments`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );
      await fetchMember(memberId);
      return response.data;
    } catch (err: any) {
      error.value = err.response?.data?.message || err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const submitAttachmentsForLifeMember = async (
    memberId: number,
    formData: FormData,
  ) => {
    try {
      loading.value = true;
      const response = await $apiClient.post(
        `/members/${memberId}/attachments-for-life-member`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );
      await fetchMember(memberId);
      return response.data;
    } catch (err: any) {
      error.value = err.response?.data?.message || err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const sendSmsToMember = async (memberId: number, params: object = {}) => {
    try {
      loading.value = true;
      const response = await $apiClient.post(
        `/members/${memberId}/send-sms`,
        params,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );
      await fetchMember(memberId);
      return response.data;
    } catch (err: any) {
      error.value = err.response?.data?.message || err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const deleteMember = async (id: number) => {
    try {
      await $apiClient.delete(`/members/${id}`);
      await fetchMembers();
    } catch (err: any) {
      error.value = err.message;
      throw err;
    }
  };

  const createChamber = async (chamberData: Chamber) => {
    try {
      await $apiClient.post("/chambers", chamberData);
      if (member.value?.id) {
        await fetchMember(member.value.id);
      }
    } catch (err: any) {
      error.value = err.message;
      throw err;
    }
  };

  const updateChamber = async (id: number, chamberData: Partial<Chamber>) => {
    try {
      await $apiClient.put(`/chambers/${id}`, chamberData);
      if (member.value?.id) {
        await fetchMember(member.value.id);
      }
    } catch (err: any) {
      error.value = err.message;
      throw err;
    }
  };

  const deleteChamber = async (id: number) => {
    try {
      await $apiClient.delete(`/chambers/${id}`);
      if (member.value?.id) {
        await fetchMember(member.value.id);
      }
    } catch (err: any) {
      error.value = err.message;
      throw err;
    }
  };

  const exportMembersExcel = async (params = {}) => {
    loading.value = true;
    try {
      const response = await $apiClient.get("/members-export", {
        params,
        responseType: "blob",
        headers: {
          Accept:
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        },
      });

      // filename try from Content-Disposition
      const cd = response.headers?.["content-disposition"] || "";
      const match = cd.match(/filename="?([^"]+)"?/i);
      const filename = match?.[1] || "members.xlsx";

      const blob = new Blob([response.data], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });

      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);

      error.value = null;
      return true;
    } catch (err: unknown) {
      const e = err as any;
      error.value = e?.response?.data?.message || e?.message || "Export failed";
      throw err;
    } finally {
      loading.value = false;
    }
  };

  return {
    members,
    lifeMembers,
    generalMembers,
    member,
    loading,
    error,
    fetchMembers,
    fetchMemberList,
    fetchLifeMembers,
    fetchGeneralMembers,
    fetchMember,
    fetchMyMembership,
    createMember,
    updateMember,
    updateMyMembership,
    updateMemberStatus,
    updateMemberLmNo,
    deleteMember,
    createChamber,
    updateChamber,
    deleteChamber,
    submitPaymentInfo,
    initiateSslCommerzPayment,
    submitAttachments,
    submitAttachmentsForLifeMember,
    sendSmsToMember,
    exportMembersExcel,
  };
});
