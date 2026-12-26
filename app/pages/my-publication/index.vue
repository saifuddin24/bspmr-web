<script setup lang="ts">
definePageMeta({
  layout: "app",
  middleware: "auth",
  requiresAuth: true,
});

const publicationStore = usePublicationStore();
const { publicationList, loading } = storeToRefs(publicationStore);

await useAsyncData("my-publications", async () => {
  await publicationStore.fetchMyPublications();
  return publicationList.value;
});

const statusClass = (status: string) => ({
  "bg-amber-50 text-amber-700": status === "pending",
  "bg-green-50 text-green-700": status === "approved",
  "bg-red-50 text-red-700": status === "rejected",
  "bg-ink-100 text-ink-700": !["pending", "approved", "rejected"].includes(status),
});
</script>

<template>
  <div class="mx-auto w-full max-w-6xl space-y-6">
    <UiPanelHead
      title="My Publications"
      subtitle="Publications you have ordered or purchased."
      :crumbs="[{ label: 'Dashboard', to: '/dashboard' }, { label: 'My Publications' }]"
    />

    <LoaderCommon v-if="loading" />

    <template v-else-if="publicationList.length > 0">
      <!-- Desktop / md+ : table -->
      <div class="ui-card hidden overflow-x-auto md:block">
        <table class="min-w-full text-sm">
          <thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600">
            <tr>
              <th class="px-4 py-3 text-left">#</th>
              <th class="px-4 py-3 text-left">Title</th>
              <th class="px-4 py-3 text-left">Description</th>
              <th class="px-4 py-3 text-left">Price</th>
              <th class="px-4 py-3 text-left">Status</th>
              <th class="whitespace-nowrap px-4 py-3 text-left">Purchased At</th>
              <th class="px-4 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(order, index) in publicationList"
              :key="order.id"
              class="border-t border-ink-100 hover:bg-ink-50"
            >
              <td class="px-4 py-3 text-ink-600">{{ index + 1 }}</td>
              <td class="px-4 py-3 font-semibold text-ink-900">
                {{ order.publication?.title }}
              </td>
              <td class="max-w-xs px-4 py-3">
                <span class="line-clamp-1">
                  {{ order.publication?.description }}
                </span>
              </td>
              <td class="px-4 py-3">
                <span
                  :class="order.price > 0 ? 'text-brand-700' : 'text-green-700'"
                  class="whitespace-nowrap font-bold"
                >
                  {{ order.publication?.price > 0 ? `৳ ${order.publication?.price}` : "Free" }}
                </span>
              </td>
              <td class="px-4 py-3">
                <span class="rounded-full px-2.5 py-1 text-xs font-bold capitalize" :class="statusClass(order.status)">
                  {{ order.status }}
                </span>
              </td>
              <td class="whitespace-nowrap px-4 py-3">
                {{ new Date(order.created_at).toLocaleDateString("en-GB") }}
              </td>
              <td class="px-4 py-3 text-center">
                <div class="flex items-center justify-center gap-2">
                  <NuxtLink
                    :to="`/publications/${order.publication?.id}`"
                    aria-label="View publication"
                    title="View"
                    class="flex size-9 shrink-0 items-center justify-center rounded-full border border-ink-200 text-ink-700 transition-colors hover:border-brand-600 hover:text-brand-600"
                  >
                    <i class="far fa-eye"></i>
                  </NuxtLink>

                  <NuxtLink
                    v-if="!order.payment_info?.reference && order.publication?.id"
                    :to="`/settings/publications/${order.publication?.id}/payment`"
                    class="shrink-0 whitespace-nowrap rounded-full bg-brand-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-brand-700"
                    title="Pay Now"
                  >
                    Pay Now
                  </NuxtLink>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Mobile / < md : stacked cards -->
      <div class="space-y-3 md:hidden">
        <article v-for="(order, index) in publicationList" :key="order.id" class="ui-card space-y-3 p-4">
          <div class="flex items-start justify-between gap-3">
            <div class="min-w-0">
              <p class="text-xs font-bold text-ink-500">#{{ index + 1 }}</p>
              <h3 class="break-words text-base font-extrabold text-ink-900">{{ order.publication?.title }}</h3>
            </div>
            <span
              class="shrink-0 rounded-full px-2.5 py-1 text-xs font-bold capitalize"
              :class="statusClass(order.status)"
            >
              {{ order.status }}
            </span>
          </div>
          <p class="line-clamp-2 text-sm text-ink-600">{{ order.publication?.description }}</p>
          <div class="grid grid-cols-2 gap-3 text-sm">
            <div class="rounded-xl bg-ink-50 px-3 py-2">
              <div class="text-[11px] font-semibold uppercase text-ink-500">Price</div>
              <div class="font-bold" :class="order.price > 0 ? 'text-brand-700' : 'text-green-700'">
                {{ order.publication?.price > 0 ? `৳ ${order.publication?.price}` : "Free" }}
              </div>
            </div>
            <div class="rounded-xl bg-ink-50 px-3 py-2">
              <div class="text-[11px] font-semibold uppercase text-ink-500">Purchased At</div>
              <div class="font-semibold text-ink-900">
                {{ new Date(order.created_at).toLocaleDateString("en-GB") }}
              </div>
            </div>
          </div>
          <div class="flex items-center gap-2 border-t border-ink-100 pt-3">
            <NuxtLink
              :to="`/publications/${order.publication?.id}`"
              aria-label="View publication"
              class="flex size-9 shrink-0 items-center justify-center rounded-full border border-ink-200 text-ink-700 transition-colors hover:border-brand-600 hover:text-brand-600"
            >
              <i class="far fa-eye"></i>
            </NuxtLink>
            <NuxtLink
              v-if="!order.payment_info?.reference && order.publication?.id"
              :to="`/settings/publications/${order.publication?.id}/payment`"
              class="ml-auto rounded-full bg-brand-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-brand-700"
              title="Pay Now"
            >
              Pay Now
            </NuxtLink>
          </div>
        </article>
      </div>
    </template>

    <UiEmpty v-else icon="fa-books" message="No publications found" />
  </div>
</template>
