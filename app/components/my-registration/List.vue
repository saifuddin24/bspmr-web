<script setup lang="ts">
// লজিক আগের my-registration/list.vue-র মতোই; শুধু ডিজাইন নতুন
const registrationStore = useEventRegistrationStore();
const router = useRouter();

const loading = computed(() => registrationStore.loading);
const registrations = computed(() => registrationStore.registrations || []);

onMounted(async () => {
  await registrationStore.fetchMyRegistrations();
});

// helpers
const feeOf = (reg: any) =>
  Number(reg?.registration_fee ?? reg?.registration_category?.registration_fee ?? 0);

const isFree = (reg: any) => feeOf(reg) === 0;

const openCertificate = (code?: string) => {
  if (!code) return;
  router.push(`/certificates/${code}`);
};

const statusClass = (status: string) => ({
  "bg-amber-50 text-amber-700": status === "pending",
  "bg-green-50 text-green-700": status === "approved",
  "bg-red-50 text-red-700": status === "rejected",
  "bg-ink-100 text-ink-700": !["pending", "approved", "rejected"].includes(status),
});
</script>

<template>
  <section class="space-y-4">
    <h2 class="text-xl font-extrabold text-ink-900">My Event Registrations</h2>

    <LoaderCommon v-if="loading" />

    <template v-else-if="registrations.length > 0">
      <!-- Desktop / md+ : table -->
      <div class="ui-card hidden overflow-x-auto md:block">
        <table class="min-w-full text-sm">
          <thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600">
            <tr>
              <th class="px-4 py-3 text-left">#</th>
              <th class="px-4 py-3 text-left">Event</th>
              <th class="px-4 py-3 text-left">Name</th>
              <th class="px-4 py-3 text-left">Category</th>
              <th class="px-4 py-3 text-left">Fee</th>
              <th class="px-4 py-3 text-left">Status</th>
              <th class="px-4 py-3 text-left">Certificate</th>
              <th class="whitespace-nowrap px-4 py-3 text-left">Registered At</th>
              <th class="px-4 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(reg, index) in registrations"
              :key="reg.id"
              class="border-t border-ink-100 hover:bg-ink-50"
            >
              <td class="px-4 py-3 text-ink-600">{{ index + 1 }}</td>
              <td class="px-4 py-3 font-semibold text-ink-900">
                {{ reg.event?.name || "" }}
              </td>
              <td class="whitespace-nowrap px-4 py-3">{{ reg.name }}</td>
              <td class="px-4 py-3">{{ reg.registration_category?.name }}</td>

              <!-- Fee cell (চাইলে Free ট্যাগ দেখাই) -->
              <td class="whitespace-nowrap px-4 py-3">
                <template v-if="isFree(reg)">
                  <span class="rounded-full bg-green-50 px-2.5 py-1 text-xs font-bold text-green-700">Free</span>
                </template>
                <template v-else>
                  {{ reg.registration_fee ?? reg.registration_category?.registration_fee }}
                  {{ reg.registration_currency ?? reg.registration_category?.registration_currency }}
                </template>
              </td>

              <td class="px-4 py-3">
                <span class="rounded-full px-2.5 py-1 text-xs font-bold capitalize" :class="statusClass(reg.status)">
                  {{ reg.status }}
                </span>
              </td>

              <td class="px-4 py-3">
                <template v-if="reg.certificate_issued">
                  <button
                    type="button"
                    class="rounded-full bg-brand-600 px-4 py-1.5 text-xs font-bold text-white transition-colors hover:bg-brand-700"
                    @click="openCertificate(reg.certificate?.code)"
                  >
                    View
                  </button>
                </template>
                <template v-else>
                  <span class="text-ink-500">Not issued</span>
                </template>
              </td>

              <td class="whitespace-nowrap px-4 py-3">
                {{ new Date(reg.created_at).toLocaleDateString("en-GB") }}
              </td>

              <td class="px-4 py-3">
                <div class="flex items-center justify-center gap-2">
                  <NuxtLink
                    :to="`/my-registrations/${reg.id}/show`"
                    aria-label="View registration"
                    title="View"
                    class="flex size-9 items-center justify-center rounded-full border border-ink-200 text-ink-700 transition-colors hover:border-brand-600 hover:text-brand-600"
                  >
                    <i class="far fa-eye"></i>
                  </NuxtLink>

                  <NuxtLink
                    :to="`/my-registrations/${reg.id}/edit`"
                    aria-label="Edit registration"
                    title="Edit"
                    class="flex size-9 items-center justify-center rounded-full border border-ink-200 text-ink-700 transition-colors hover:border-brand-600 hover:text-brand-600"
                  >
                    <i class="far fa-pencil"></i>
                  </NuxtLink>

                  <!-- Payment button ONLY if not free -->
                  <NuxtLink
                    v-if="!isFree(reg)"
                    :to="`/events/${reg.event?.id}/registrations/${reg.id}/payment`"
                    class="shrink-0 whitespace-nowrap rounded-full bg-brand-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-brand-700"
                    title="Pay Now"
                  >
                    {{ !reg.payment_info?.reference && reg.event?.id ? "Pay Now" : "Edit Payment" }}
                  </NuxtLink>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Mobile / < md : stacked cards -->
      <div class="space-y-3 md:hidden">
        <article v-for="(reg, index) in registrations" :key="reg.id" class="ui-card space-y-3 p-4">
          <div class="flex items-start justify-between gap-3">
            <div class="min-w-0">
              <p class="text-xs font-bold text-ink-500">#{{ index + 1 }}</p>
              <h3 class="break-words text-base font-extrabold text-ink-900">{{ reg.event?.name || "" }}</h3>
              <p class="text-sm text-ink-600">{{ reg.name }}</p>
            </div>
            <span
              class="shrink-0 rounded-full px-2.5 py-1 text-xs font-bold capitalize"
              :class="statusClass(reg.status)"
            >
              {{ reg.status }}
            </span>
          </div>

          <dl class="grid grid-cols-2 gap-3 text-sm">
            <div class="rounded-xl bg-ink-50 px-3 py-2">
              <dt class="text-[11px] font-semibold uppercase text-ink-500">Category</dt>
              <dd class="font-semibold text-ink-900">{{ reg.registration_category?.name || "-" }}</dd>
            </div>
            <div class="rounded-xl bg-ink-50 px-3 py-2">
              <dt class="text-[11px] font-semibold uppercase text-ink-500">Fee</dt>
              <dd class="font-semibold text-ink-900">
                <template v-if="isFree(reg)">Free</template>
                <template v-else>
                  {{ reg.registration_fee ?? reg.registration_category?.registration_fee }}
                  {{ reg.registration_currency ?? reg.registration_category?.registration_currency }}
                </template>
              </dd>
            </div>
            <div class="rounded-xl bg-ink-50 px-3 py-2">
              <dt class="text-[11px] font-semibold uppercase text-ink-500">Certificate</dt>
              <dd class="font-semibold text-ink-900">
                <button
                  v-if="reg.certificate_issued"
                  type="button"
                  class="text-brand-700 underline"
                  @click="openCertificate(reg.certificate?.code)"
                >
                  View
                </button>
                <span v-else class="text-ink-500">Not issued</span>
              </dd>
            </div>
            <div class="rounded-xl bg-ink-50 px-3 py-2">
              <dt class="text-[11px] font-semibold uppercase text-ink-500">Registered At</dt>
              <dd class="font-semibold text-ink-900">
                {{ new Date(reg.created_at).toLocaleDateString("en-GB") }}
              </dd>
            </div>
          </dl>

          <div class="flex flex-wrap items-center gap-2 border-t border-ink-100 pt-3">
            <NuxtLink
              :to="`/my-registrations/${reg.id}/show`"
              aria-label="View registration"
              class="flex size-9 items-center justify-center rounded-full border border-ink-200 text-ink-700 transition-colors hover:border-brand-600 hover:text-brand-600"
            >
              <i class="far fa-eye"></i>
            </NuxtLink>
            <NuxtLink
              :to="`/my-registrations/${reg.id}/edit`"
              aria-label="Edit registration"
              class="flex size-9 items-center justify-center rounded-full border border-ink-200 text-ink-700 transition-colors hover:border-brand-600 hover:text-brand-600"
            >
              <i class="far fa-pencil"></i>
            </NuxtLink>
            <NuxtLink
              v-if="!isFree(reg)"
              :to="`/events/${reg.event?.id}/registrations/${reg.id}/payment`"
              class="ml-auto rounded-full bg-brand-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-brand-700"
              title="Pay Now"
            >
              {{ !reg.payment_info?.reference && reg.event?.id ? "Pay Now" : "Edit Payment" }}
            </NuxtLink>
          </div>
        </article>
      </div>
    </template>

    <UiEmpty v-else icon="fa-ticket" message="No registrations found" />
  </section>
</template>
