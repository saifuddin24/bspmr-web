<script setup lang="ts">
definePageMeta({
  layout: "app",
  middleware: "auth",
  requiresAuth: true,
});

const route = useRoute();
const applicationStore = useApplicationsStore();

const loading = ref(true);
const error = ref<string | null>(null);

const fetchApplicationDetails = async () => {
  try {
    loading.value = true;
    await applicationStore.fetchApplication(Number(route.params.id));
  } catch (err: any) {
    error.value = err.message ?? "Failed to fetch application.";
  } finally {
    loading.value = false;
  }
};

const printApplication = () => {
  window.print();
};

onMounted(fetchApplicationDetails);
</script>

<template>
  <div class="mx-auto w-full max-w-3xl space-y-6">
    <UiPanelHead
      title="Application Details"
      :crumbs="[
        { label: 'Dashboard', to: '/dashboard' },
        { label: 'My Activities', to: '/my-activities' },
        { label: 'Applications', to: '/my-activities/applications' },
        { label: 'Show' },
      ]"
    >
      <BackButton />
      <button type="button" class="ui-btn-primary" @click="printApplication">
        <i class="far fa-print"></i> Print
      </button>
    </UiPanelHead>

    <!-- Loading / Error -->
    <LoaderCommon v-if="loading" />
    <UiEmpty v-else-if="error" tone="error" icon="fa-exclamation-circle" :message="error" />

    <!-- Letter Format (প্রিন্টে শুধু এই কার্ড থাকে) -->
    <div
      v-else-if="applicationStore?.application"
      id="application-letter"
      class="ui-card p-6 text-ink-900 md:p-10 print:rounded-none print:border-0 print:p-0"
    >
      <!-- Date -->
      <div class="mb-4 text-left">
        <p>
          {{
            new Date(applicationStore?.application.created_at).toLocaleDateString("en-GB", {
              day: "2-digit",
              month: "long",
              year: "numeric",
            })
          }}
        </p>
      </div>

      <!-- To -->
      <div class="mb-6">
        <p class="mb-1">To,</p>
        <p>{{ applicationStore?.application.committee }}</p>
      </div>

      <!-- Subject -->
      <div class="mb-6">
        <p class="font-bold">Subject: {{ applicationStore?.application.subject }}</p>
      </div>

      <!-- CC (optional) -->
      <div v-if="applicationStore?.application.cc" class="mb-6">
        <p><strong>CC:</strong> {{ applicationStore?.application.cc }}</p>
      </div>

      <!-- Salutation -->
      <div class="mb-4">
        <p>Sir,</p>
      </div>

      <!-- Body -->
      <div class="prose-bspmr mb-6 text-justify leading-relaxed" v-html="applicationStore?.application.description"></div>

      <!-- Closing -->
      <div class="mb-12">
        <p>Therefore, I pray and hope that you would kindly consider my application.</p>
      </div>

      <!-- Signature -->
      <div class="text-left">
        <p class="mb-8">Yours,</p>
        <p class="font-bold">{{ applicationStore?.application.member_name }}</p>
        <p class="text-sm text-ink-600">{{ applicationStore?.application.designation }}</p>
        <p class="text-sm text-ink-600">{{ applicationStore?.application.institute }}</p>
      </div>

      <!-- Status -->
      <div class="mt-8 flex items-center gap-2 border-t border-ink-100 pt-5 print:hidden">
        <strong class="text-sm">Status:</strong>
        <MyActivityStatusBadge :status="applicationStore?.application.status" />
      </div>
    </div>
  </div>
</template>
