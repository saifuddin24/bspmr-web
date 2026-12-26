<script setup lang="ts">
// রিপোর্ট টেবিল: স্ক্রিনে হালকা ink বর্ডার, প্রিন্টে আগের মতো কালো বর্ডার + ধূসর হেডার।
// thead/tbody স্লটে আসে; স্টাইল `[&_th]` / `[&_td]` সিলেক্টর দিয়ে বসে, যাতে পেজে ক্লাস না ছড়ায়।
defineProps<{ compact?: boolean }>();
</script>

<template>
  <div class="overflow-x-auto print:overflow-visible">
    <table
      class="admin-print-table min-w-full border-collapse border border-ink-200 bg-white text-sm print:w-full print:border-black print:shadow-none"
      :class="compact ? 'print:text-xs print:leading-tight' : ''"
    >
      <slot />
    </table>
  </div>
</template>

<style>
.admin-print-table th,
.admin-print-table td {
  border: 1px solid var(--color-ink-200);
  padding: 0.375rem 0.5rem;
}
.admin-print-table th {
  background: var(--color-ink-50);
  color: var(--color-ink-600);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  white-space: nowrap;
}
.admin-print-table tbody tr:hover td {
  background: var(--color-ink-50);
}
@media print {
  .admin-print-table th,
  .admin-print-table td {
    border-color: #000;
  }
  .admin-print-table th {
    background: #e5e7eb;
    color: #000;
    font-size: inherit;
    letter-spacing: normal;
    text-transform: none;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .admin-print-table tbody tr:hover td {
    background: transparent;
  }
}
</style>
