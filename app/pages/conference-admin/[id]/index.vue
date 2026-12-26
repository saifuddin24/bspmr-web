<script setup lang="ts">
definePageMeta({
  layout: "conference-admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});

const conference = inject<Ref<any>>("conference")!;
const stats = inject<Ref<any>>("conferenceStats")!;
const reload = inject<() => Promise<void>>("reloadConference")!;

const { api, base, errorMessage, formatDateTime, money } = useConferenceAdmin();
const { $swal } = useNuxtApp();
const router = useRouter();
const config = useRuntimeConfig();

const conferenceUrl = computed(() => (config.public as any).conferenceUrl || "https://conference.bspmr.org");
const count = (status: string) => Number(stats.value?.by_status?.[status] || 0);
const fromEvent = computed(() => stats.value?.source === "event");
const eventAdminUrl = computed(() => `/event-list/${conference.value.event_id}/response`);
const byCategory = computed(() => Object.entries(stats.value?.paid_by_category_name || {}));
const collected = computed(() =>
  Object.entries(stats.value?.collected || {}).map(([currency, total]) => money(total as number, currency)),
);

async function togglePublish() {
  const c = conference.value;
  try {
    await api.put(`${base}/conferences/${c.id}`, { ...c, is_published: !c.is_published });
    toast.success(c.is_published ? "Unpublished" : "Published");
    await reload();
  } catch (error) {
    $swal.fire("Error", errorMessage(error), "error");
  }
}

async function cloneConference() {
  const c = conference.value;
  const nextYear = new Date().getFullYear() + 1;
  const { value, isConfirmed } = await $swal.fire({
    title: "Create next conference from this one",
    html: `
      <p class="mb-3 text-left text-sm text-ink-600">Fees, content, committee and sponsors are copied. Speakers, program, registrations and gallery are not.</p>
      <input id="cl-slug" class="ui-input mb-2" placeholder="Slug" value="${nextYear}">
      <input id="cl-title" class="ui-input mb-2" placeholder="Title" value="">
      <input id="cl-short" class="ui-input mb-2" placeholder="Short name" value="BSPMR CON ${nextYear}">
      <input id="cl-prefix" class="ui-input mb-2" placeholder="Reg ID prefix" value="BSPMR-${String(nextYear).slice(2)}">
      <label class="ui-label mt-2 text-left">Starts at</label>
      <input id="cl-start" type="datetime-local" class="ui-input mb-2">
      <label class="ui-label mt-2 text-left">Ends at</label>
      <input id="cl-end" type="datetime-local" class="ui-input mb-2">`,
    showCancelButton: true,
    confirmButtonText: "Create draft",
    preConfirm: () => {
      const v = (id: string) => (document.getElementById(id) as HTMLInputElement).value;
      return { slug: v("cl-slug"), title: v("cl-title"), short_name: v("cl-short"), reg_no_prefix: v("cl-prefix"), starts_at: v("cl-start"), ends_at: v("cl-end") };
    },
  });
  if (!isConfirmed) return;
  try {
    const { data } = await api.post(`${base}/conferences/${c.id}/clone`, value);
    toast.success("Draft created");
    router.push(`/conference-admin/${data.id}/settings`);
  } catch (error) {
    $swal.fire("Could not clone", errorMessage(error), "error");
  }
}

async function deleteConference() {
  const result = await $swal.fire({
    title: "Delete this conference?",
    text: "Only possible when there is no paid registration.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Delete",
  });
  if (!result.isConfirmed) return;
  try {
    await api.delete(`${base}/conferences/${conference.value.id}`);
    router.push("/conference-admin");
  } catch (error) {
    $swal.fire("Could not delete", errorMessage(error), "error");
  }
}
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <ConfAdminHead overview>
      <button type="button" class="ui-btn-primary" @click="togglePublish">
        <i class="far" :class="conference.is_published ? 'fa-eye-slash' : 'fa-eye'"></i>
        {{ conference.is_published ? "Unpublish" : "Publish" }}
      </button>
    </ConfAdminHead>

    <div
      v-if="fromEvent"
      class="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-brand-200 bg-brand-50 p-4 text-sm text-ink-900"
    >
      <span class="min-w-0">
        Registrations are taken on bspmr.org (event #{{ conference.event_id }}). Figures below are read live from that event —
        {{ stats.total }} registration(s) in total.
      </span>
      <NuxtLink :to="eventAdminUrl" class="ui-btn-outline shrink-0 !py-2"><i class="far fa-external-link-alt"></i> Manage on event page</NuxtLink>
    </div>

    <div class="grid grid-cols-2 gap-4 lg:grid-cols-4">
      <div class="ui-card p-5">
        <p class="text-xs font-bold uppercase tracking-wide text-ink-500">{{ fromEvent ? "Payment verified" : "Paid registrations" }}</p>
        <p class="mt-1 text-3xl font-extrabold text-green-700">{{ count("paid") }}</p>
      </div>
      <div class="ui-card p-5">
        <p class="text-xs font-bold uppercase tracking-wide text-ink-500">{{ fromEvent ? "Not yet verified" : "Pending payment" }}</p>
        <p class="mt-1 text-3xl font-extrabold text-amber-600">{{ count("pending") }}</p>
      </div>
      <div class="ui-card p-5">
        <template v-if="fromEvent">
          <p class="text-xs font-bold uppercase tracking-wide text-ink-500">Rejected</p>
          <p class="mt-1 text-3xl font-extrabold text-ink-600">{{ count("cancelled") }}</p>
        </template>
        <template v-else>
          <p class="text-xs font-bold uppercase tracking-wide text-ink-500">Seats left</p>
          <p class="mt-1 text-3xl font-extrabold text-ink-900">{{ stats?.seats_left ?? "∞" }}</p>
        </template>
      </div>
      <div class="ui-card p-5">
        <p class="text-xs font-bold uppercase tracking-wide text-ink-500">Collected</p>
        <p v-if="!collected.length" class="mt-1 text-3xl font-extrabold text-ink-900">৳0</p>
        <p v-for="line in collected" :key="line" class="mt-1 text-2xl font-extrabold text-ink-900">{{ line }}</p>
      </div>
    </div>

    <div v-if="byCategory.length" class="ui-card p-5 md:p-8">
      <h2 class="mb-3 text-lg font-extrabold text-ink-900">Verified registrations by category</h2>
      <div v-for="[name, total] in byCategory" :key="name" class="flex justify-between gap-3 border-t border-ink-100 py-2 text-sm first:border-t-0">
        <span class="min-w-0 text-ink-700">{{ name }}</span><b class="text-ink-900">{{ total }}</b>
      </div>
    </div>

    <div class="ui-card space-y-2 p-5 text-sm text-ink-700 md:p-8">
      <p><b class="text-ink-900">Dates:</b> {{ formatDateTime(conference.starts_at) }} – {{ formatDateTime(conference.ends_at) }}</p>
      <p><b class="text-ink-900">Venue:</b> {{ conference.venue_name || "—" }}</p>
      <p><b class="text-ink-900">Early-bird until:</b> {{ formatDateTime(conference.early_bird_deadline) }}</p>
      <p><b class="text-ink-900">Registration closes:</b> {{ formatDateTime(conference.registration_closes_at || conference.starts_at) }}</p>
      <p class="break-all">
        <b class="text-ink-900">Public site:</b>{{ " " }}<a :href="conferenceUrl" target="_blank" class="font-semibold text-brand-700 hover:underline">{{ conferenceUrl }}</a>
      </p>
    </div>

    <div class="flex flex-wrap gap-3">
      <button type="button" class="ui-btn-outline" @click="cloneConference"><i class="far fa-copy"></i> Create next conference from this</button>
      <button
        type="button"
        class="inline-flex items-center justify-center gap-2 rounded-full border border-red-200 bg-white px-5 py-2.5 text-sm font-bold text-red-600 transition-colors hover:bg-red-600 hover:text-white"
        @click="deleteConference"
      >
        <i class="far fa-trash"></i> Delete
      </button>
    </div>
  </div>
</template>
