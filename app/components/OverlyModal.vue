<template>
  <div
    class="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/60 backdrop-blur-xs"
  >
    <div class="mx-4 max-h-[calc(100dvh-2rem)] min-h-40 w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl shadow-ink-950/30">
      <slot></slot>
    </div>
  </div>
</template>
