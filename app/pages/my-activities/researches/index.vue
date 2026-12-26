<script setup lang="ts">
definePageMeta({
  layout: "app",
  middleware: "auth",
  requiresAuth: true,
});

const researchStore = useResearchStore();

// Async Data Fetch (ডেটা store-এ থাকে; টেমপ্লেট সরাসরি store পড়ে যাতে রিফ্রেশের পর আপডেট হয়)
const { data } = await useAsyncData("my-researches", async () => {
  const result = await researchStore.fetchMyResearches();
  return result ?? [];
});

// Set researches if Data Exists
if (Array.isArray(data)) {
  researchStore.researches = data;
}

// File Input
const fileInput = ref<HTMLInputElement | null>(null);
const selectedResearchId = ref<number | null>(null);
const selectedFileName = ref<string | null>(null);

const triggerFileInput = (id: number) => {
  selectedResearchId.value = id;
  fileInput.value?.click();
};

const handleFileChange = async (event: Event) => {
  const target = event.target as HTMLInputElement;
  if (target.files && target.files[0]) {
    const file = target.files[0];
    selectedFileName.value = file.name;

    try {
      if (selectedResearchId.value !== null) {
        await researchStore.updateResearch(selectedResearchId.value, { file });
        alert("File uploaded successfully!");
        await researchStore.fetchMyResearches();
      }
    } catch (error) {
      alert("File upload failed!");
    } finally {
      target.value = "";
      selectedFileName.value = null;
    }
  }
};

const fmtDate = (d: string) => new Date(d).toLocaleDateString("en-GB");
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="My Researches"
      :crumbs="[
        { label: 'Dashboard', to: '/dashboard' },
        { label: 'My Activities', to: '/my-activities' },
        { label: 'Researches' },
      ]"
    >
      <BackButton />
      <NuxtLink to="/my-activities/researches/add" class="ui-btn-primary">
        <i class="far fa-plus"></i> Add New
      </NuxtLink>
    </UiPanelHead>

    <input ref="fileInput" type="file" accept=".pdf, .doc, .docx" class="hidden" @change="handleFileChange" />

    <LoaderCommon v-if="researchStore.loading" />

    <UiEmpty v-else-if="researchStore.error" tone="error" :message="researchStore.error" />

    <UiEmpty v-else-if="!researchStore.researches.length" icon="fa-flask" message="No research found" />

    <template v-else>
      <!-- Desktop: টেবিল -->
      <div class="ui-card hidden overflow-x-auto md:block">
        <table class="min-w-full text-left text-sm">
          <thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600">
            <tr>
              <th class="px-4 py-3">#</th>
              <th class="px-4 py-3">Title</th>
              <th class="px-4 py-3">Category</th>
              <th class="px-4 py-3">Tags</th>
              <th class="px-4 py-3">Status</th>
              <th class="px-4 py-3">Created At</th>
              <th class="px-4 py-3">Attachment</th>
              <th class="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(research, index) in researchStore.researches"
              :key="research.id"
              class="border-t border-ink-100 align-top hover:bg-ink-50"
            >
              <td class="px-4 py-3 text-ink-600">{{ index + 1 }}</td>
              <td class="max-w-xs px-4 py-3 font-semibold text-ink-900">{{ research.title }}</td>
              <td class="px-4 py-3 text-ink-700">{{ research.category }}</td>
              <td class="px-4 py-3">
                <div class="flex flex-wrap gap-1">
                  <span
                    v-for="(tag, idx) in research.tags"
                    :key="idx"
                    class="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700"
                    >{{ tag }}</span
                  >
                </div>
              </td>
              <td class="px-4 py-3"><MyResearchStatusBadge :status="research.status" /></td>
              <td class="whitespace-nowrap px-4 py-3 text-ink-700">{{ fmtDate(research.created_at) }}</td>
              <td class="px-4 py-3">
                <MyResearchAttachment
                  :file="research.file"
                  :file-name="selectedFileName"
                  @pick="triggerFileInput(research.id)"
                />
              </td>
              <td class="px-4 py-3">
                <div class="flex gap-2">
                  <NuxtLink
                    :to="`/my-activities/researches/${research.id}/show`"
                    class="flex size-9 items-center justify-center rounded-full border border-ink-200 text-ink-900 transition-colors hover:border-brand-600 hover:text-brand-600"
                    title="View"
                    aria-label="View"
                  >
                    <i class="far fa-eye"></i>
                  </NuxtLink>
                  <NuxtLink
                    :to="`/my-activities/researches/${research.id}/edit`"
                    class="flex size-9 items-center justify-center rounded-full border border-ink-200 text-ink-900 transition-colors hover:border-brand-600 hover:text-brand-600"
                    title="Edit"
                    aria-label="Edit"
                  >
                    <i class="far fa-edit"></i>
                  </NuxtLink>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Mobile: কার্ড -->
      <ul class="space-y-3 md:hidden">
        <li v-for="research in researchStore.researches" :key="research.id" class="ui-card space-y-3 p-4">
          <div class="flex items-start justify-between gap-3">
            <p class="min-w-0 break-words font-extrabold text-ink-900">{{ research.title }}</p>
            <MyResearchStatusBadge :status="research.status" class="shrink-0" />
          </div>
          <p class="text-xs text-ink-600">
            <span v-if="research.category">{{ research.category }} · </span>{{ fmtDate(research.created_at) }}
          </p>
          <div v-if="research.tags?.length" class="flex flex-wrap gap-1">
            <span
              v-for="(tag, idx) in research.tags"
              :key="idx"
              class="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700"
              >{{ tag }}</span
            >
          </div>
          <MyResearchAttachment
            :file="research.file"
            :file-name="selectedFileName"
            @pick="triggerFileInput(research.id)"
          />
          <div class="flex gap-2 border-t border-ink-100 pt-3">
            <NuxtLink :to="`/my-activities/researches/${research.id}/show`" class="ui-btn-outline flex-1 !py-2">
              <i class="far fa-eye"></i> View
            </NuxtLink>
            <NuxtLink :to="`/my-activities/researches/${research.id}/edit`" class="ui-btn-outline flex-1 !py-2">
              <i class="far fa-edit"></i> Edit
            </NuxtLink>
          </div>
        </li>
      </ul>
    </template>
  </div>
</template>
