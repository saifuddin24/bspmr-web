<script setup lang="ts">
const style: Record<string, string> = {
  success: "border-emerald-200 bg-emerald-50 text-emerald-900",
  error: "border-red-200 bg-red-50 text-red-900",
  info: "border-slate-200 bg-white text-slate-900",
  warning: "border-amber-200 bg-amber-50 text-amber-900",
};
const icon: Record<string, string> = {
  success: "fa-check-circle text-emerald-500",
  error: "fa-exclamation-circle text-red-500",
  info: "fa-info-circle text-sky-500",
  warning: "fa-exclamation-triangle text-amber-500",
};
</script>

<template>
  <ClientOnly>
    <Teleport to="body">
      <div
        class="pointer-events-none fixed inset-x-0 top-4 z-[9999] flex flex-col items-center gap-2 px-4"
      >
        <TransitionGroup name="toast">
          <div
            v-for="t in toastState.items"
            :key="t.id"
            :class="[
              'pointer-events-auto flex max-w-md items-start gap-3 rounded-xl border px-4 py-3 text-sm shadow-lg',
              style[t.type],
            ]"
          >
            <i :class="['fas mt-0.5', icon[t.type]]"></i>
            <div>
              <p class="font-medium">{{ t.message }}</p>
              <p v-if="t.description" class="mt-0.5 text-xs opacity-80">
                {{ t.description }}
              </p>
            </div>
          </div>
        </TransitionGroup>
      </div>
    </Teleport>
  </ClientOnly>
</template>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition: all 0.25s ease;
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
