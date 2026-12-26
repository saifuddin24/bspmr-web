<script setup lang="ts">
// লজিক আগের applications/[id]/show.vue-র মতোই; শুধু ডিজাইন নতুন (admin layout)।
// চিঠির ফরম্যাট ও print আচরণ অপরিবর্তিত।
definePageMeta({
  layout: "admin",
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
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="Application Details"
      :crumbs="[
        { label: 'Admin', to: '/admin' },
        { label: 'Applications', to: '/applications' },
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

    <!-- Letter Format -->
    <div
      v-else-if="applicationStore?.application"
      id="application-letter"
      class="ui-card mx-auto max-w-3xl p-6 text-ink-900 md:p-10 print:max-w-none print:rounded-none print:border-0 print:p-0"
    >
      <!-- Date -->
      <div class="mb-1 text-left">
        <p>
          {{
            new Date(applicationStore?.application.created_at).toLocaleDateString(
              "en-GB",
              { day: "2-digit", month: "long", year: "numeric" }
            )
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
        <p class="break-words font-semibold">
          Subject: {{ applicationStore?.application.subject }}
        </p>
      </div>

      <!-- CC (optional) -->
      <div v-if="applicationStore?.application.cc" class="mt-6">
        <p><strong>CC:</strong> {{ applicationStore?.application.cc }}</p>
      </div>

      <!-- Salutation -->
      <div class="mb-4">
        <p>Sir,</p>
      </div>

      <!-- Body -->
      <div
        class="prose-bspmr mb-6 break-words text-justify leading-relaxed"
        v-html="applicationStore?.application.description"
      ></div>

      <!-- Closing -->
      <div class="mb-12">
        <p>Therefore, I pray and hope that you would kindly consider my application.</p>
      </div>

      <!-- Signature -->
      <div class="text-left">
        <p class="mb-8">Yours,</p>
        <p class="font-semibold">{{ applicationStore?.application.member_name }}</p>
        <p class="text-sm">{{ applicationStore?.application.designation }}</p>
        <p class="text-sm">{{ applicationStore?.application.institute }}</p>
      </div>

      <!-- Status (প্রিন্টে লুকানো) -->
      <div class="mt-6 border-t border-ink-100 pt-4 print:hidden">
        <p class="flex items-center gap-2 text-sm">
          <strong>Status:</strong>
          <span
            class="rounded-full px-2.5 py-1 text-xs font-bold"
            :class="{
              'bg-amber-50 text-amber-700': applicationStore?.application.status === 'Pending',
              'bg-green-50 text-green-700': applicationStore?.application.status === 'Approved',
              'bg-red-50 text-red-700': applicationStore?.application.status === 'Rejected',
            }"
          >
            {{ applicationStore?.application.status }}
          </span>
        </p>
      </div>
    </div>
  </div>
</template>
