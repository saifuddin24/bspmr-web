<script setup lang="ts">
// লজিক আগের event/abstracts.vue-র মতোই; শুধু ডিজাইন নতুন
// (alert → toast; ফাইল আপলোড/রিফ্রেশ একই)
const props = defineProps({
  event: { type: Object, required: true },
});

const loading = ref();
const eventAbstractStore = useEventAbstractStore();

watch(
  () => ({ ...props.event }),

  async function (event) {
    if (event.id) {
      loading.value = true;
      await eventAbstractStore.fetchAllAbstractResponse(event.id);
      loading.value = false;
    }
  },
  { immediate: true }
);

// File Input Reference
const fileInput = ref<HTMLInputElement | null>(null);
const selectedArticleId = ref<number | null>(null);
const selectedFileName = ref<string | null>(null);

// Trigger File Input
const triggerFileInput = (articleId: number) => {
  selectedArticleId.value = articleId;
  fileInput.value?.click();
};

// Handle File Change
const handleFileChange = async (event: Event) => {
  const target = event.target as HTMLInputElement;
  if (target.files && target.files[0]) {
    const file = target.files[0];
    selectedFileName.value = file.name; // Display File Name

    try {
      if (selectedArticleId.value !== null) {
        await eventAbstractStore.uploadAbstractResponseFile(
          props.event.id,
          selectedArticleId.value,
          file
        );
        toast.success("File uploaded successfully!");
        await eventAbstractStore.fetchAllAbstractResponse(props.event.id);
      }
    } catch (error) {
      toast.error("File upload failed!");
    } finally {
      // Clear the input value
      target.value = "";
      selectedFileName.value = null;
    }
  }
};
</script>

<template>
  <div class="space-y-4">
    <input
      ref="fileInput"
      type="file"
      accept=".pdf, .docx, .doc"
      class="hidden"
      @change="handleFileChange"
    />

    <LoaderCommon v-if="loading" />

    <template v-else-if="eventAbstractStore.abstract_responses?.length > 0">
      <!-- Desktop / md+ : table -->
      <div class="ui-card hidden overflow-x-auto md:block">
        <table class="min-w-full text-sm">
          <thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600">
            <tr>
              <th class="px-4 py-3 text-left">#</th>
              <th class="px-4 py-3 text-left">Title</th>
              <th class="px-4 py-3 text-left">Tags</th>
              <th class="px-4 py-3 text-left">Created At</th>
              <th class="px-4 py-3 text-center">Attachment</th>
              <th class="px-4 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(eventAbstract, index) in eventAbstractStore.abstract_responses"
              :key="eventAbstract.id"
              class="border-t border-ink-100 align-top hover:bg-ink-50"
            >
              <td class="px-4 py-3 text-ink-600">{{ index + 1 }}</td>
              <td class="px-4 py-3 font-semibold text-ink-900">{{ eventAbstract.title }}</td>
              <td class="px-4 py-3">
                <span
                  v-for="(tag, idx) in eventAbstract.tags"
                  :key="idx"
                  class="mb-1 mr-1 inline-block rounded-full bg-brand-50 px-2.5 py-1 text-xs font-bold text-brand-700"
                >
                  {{ tag }}
                </span>
              </td>
              <td class="whitespace-nowrap px-4 py-3">
                {{ new Date(eventAbstract.created_at).toLocaleDateString("en-GB") }}
              </td>

              <!-- Attachment Column -->
              <td class="px-4 py-3">
                <div v-if="eventAbstract.file" class="flex flex-col items-center gap-2">
                  <a :href="eventAbstract.file" target="_blank" class="font-bold text-brand-700 hover:underline">
                    View File
                  </a>
                  <button
                    type="button"
                    class="rounded-full border border-ink-200 px-4 py-1.5 text-xs font-bold text-ink-900 transition-colors hover:border-ink-900"
                    @click="triggerFileInput(eventAbstract.id)"
                  >
                    Replace
                  </button>
                </div>

                <div v-else class="flex flex-col items-center gap-2">
                  <button
                    type="button"
                    class="rounded-full bg-brand-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-brand-700"
                    @click="triggerFileInput(eventAbstract.id)"
                  >
                    Attachment
                  </button>
                  <!-- Selected File Name Display -->
                  <span v-if="selectedFileName" class="text-xs text-ink-500">
                    {{ selectedFileName }}
                  </span>
                </div>
              </td>

              <td class="px-4 py-3">
                <div class="flex justify-center">
                  <NuxtLink
                    :to="`/event-list/${event.id}/submitted-abstracts/${eventAbstract.id}`"
                    class="inline-flex size-9 items-center justify-center rounded-full border border-ink-200 text-ink-700 transition-colors hover:border-ink-900 hover:text-ink-900"
                    title="View"
                    aria-label="View abstract"
                  >
                    <i class="fas fa-eye"></i>
                  </NuxtLink>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Mobile / < md : stacked cards -->
      <div class="space-y-3 md:hidden">
        <article
          v-for="(eventAbstract, index) in eventAbstractStore.abstract_responses"
          :key="eventAbstract.id"
          class="ui-card space-y-3 p-4"
        >
          <div>
            <p class="text-xs font-bold text-ink-500">
              #{{ index + 1 }} ·
              {{ new Date(eventAbstract.created_at).toLocaleDateString("en-GB") }}
            </p>
            <h3 class="break-words text-base font-extrabold text-ink-900">{{ eventAbstract.title }}</h3>
            <div v-if="eventAbstract.tags?.length" class="mt-2 flex flex-wrap gap-1.5">
              <span
                v-for="(tag, idx) in eventAbstract.tags"
                :key="idx"
                class="inline-block rounded-full bg-brand-50 px-2.5 py-1 text-xs font-bold text-brand-700"
              >
                {{ tag }}
              </span>
            </div>
          </div>
          <div class="flex flex-wrap items-center gap-3 border-t border-ink-100 pt-3">
            <template v-if="eventAbstract.file">
              <a :href="eventAbstract.file" target="_blank" class="text-sm font-bold text-brand-700 hover:underline">
                View File
              </a>
              <button
                type="button"
                class="rounded-full border border-ink-200 px-4 py-1.5 text-xs font-bold text-ink-900 transition-colors hover:border-ink-900"
                @click="triggerFileInput(eventAbstract.id)"
              >
                Replace
              </button>
            </template>
            <template v-else>
              <button
                type="button"
                class="rounded-full bg-brand-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-brand-700"
                @click="triggerFileInput(eventAbstract.id)"
              >
                Attachment
              </button>
              <span v-if="selectedFileName" class="text-xs text-ink-500">{{ selectedFileName }}</span>
            </template>
            <NuxtLink
              :to="`/event-list/${event.id}/submitted-abstracts/${eventAbstract.id}`"
              class="ml-auto inline-flex size-9 items-center justify-center rounded-full border border-ink-200 text-ink-700 transition-colors hover:border-ink-900 hover:text-ink-900"
              title="View"
              aria-label="View abstract"
            >
              <i class="fas fa-eye"></i>
            </NuxtLink>
          </div>
        </article>
      </div>
    </template>

    <UiEmpty v-else icon="fa-file-alt" message="No articles found" />

    <div class="flex justify-center">
      <NuxtLink :to="`/events/${event.id}/abstracts/form`" class="ui-btn-outline">
        <i class="far fa-plus"></i> Add New Abstract
      </NuxtLink>
    </div>
  </div>
</template>
