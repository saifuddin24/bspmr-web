<script setup lang="ts">
definePageMeta({
  layout: "conference-admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"],
});

const { api, base, errorMessage, formatDateTime } = useConferenceAdmin();
const { $swal } = useNuxtApp();

const conferences = ref<any[]>([]);
const loading = ref(true);

onMounted(async () => {
  try {
    const { data } = await api.get(`${base}/conferences`);
    conferences.value = data;
  } catch (error) {
    $swal.fire("Error", errorMessage(error), "error");
  } finally {
    loading.value = false;
  }
});

const status = (c: any) => {
  if (!c.is_published) return { label: "Draft", cls: "bg-ink-100 text-ink-700" };
  if (new Date(c.ends_at.replace(" ", "T")) < new Date()) return { label: "Completed", cls: "bg-amber-50 text-amber-700" };
  return { label: "Live", cls: "bg-green-50 text-green-700" };
};
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="Conferences"
      subtitle="Manage conference.bspmr.org"
      :crumbs="[{ label: 'Admin', to: '/admin' }, { label: 'Conferences' }]"
    >
      <NuxtLink to="/conference-admin/new" class="ui-btn-primary"><i class="far fa-plus"></i> New conference</NuxtLink>
    </UiPanelHead>

    <LoaderCommon v-if="loading" />
    <UiEmpty v-else-if="!conferences.length" icon="fa-users-class" message="No conference yet. Create the first one." />

    <template v-else>
      <!-- ডেস্কটপ টেবিল -->
      <div class="ui-card hidden overflow-x-auto md:block">
        <table class="min-w-full text-sm">
          <thead class="bg-ink-50 text-left text-xs font-bold uppercase tracking-wide text-ink-600">
            <tr>
              <th class="px-4 py-3">Conference</th>
              <th class="px-4 py-3">Dates</th>
              <th class="px-4 py-3 text-center">Paid / Total</th>
              <th class="px-4 py-3">Status</th>
              <th class="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="c in conferences" :key="c.id" class="border-t border-ink-100 hover:bg-ink-50">
              <td class="px-4 py-3">
                <p class="font-bold text-ink-900">{{ c.short_name }}</p>
                <p class="text-xs text-ink-600">{{ c.title }}</p>
              </td>
              <td class="whitespace-nowrap px-4 py-3 text-ink-700">{{ formatDateTime(c.starts_at) }}</td>
              <td class="px-4 py-3 text-center font-semibold text-ink-900">{{ c.paid_registrations_count }} / {{ c.registrations_count }}</td>
              <td class="px-4 py-3">
                <span class="rounded-full px-2.5 py-1 text-xs font-bold" :class="status(c).cls">{{ status(c).label }}</span>
              </td>
              <td class="px-4 py-3 text-right">
                <NuxtLink :to="`/conference-admin/${c.id}`" class="ui-btn-outline !px-4 !py-1.5">Manage</NuxtLink>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- মোবাইল কার্ড -->
      <div class="space-y-3 md:hidden">
        <div v-for="c in conferences" :key="c.id" class="ui-card space-y-3 p-4">
          <div class="flex items-start justify-between gap-3">
            <div class="min-w-0">
              <p class="font-bold text-ink-900">{{ c.short_name }}</p>
              <p class="text-xs text-ink-600">{{ c.title }}</p>
            </div>
            <span class="shrink-0 rounded-full px-2.5 py-1 text-xs font-bold" :class="status(c).cls">{{ status(c).label }}</span>
          </div>
          <div class="flex flex-wrap items-center justify-between gap-2 text-sm text-ink-700">
            <span>{{ formatDateTime(c.starts_at) }}</span>
            <span class="font-semibold text-ink-900">Paid {{ c.paid_registrations_count }} / {{ c.registrations_count }}</span>
          </div>
          <NuxtLink :to="`/conference-admin/${c.id}`" class="ui-btn-outline w-full !py-2">Manage</NuxtLink>
        </div>
      </div>
    </template>
  </div>
</template>
