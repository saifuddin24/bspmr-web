<script setup lang="ts">
// লজিক আগের event/MyAbstracts.vue-র মতোই; শুধু ডিজাইন নতুন
// (পুরনো ফাইলের definePageMeta কম্পোনেন্টে অকার্যকর ছিল, তাই বাদ)
const loading = ref();
const eventAbstractStore = useEventAbstractStore();

// File Input Reference
const fileInput = ref<HTMLInputElement | null>(null);
const selectedEventId = ref<number | null>(null);
const selectedArticleId = ref<number | null>(null);
const selectedFileName = ref<string | null>(null);

// Trigger File Input
const triggerFileInput = (eventId: number, articleId: number) => {
  selectedEventId.value = eventId;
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
          selectedEventId.value as any,
          selectedArticleId.value,
          file
        );
        alert("File uploaded successfully!");
        await eventAbstractStore.fetchMyAbstractResponse();
      }
    } catch (error) {
      alert("File upload failed!");
    } finally {
      // Clear the input value
      target.value = "";
      selectedFileName.value = null;
    }
  }
};

onMounted(async () => {
  loading.value = true;
  await eventAbstractStore.fetchMyAbstractResponse();
  loading.value = false;
});
</script>

<template>
  <section class="space-y-4">
    <input ref="fileInput" type="file" accept=".pdf, .docx, .doc" class="hidden" @change="handleFileChange" />

    <h2 class="text-xl font-extrabold text-ink-900">My Submitted Abstracts</h2>

    <LoaderCommon v-if="loading" />

    <template v-else-if="eventAbstractStore.my_abstract_responses?.length > 0">
      <!-- Desktop / md+ : table -->
      <div class="ui-card hidden overflow-x-auto md:block">
        <table class="min-w-full text-sm">
          <thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600">
            <tr>
              <th class="px-4 py-3 text-left">#</th>
              <th class="px-4 py-3 text-left">Event</th>
              <th class="px-4 py-3 text-left">Title</th>
              <th class="px-4 py-3 text-left">Created At</th>
              <th class="px-4 py-3 text-center">Attachment</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(eventAbstract, index) in eventAbstractStore.my_abstract_responses"
              :key="eventAbstract.id"
              class="border-t border-ink-100 hover:bg-ink-50"
            >
              <td class="px-4 py-3 text-ink-600">{{ index + 1 }}</td>
              <td class="px-4 py-3 font-semibold text-ink-900">{{ eventAbstract.event?.name }}</td>
              <td class="px-4 py-3">{{ eventAbstract.title }}</td>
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
                    @click="triggerFileInput(eventAbstract.event.id, eventAbstract.id)"
                  >
                    Replace
                  </button>
                </div>

                <div v-else class="flex flex-col items-center gap-2">
                  <button
                    type="button"
                    class="rounded-full bg-brand-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-brand-700"
                    @click="triggerFileInput(eventAbstract.event.id, eventAbstract.id)"
                  >
                    Attachment
                  </button>
                  <!-- Selected File Name Display -->
                  <span v-if="selectedFileName" class="text-xs text-ink-500">
                    {{ selectedFileName }}
                  </span>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Mobile / < md : stacked cards -->
      <div class="space-y-3 md:hidden">
        <article
          v-for="(eventAbstract, index) in eventAbstractStore.my_abstract_responses"
          :key="eventAbstract.id"
          class="ui-card space-y-3 p-4"
        >
          <div>
            <p class="text-xs font-bold text-ink-500">#{{ index + 1 }}</p>
            <h3 class="break-words text-base font-extrabold text-ink-900">{{ eventAbstract.title }}</h3>
            <p class="text-sm text-ink-600">{{ eventAbstract.event?.name }}</p>
            <p class="text-xs text-ink-500">
              {{ new Date(eventAbstract.created_at).toLocaleDateString("en-GB") }}
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-3 border-t border-ink-100 pt-3">
            <template v-if="eventAbstract.file">
              <a :href="eventAbstract.file" target="_blank" class="text-sm font-bold text-brand-700 hover:underline">
                View File
              </a>
              <button
                type="button"
                class="rounded-full border border-ink-200 px-4 py-1.5 text-xs font-bold text-ink-900 transition-colors hover:border-ink-900"
                @click="triggerFileInput(eventAbstract.event.id, eventAbstract.id)"
              >
                Replace
              </button>
            </template>
            <template v-else>
              <button
                type="button"
                class="rounded-full bg-brand-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-brand-700"
                @click="triggerFileInput(eventAbstract.event.id, eventAbstract.id)"
              >
                Attachment
              </button>
              <span v-if="selectedFileName" class="text-xs text-ink-500">{{ selectedFileName }}</span>
            </template>
          </div>
        </article>
      </div>
    </template>

    <UiEmpty v-else icon="fa-file-alt" message="No abstract found" />
  </section>
</template>
