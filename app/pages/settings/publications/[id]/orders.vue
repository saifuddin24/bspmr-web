<script setup lang="ts">
definePageMeta({
  layout: "admin",
  middleware: "auth",
  requiresAuth: true,
  roles: ["Admin", "Super Admin"], // ✅ only admins
});

const route = useRoute();
const publicationStore = usePublicationStore();

const { publication, orders, loading } = storeToRefs(publicationStore);

const paymentModal = reactive({
  order: null as any,
  eventId: "",
  publicationId: 0,
  orderId: 0,
  open: false,
});

async function handleVerifyPublication(publicationId: number, orderId: number) {
  const order = await publicationStore.getOrder(publicationId, orderId);

  paymentModal.order = order.order;
  paymentModal.publicationId = publicationId;
  paymentModal.orderId = orderId;
  paymentModal.open = true;
}

onMounted(async () => {
  await publicationStore.fetchOrders(Number(route.params.id));
});

const orderTone = (status?: string) =>
  status === "pending"
    ? "bg-amber-50 text-amber-700"
    : status === "approved"
      ? "bg-green-50 text-green-700"
      : status === "rejected"
        ? "bg-red-50 text-red-700"
        : "bg-ink-50 text-ink-600";
</script>

<template>
  <div class="mx-auto w-full max-w-7xl space-y-6">
    <UiPanelHead
      title="Publication Orders"
      :crumbs="[
        { label: 'Admin', to: '/admin' },
        { label: 'Settings', to: '/settings' },
        { label: 'Publications', to: '/settings/publications' },
        { label: 'Orders' },
      ]"
    >
      <BackButton />
    </UiPanelHead>

    <!-- Publication Info -->
    <div v-if="publication" class="ui-card flex flex-col gap-4 p-4 sm:flex-row sm:items-center md:p-5">
      <img
        v-if="publication.thumbnail"
        :src="publication.thumbnail"
        :alt="publication.title"
        class="h-32 w-full rounded-xl object-cover sm:h-24 sm:w-40 sm:shrink-0"
      />
      <div class="min-w-0">
        <h3 class="text-lg font-bold text-ink-900">{{ publication.title }}</h3>
        <p class="mt-1 text-sm font-semibold text-ink-700">Price: {{ publication.price }} BDT</p>
      </div>
    </div>

    <LoaderCommon v-if="loading" />
    <UiEmpty v-else-if="!orders.length" icon="fa-receipt" message="No orders found" />

    <template v-else>
      <!-- ডেস্কটপ: টেবিল -->
      <div class="ui-card hidden overflow-x-auto lg:block">
        <table class="min-w-full text-left text-sm">
          <thead class="bg-ink-50 text-xs font-bold uppercase tracking-wide text-ink-600">
            <tr>
              <th class="px-4 py-3">#</th>
              <th class="px-4 py-3">User</th>
              <th class="px-4 py-3">Phone</th>
              <th class="px-4 py-3">Email</th>
              <th class="px-4 py-3">Amount</th>
              <th class="px-4 py-3">Method</th>
              <th class="px-4 py-3">Reference</th>
              <th class="px-4 py-3">Status</th>
              <th class="px-4 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(order, index) in orders"
              :key="order.id"
              class="border-t border-ink-100 align-middle hover:bg-ink-50"
            >
              <td class="px-4 py-3 text-ink-600">{{ index + 1 }}</td>
              <td class="px-4 py-3 font-semibold text-ink-900">{{ order.user?.name }}</td>
              <td class="whitespace-nowrap px-4 py-3">{{ order.user?.phone }}</td>
              <td class="break-all px-4 py-3">{{ order.user?.email }}</td>
              <td class="whitespace-nowrap px-4 py-3">
                {{ order.payment_info?.amount || publication?.price }} BDT
              </td>
              <td class="px-4 py-3">{{ order.payment_info?.method || "-" }}</td>
              <td class="break-all px-4 py-3">{{ order.payment_info?.reference || "-" }}</td>
              <td class="px-4 py-3">
                <span :class="['inline-block rounded-full px-2.5 py-1 text-xs font-bold capitalize', orderTone(order.status)]">
                  {{ order.status }}
                </span>
              </td>
              <td class="px-4 py-3 text-center">
                <button
                  v-if="order.status !== 'approved'"
                  type="button"
                  class="ui-btn-primary px-4 py-2 text-xs"
                  @click.prevent="handleVerifyPublication(order.publication_id, order.id)"
                >
                  <i class="far fa-lock-open"></i> Verify
                </button>
                <AdminContentIconBtn
                  v-else
                  icon="fa-money-bill-wave"
                  label="View payment"
                  @click.prevent="handleVerifyPublication(order.publication_id, order.id)"
                />
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- ছোট স্ক্রিন: কার্ড -->
      <div class="space-y-3 lg:hidden">
        <div v-for="order in orders" :key="order.id" class="ui-card space-y-3 p-4">
          <div class="flex items-start justify-between gap-3">
            <div class="min-w-0">
              <p class="font-bold text-ink-900">{{ order.user?.name }}</p>
              <p class="text-sm text-ink-600">{{ order.user?.phone }}</p>
              <p v-if="order.user?.email" class="break-all text-xs text-ink-500">{{ order.user?.email }}</p>
            </div>
            <span :class="['shrink-0 rounded-full px-2.5 py-1 text-xs font-bold capitalize', orderTone(order.status)]">
              {{ order.status }}
            </span>
          </div>
          <dl class="grid grid-cols-2 gap-3 text-sm">
            <div class="rounded-xl bg-ink-50 px-3 py-2">
              <dt class="text-[11px] font-semibold uppercase text-ink-500">Amount</dt>
              <dd class="font-semibold text-ink-900">{{ order.payment_info?.amount || publication?.price }} BDT</dd>
            </div>
            <div class="rounded-xl bg-ink-50 px-3 py-2">
              <dt class="text-[11px] font-semibold uppercase text-ink-500">Method</dt>
              <dd class="font-semibold text-ink-900">{{ order.payment_info?.method || "-" }}</dd>
            </div>
            <div class="col-span-2 rounded-xl bg-ink-50 px-3 py-2">
              <dt class="text-[11px] font-semibold uppercase text-ink-500">Reference</dt>
              <dd class="break-all font-semibold text-ink-900">{{ order.payment_info?.reference || "-" }}</dd>
            </div>
          </dl>
          <div class="flex justify-end border-t border-ink-100 pt-3">
            <button
              v-if="order.status !== 'approved'"
              type="button"
              class="ui-btn-primary"
              @click.prevent="handleVerifyPublication(order.publication_id, order.id)"
            >
              <i class="far fa-lock-open"></i> Verify
            </button>
            <button
              v-else
              type="button"
              class="ui-btn-outline"
              @click.prevent="handleVerifyPublication(order.publication_id, order.id)"
            >
              <i class="far fa-money-bill-wave"></i> Payment
            </button>
          </div>
        </div>
      </div>
    </template>

    <AdminContentPublicationVerifyModal
      v-if="paymentModal.open"
      :order="paymentModal.order"
      :publication="publication"
      @close-click="paymentModal.open = false"
    />
  </div>
</template>
