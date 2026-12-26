<script setup lang="ts">
// লজিক আগের member/Attachment.vue-র মতোই; শুধু টেমপ্লেট/স্টাইল নতুন
const router = useRouter();

const props = defineProps<{
  member: any;
  redirectPath?: string;
}>();

const memberStore = useMemberStore();

const loading = ref(false);
const formError = ref<string | null>(null);

const bmdcCertificate = ref<File | null>(null);
const fcpsOrMd = ref<File | null>(null);

const submitForm = async () => {
  formError.value = null;

  if (!bmdcCertificate.value) {
    formError.value = "BMDC Certificate is required.";
    return;
  }
  if (props.member.member_type === "Life Member" && !fcpsOrMd.value) {
    formError.value = "FCPS/MD Certificate is required.";
    return;
  }
  if (props.member.member_type === "General Member" && !fcpsOrMd.value) {
    formError.value =
      "FCPS Part 1 Congratulations Letter or MD Joining Letter is required.";
    return;
  }

  const formData = new FormData();
  formData.append("bmdc_certificate", bmdcCertificate.value);

  if (props.member.member_type === "Life Member") {
    formData.append("fcps_or_md_certificate", fcpsOrMd.value as File);
  } else if (props.member.member_type === "General Member") {
    formData.append("fcps_or_md_letter", fcpsOrMd.value as File);
  }

  try {
    loading.value = true;
    await memberStore.submitAttachments(props.member.id, formData);
    toast.success("Attachments submitted successfully.");

    if (props.redirectPath) {
      router.push(props.redirectPath);
    }
  } catch (err) {
    toast.error("Failed to submit attachments.");
  } finally {
    loading.value = false;
  }
};

const onFile = (e: Event, target: "bmdc" | "fcps") => {
  const file = (e.target as HTMLInputElement).files?.[0] ?? null;
  if (target === "bmdc") bmdcCertificate.value = file;
  else fcpsOrMd.value = file;
};
</script>

<template>
  <div class="space-y-6">
    <!-- Member Basic Info -->
    <div class="ui-card p-5 md:p-8">
      <h3 class="mb-4 text-lg font-extrabold text-ink-900">Member Information</h3>
      <dl class="grid grid-cols-1 gap-x-6 gap-y-3 text-sm md:grid-cols-2">
        <div>
          <dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Name</dt>
          <dd class="font-semibold text-ink-900">{{ member.user?.name || "N/A" }}</dd>
        </div>
        <div>
          <dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Phone</dt>
          <dd class="font-semibold text-ink-900">{{ member.user?.phone || "N/A" }}</dd>
        </div>
        <div>
          <dt class="text-xs font-bold uppercase tracking-wide text-ink-600">Member Type</dt>
          <dd class="font-semibold text-ink-900">{{ member.member_type }}</dd>
        </div>
        <div>
          <dt class="text-xs font-bold uppercase tracking-wide text-ink-600">BMDC Reg No</dt>
          <dd class="font-semibold text-ink-900">{{ member.bmdc_reg_no || "N/A" }}</dd>
        </div>
      </dl>

      <!-- Documents Preview Box -->
      <div
        v-if="
          member.attachments?.bmdc_certificate ||
          member.attachments?.fcps_or_md_certificate ||
          member.attachments?.fcps_or_md_letter
        "
        class="mt-5 space-y-3 rounded-2xl border border-green-200 bg-green-50 p-4 md:p-5"
      >
        <p class="flex items-center justify-center gap-2 text-center font-bold text-green-700">
          <i class="far fa-check-circle"></i> Documents already uploaded
        </p>

        <div v-if="member.attachments?.bmdc_certificate">
          <p class="text-sm text-ink-600">BMDC Certificate:</p>
          <a
            :href="member.attachments.bmdc_certificate"
            target="_blank"
            class="text-sm font-bold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800"
          >
            View BMDC
          </a>
        </div>

        <div
          v-if="
            member.member_type === 'Life Member' &&
            member.attachments?.fcps_or_md_certificate
          "
        >
          <p class="text-sm text-ink-600">FCPS/MD Certificate:</p>
          <a
            :href="member.attachments.fcps_or_md_certificate"
            target="_blank"
            class="text-sm font-bold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800"
          >
            View FCPS/MD
          </a>
        </div>

        <div
          v-else-if="
            member.member_type === 'General Member' &&
            member.attachments?.fcps_or_md_letter
          "
        >
          <p class="text-sm text-ink-600">FCPS Part 1 Letter / MD Joining Letter:</p>
          <a
            :href="member.attachments.fcps_or_md_letter"
            target="_blank"
            class="text-sm font-bold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800"
          >
            View Letter
          </a>
        </div>
      </div>
    </div>

    <LoaderCommon v-if="loading" />

    <!-- Attachment Form -->
    <form v-else @submit.prevent="submitForm" class="ui-card space-y-5 p-5 md:p-8">
      <h4 class="text-lg font-extrabold text-ink-900">Upload the required documents</h4>

      <div
        v-if="formError"
        class="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700"
      >
        {{ formError }}
      </div>

      <!-- BMDC Certificate -->
      <div>
        <label class="ui-label">
          BMDC Certificate<span class="text-brand-600">*</span>
        </label>
        <input
          type="file"
          accept=".jpg,.jpeg,.png,.webp,.pdf"
          @change="onFile($event, 'bmdc')"
          class="ui-input"
        />
        <div v-if="member.attachments?.bmdc_certificate" class="mt-1.5 text-sm">
          <p class="text-ink-600">Already uploaded:</p>
          <a
            :href="member.attachments.bmdc_certificate"
            target="_blank"
            class="font-bold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800"
          >
            View Existing
          </a>
        </div>
      </div>

      <!-- FCPS/MD or Letter -->
      <div>
        <label class="ui-label">
          {{
            member.member_type === "Life Member"
              ? "FCPS/MD Certificate"
              : "FCPS Part 1 Congratulations Letter / MD Joining Letter"
          }}<span class="text-brand-600">*</span>
        </label>
        <input
          type="file"
          accept=".jpg,.jpeg,.png,.webp,.pdf"
          @change="onFile($event, 'fcps')"
          class="ui-input"
        />
        <div
          v-if="
            member.member_type === 'Life Member' &&
            member.attachments?.fcps_or_md_certificate
          "
          class="mt-1.5 text-sm"
        >
          <p class="text-ink-600">Already uploaded:</p>
          <a
            :href="member.attachments.fcps_or_md_certificate"
            target="_blank"
            class="font-bold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800"
          >
            View Existing
          </a>
        </div>
        <div
          v-else-if="
            member.member_type === 'General Member' &&
            member.attachments?.fcps_or_md_letter
          "
          class="mt-1.5 text-sm"
        >
          <p class="text-ink-600">Already uploaded:</p>
          <a
            :href="member.attachments.fcps_or_md_letter"
            target="_blank"
            class="font-bold text-brand-700 underline decoration-brand-200 underline-offset-2 hover:text-brand-800"
          >
            View Existing
          </a>
        </div>
      </div>

      <!-- Submit -->
      <div class="flex justify-center">
        <button type="submit" class="ui-btn-primary px-8" :disabled="loading">
          {{ loading ? "Uploading..." : "Submit Attachments" }}
        </button>
      </div>
    </form>
  </div>
</template>
