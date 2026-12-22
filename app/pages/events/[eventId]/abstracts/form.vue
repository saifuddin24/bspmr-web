<script setup lang="ts">
// লজিক আগের abstracts/form.vue-র মতোই; শুধু টেমপ্লেট নতুন
definePageMeta({
  layout: "home",
  middleware: "auth",
  requiresAuth: true,
});

const eventStore = useEventStore();

const route = useRoute();
const id = route.params.eventId;

const abstractStore = useEventAbstractStore();

const title = ref<string>("");
const description = ref<string>("");
const file = ref<File | null>(null);

const event = ref<any>(null);

const errors = ref<any>(null);
const loading = ref<boolean>(false);

// event.value-কে useAsyncData-র রিটার্ন থেকে সেট করি, নাহলে client hydration-এ খালি থাকে (SSR mismatch)
const { data: eventData } = await useAsyncData(`abstract-form-event-${id}`, async () => {
  const res = await eventStore.fetchEvent(id as any);
  return res ?? null;
});
event.value = eventData.value;

const createAbstractResponse = async () => {
  errors.value = null;
  loading.value = true;

  try {
    await abstractStore.createAbstractResponse(Number(id), {
      title: title.value,
      description: description.value,
      file: file.value,
    });
    navigateTo(`/events/${id}/abstracts/submission-success`);
  } catch (err: any) {
    errors.value = err.response?.data?.errors ?? "Failed to create article.";
  } finally {
    loading.value = false;
  }
};

const handleFileChange = (event: Event) => {
  const target = event.target as HTMLInputElement;
  if (target.files && target.files[0]) {
    file.value = target.files[0];
  }
};
</script>

<template>
  <UiPageHero
    eyebrow="Call for abstracts"
    title="Submit Abstract"
    :subtitle="event?.name"
    :crumbs="[
      { label: 'Events', to: '/events' },
      { label: event?.name || 'Event', to: `/events/${id}/show` },
      { label: 'Submit Abstract' },
    ]"
  />

  <section class="py-16">
    <div class="wrap max-w-4xl">
      <LoaderCommon v-if="loading" />
      <div v-else class="ui-card space-y-6 p-6 md:p-10">
        <div class="rounded-2xl bg-ink-50 p-5">
          <h2 class="text-xl font-bold text-ink-950">Event: {{ event?.name }}</h2>
          <template v-if="event?.abstract_submission_instruction">
            <p class="mt-3 text-sm font-bold uppercase tracking-wider text-brand-700">
              Abstract Submission Instructions:
            </p>
            <div class="prose-bspmr mt-2" v-html="event?.abstract_submission_instruction"></div>
          </template>
        </div>

        <div>
          <label for="title" class="ui-label">Abstract Title:</label>
          <input
            id="title"
            v-model="title"
            type="text"
            class="ui-input"
            placeholder="Enter article title"
          />
          <p v-if="errors?.title" class="mt-1.5 text-sm font-medium text-red-600">
            {{ errors.title[0] }}
          </p>
        </div>

        <div>
          <label for="description" class="ui-label">Abstract Description:</label>
          <textarea
            id="description"
            v-model="description"
            class="ui-input"
            placeholder="Enter article description"
            rows="5"
          ></textarea>
          <p v-if="errors?.description" class="mt-1.5 text-sm font-medium text-red-600">
            {{ errors.description[0] }}
          </p>
        </div>

        <div>
          <label for="file" class="ui-label">
            Attachment File (PDF/DOCX, Max: 100MB):
          </label>
          <input
            id="file"
            type="file"
            accept=".pdf,.docx"
            class="ui-input file:mr-4 file:cursor-pointer file:rounded-full file:border-0 file:bg-brand-600 file:px-4 file:py-1.5 file:text-sm file:font-bold file:text-white hover:file:bg-brand-700"
            @change="handleFileChange"
          />
          <p v-if="errors?.file" class="mt-1.5 text-sm font-medium text-red-600">
            {{ errors.file[0] }}
          </p>
        </div>

        <div class="flex justify-center">
          <button
            type="button"
            @click="createAbstractResponse"
            class="ui-btn-primary px-8 py-3.5"
            :disabled="loading"
          >
            <span>Submit Abstract</span>
            <i class="far fa-paper-plane"></i>
          </button>
        </div>

        <div
          v-if="errors && typeof errors === 'string'"
          class="text-center text-sm font-medium text-red-600"
        >
          {{ errors }}
        </div>
      </div>
    </div>
  </section>
</template>
