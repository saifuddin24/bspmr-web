<script setup lang="ts">
// লজিক আগের member/ForLifeModal.vue-র মতোই; শুধু টেমপ্লেট/স্টাইল নতুন
const router = useRouter();

const props = defineProps<{
  member: any;
  show: boolean;
}>();

const emit = defineEmits<{
  (e: "close"): void;
}>();

const memberStore = useMemberStore();

const loading = ref(false);
const formError = ref<string | null>(null);

const fcpsOrMd = ref<File | null>(null);

const submitForm = async () => {
  formError.value = null;

  if (props.member.member_type === "Life Member" && !fcpsOrMd.value) {
    formError.value = "FCPS/MD Certificate is required.";
    return;
  }

  const formData = new FormData();
  formData.append("fcps_or_md_certificate", fcpsOrMd.value as File);

  try {
    loading.value = true;
    await memberStore.submitAttachmentsForLifeMember(props.member.id, formData);
    toast.success("Attachments submitted successfully.");

    router.push("my-membership/payment-for-life-member");
  } catch (err) {
    toast.error("Failed to submit attachments.");
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <Teleport to="body">
    <div
      v-if="show"
      class="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-ink-950/60 px-4 py-8 backdrop-blur-xs"
      @click.self="emit('close')"
    >
      <div class="relative w-full max-w-lg rounded-2xl bg-white p-5 shadow-2xl md:p-8">
        <h2 class="pr-10 text-xl font-extrabold text-ink-900">Add Attachment</h2>
        <button
          type="button"
          aria-label="Close"
          class="absolute right-4 top-4 flex size-9 items-center justify-center rounded-full text-ink-600 transition-colors hover:bg-ink-50 hover:text-brand-600"
          @click="emit('close')"
        >
          <i class="far fa-times text-lg"></i>
        </button>

        <div class="mt-4">
          <LoaderCommon v-if="loading" />

          <!-- Attachment Form -->
          <form v-else @submit.prevent="submitForm" class="space-y-5">
            <h4 class="text-base font-bold text-ink-900">Upload the required documents</h4>

            <div
              v-if="formError"
              class="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700"
            >
              {{ formError }}
            </div>

            <!-- FCPS/MD -->
            <div>
              <label class="ui-label">
                FCPS/MD Certificate
                <span class="text-brand-600">*</span>
              </label>
              <input
                type="file"
                accept=".jpg,.jpeg,.png,.webp,.pdf"
                @change="fcpsOrMd = ($event.target as HTMLInputElement).files?.[0] ?? null"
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
            </div>

            <!-- Submit -->
            <div class="flex justify-center">
              <button type="submit" class="ui-btn-primary px-8" :disabled="loading">
                {{ loading ? "Uploading..." : "Submit Attachments" }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </Teleport>
</template>
