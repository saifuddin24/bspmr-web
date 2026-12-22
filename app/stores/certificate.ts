// stores/certificate.ts
import { useNuxtApp } from "#app";
import type { AxiosInstance } from "axios";
import { defineStore } from "pinia";
import { ref } from "vue";

type Certificate = {
  code: string;
  event: { id: number | string; name: string };
  name_on_certificate: string;
  issued_at: string | null;
  download_url?: string;
};

type IssuePayload = {
  registration_ids?: number[];
  force_regenerate?: boolean;
};

type IssueResult = {
  event_id: number | string;
  requested: number;
  created: number;
  skipped: number;
  skipped_reasons?: Record<string, string>;
};

// NEW: Public show meta type
type CertificateMeta = {
  code: string;
  event: { id: number | string; name: string; started_date?: string | null };
  name_on_certificate: string;
  issued_at: string | null;
  has_file: boolean;
  download_url: string;
  // NEW:
  template?: {
    background_image_path: string | null;
    background_image_url: string | null;
    signers: Array<{
      name: string;
      designation?: string | null;
      sort_order?: number;
      signature_image_path?: string | null;
      signature_image_url?: string | null;
    }>;
  };
};

// NEW: ===== Template types (for /events/{event}/certificate-template) =====
type TemplateDTO = {
  id: number;
  event_id: number | string;
  background_image_path: string | null;
  background_image_url: string | null;
};
type SignerDTO = {
  id?: number;
  name: string;
  designation?: string | null;
  sort_order?: number;
  signature_image_path?: string | null;
  signature_image_url?: string | null;
};
type TemplateResponse = {
  template: TemplateDTO | null;
  signers: SignerDTO[];
};
type UpsertSignerInput = {
  name: string;
  designation?: string | null;
  sort_order?: number;
  // one of the following (new file or existing path)
  signatureFile?: File | null;
  signature_image_path?: string | null;
};
type UpsertTemplateInput = {
  backgroundFile?: File | null;
  signers?: UpsertSignerInput[];
  settings?: Object; // NEW: settings object
};
// NEW: ===== /Template types end =====

export const useCertificateStore = defineStore("certificate", () => {
  const certificates = ref<Certificate[]>([]);
  const issueResult = ref<IssueResult | null>(null);

  const loading = ref<boolean>(false); // for listing / public show
  const issuing = ref<boolean>(false); // for issuing
  const error = ref<string | null>(null);

  // NEW: template states
  const tpl = ref<TemplateDTO | null>(null);
  const tplSigners = ref<SignerDTO[]>([]);
  const tplLoading = ref<boolean>(false);
  const tplSaving = ref<boolean>(false);

  const { $apiClient }: { $apiClient: AxiosInstance } = useNuxtApp();

  // Helper: fallback download URL if API didn't send one
  const toDownloadUrl = (code: string) => {
    const base = ($apiClient?.defaults as any)?.baseURL || "";
    // Ensure no double slashes
    return `${base.replace(/\/+$/, "")}/certificates/${code}/download`;
  };

  /**
   * GET /my/certificates
   * Logged-in user's certificates
   */
  const fetchMyCertificates = async () => {
    loading.value = true;
    error.value = null;
    try {
      const res = await $apiClient.get<Certificate[]>("/my/certificates");
      const rows = Array.isArray(res?.data) ? res.data : [];
      // Ensure each row has a download_url
      certificates.value = rows.map((r) => ({
        ...r,
        download_url: r.download_url || toDownloadUrl(r.code),
      }));
      return certificates.value;
    } catch (err: any) {
      error.value =
        err?.response?.data?.message ||
        err?.message ||
        "Failed to load certificates.";
      certificates.value = [];
      return [];
    } finally {
      loading.value = false;
    }
  };

  /**
   * POST /events/{event}/certificates/issue
   * Bulk issue (optionally for a given list of registration IDs)
   */
  const issueCertificates = async (
    eventId: number | string,
    payload: IssuePayload = {}
  ) => {
    issuing.value = true;
    error.value = null;
    try {
      const res = await $apiClient.post<IssueResult>(
        `/events/${eventId}/certificates/issue`,
        payload
      );
      issueResult.value = res.data || null;
      return issueResult.value;
    } catch (err: any) {
      error.value =
        err?.response?.data?.message || err?.message || "Issuing failed.";
      issueResult.value = null;
      throw err;
    } finally {
      issuing.value = false;
    }
  };

  // NEW: GET /certificates/{code} → public show (meta)
  const fetchCertificate = async (
    code: string
  ): Promise<CertificateMeta | null> => {
    loading.value = true;
    error.value = null;
    try {
      const res = await $apiClient.get<Omit<CertificateMeta, "download_url">>(
        `/certificates/${code}`
      );
      const meta = res?.data;
      if (!meta) return null;
      return {
        ...meta,
        download_url: toDownloadUrl(meta.code),
      };
    } catch (err: any) {
      error.value =
        err?.response?.data?.message ||
        err?.message ||
        "Failed to load certificate.";
      return null;
    } finally {
      loading.value = false;
    }
  };

  // NEW: ================= Template APIs =================

  /**
   * GET /events/{event}/certificate-template  — দেখা
   */
  const fetchTemplate = async (
    eventId: number | string
  ): Promise<TemplateResponse> => {
    tplLoading.value = true;
    error.value = null;
    try {
      const res = await $apiClient.get<TemplateResponse>(
        `/events/${eventId}/certificate-template`
      );
      tpl.value = res.data?.template ?? null;
      tplSigners.value = res.data?.signers ?? [];
      return res.data;
    } catch (err: any) {
      error.value =
        err?.response?.data?.message ||
        err?.message ||
        "Failed to load template.";
      tpl.value = null;
      tplSigners.value = [];
      return { template: null, signers: [] };
    } finally {
      tplLoading.value = false;
    }
  };

  /**
   * POST /events/{event}/certificate-template — তৈরি/আপডেট (upsert)
   * Accepts: backgroundFile + signers[]
   */
  const upsertTemplate = async (
    eventId: number | string,
    input: UpsertTemplateInput = {}
  ): Promise<TemplateResponse> => {
    tplSaving.value = true;
    error.value = null;
    try {
      const fd = new FormData();

      if (input.backgroundFile) {
        fd.append("background", input.backgroundFile);
      }

      if (Array.isArray(input.signers)) {
        input.signers.forEach((s, i) => {
          if (s.name) fd.append(`signers[${i}][name]`, s.name);
          if (s.designation)
            fd.append(`signers[${i}][designation]`, s.designation);
          fd.append(`signers[${i}][sort_order]`, String(s.sort_order ?? 0));

          if (s.signatureFile) {
            fd.append(`signers[${i}][signature]`, s.signatureFile);
          } else if (s.signature_image_path) {
            fd.append(
              `signers[${i}][signature_image_path]`,
              s.signature_image_path
            );
          }
        });
      }

      if (typeof input.settings == "object" && input.settings !== null) {
        Object.keys(input.settings).forEach((key) => {
          fd.append(
            `settings[${key}]`,
            encodeURIComponent(String((input.settings as any)[key]) || "")
          );
        });
      }

      const res = await $apiClient.post<TemplateResponse>(
        `/events/${eventId}/certificate-template`,
        fd,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      tpl.value = res.data?.template ?? null;
      tplSigners.value = res.data?.signers ?? [];
      return res.data;
    } catch (err: any) {
      error.value =
        err?.response?.data?.message ||
        err?.message ||
        "Failed to save template.";
      throw err;
    } finally {
      tplSaving.value = false;
    }
  };

  // NEW: ================= Template APIs end ==============

  const resetIssueResult = () => {
    issueResult.value = null;
  };

  return {
    certificates,
    issueResult,
    loading,
    issuing,
    error,

    fetchMyCertificates,
    issueCertificates,
    fetchCertificate, // public show

    // NEW: template states + apis
    tpl,
    tplSigners,
    tplLoading,
    tplSaving,
    fetchTemplate, // GET /events/{event}/certificate-template
    upsertTemplate, // POST /events/{event}/certificate-template
    resetIssueResult,
  };
});
