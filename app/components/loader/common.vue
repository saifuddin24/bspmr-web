<template>
  <div
    class="flex w-full flex-col items-center gap-3 rounded-2xl border border-ink-100 bg-white p-10"
    role="status"
    aria-live="polite"
  >
    <div class="relative size-11">
      <div class="absolute inset-0 rounded-full border-4 border-ink-100"></div>
      <div
        class="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-brand-600"
      ></div>
    </div>
    <span class="text-sm font-medium text-ink-500">Loading…</span>
  </div>
</template>
