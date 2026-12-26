<script setup lang="ts">
// রেজিস্ট্রেশন লিস্টের row actions (টেবিল ও মোবাইল কার্ড দুই জায়গায় একই): শর্তগুলো আগের event/registration/list.vue-র মতোই
const props = defineProps<{ reg: any }>();
const emit = defineEmits<{
  (e: "verify", eventId: any, regId: any): void;
  (e: "delete", eventId: any, regId: any): void;
}>();

const feeOf = (reg: any) =>
  Number(reg?.registration_fee ?? reg?.registration_category?.registration_fee ?? 0);
const isFree = (reg: any) => feeOf(reg) === 0;
</script>

<template>
  <div class="flex flex-wrap items-center gap-2">
    <NuxtLink
      :to="`/event-list/${reg.event?.id}/registrations/${reg.id}`"
      class="inline-flex size-9 items-center justify-center rounded-full border border-ink-200 text-ink-700 transition-colors hover:border-ink-900 hover:text-ink-900"
      title="View"
      aria-label="View registration"
    >
      <i class="fas fa-eye"></i>
    </NuxtLink>

    <NuxtLink
      :to="`/event-list/${reg.event?.id}/registrations/${reg.id}/edit`"
      class="inline-flex size-9 items-center justify-center rounded-full border border-ink-200 text-ink-700 transition-colors hover:border-ink-900 hover:text-ink-900"
      title="Edit"
      aria-label="Edit registration"
    >
      <i class="fas fa-edit"></i>
    </NuxtLink>

    <!-- Pay: non-free && no payment_info && not approved -->
    <NuxtLink
      v-if="!isFree(reg) && !reg.payment_info && reg.status !== 'approved'"
      :to="`/events/${reg.event?.id}/registrations/${reg.id}/payment`"
      class="inline-flex items-center rounded-full bg-red-50 px-3 py-2 text-xs font-bold text-red-700 transition-colors hover:bg-red-100"
    >
      Pay
    </NuxtLink>

    <!-- Verify: payment_info আছে বা Free হলে, কিন্তু Approved হলে আর দেখাবো না -->
    <button
      v-if="(reg.payment_info || isFree(reg)) && reg.status !== 'approved'"
      type="button"
      class="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-brand-600 px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-brand-700"
      :title="isFree(reg) ? 'Verify (Free)' : 'Verify'"
      @click.prevent="emit('verify', reg.event?.id, reg.id)"
    >
      <i class="fas fa-lock-open"></i>
      {{ isFree(reg) ? "Verify (Free)" : "Verify" }}
    </button>

    <!-- Approved হলে Verify বাটন নয়, ব্যাজ -->
    <span
      v-else-if="reg.status === 'approved'"
      class="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-2 text-xs font-bold text-green-700"
      title="Already verified"
    >
      <i class="fas fa-check-circle"></i> Verified
    </span>

    <!-- Delete: শুধুই not approved -->
    <button
      v-if="reg.status !== 'approved'"
      type="button"
      class="inline-flex size-9 items-center justify-center rounded-full border border-red-200 text-red-500 transition-colors hover:border-red-500 hover:bg-red-50"
      title="Delete"
      aria-label="Delete registration"
      @click.prevent="emit('delete', reg.event?.id, reg.id)"
    >
      <i class="fas fa-trash-alt"></i>
    </button>
  </div>
</template>
