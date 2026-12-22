<script setup lang="ts">
const inputValue = ref("");
const busy = ref(false);
let timerId: ReturnType<typeof setTimeout> | null = null;

const opts = computed(() => swalState.current?.opts);

const iconMap: Record<string, { sym: string; cls: string }> = {
  success: { sym: "✓", cls: "border-emerald-500 text-emerald-600" },
  error: { sym: "✕", cls: "border-red-500 text-red-600" },
  warning: { sym: "!", cls: "border-amber-500 text-amber-600" },
  info: { sym: "i", cls: "border-sky-500 text-sky-600" },
  question: { sym: "?", cls: "border-slate-400 text-slate-600" },
};

watch(
  () => swalState.current,
  (cur) => {
    if (timerId) clearTimeout(timerId);
    busy.value = false;
    if (!cur) return;
    inputValue.value = cur.opts.inputValue ?? "";
    if (cur.opts.timer) {
      timerId = setTimeout(
        () =>
          close({ isConfirmed: false, isDenied: false, isDismissed: true }),
        cur.opts.timer,
      );
    }
  },
);

function close(r: SwalResult) {
  swalState.current?.resolve(r);
}

async function confirm() {
  const o = opts.value;
  if (!o || busy.value) return;
  let value: any = o.input ? inputValue.value : undefined;
  if (o.preConfirm) {
    busy.value = true;
    try {
      const v = await o.preConfirm(value);
      if (v === false) return;
      value = v;
    } catch {
      return;
    } finally {
      busy.value = false;
    }
  }
  close({ isConfirmed: true, isDenied: false, isDismissed: false, value });
}

function dismiss() {
  if (opts.value?.allowOutsideClick === false) return;
  close({ isConfirmed: false, isDenied: false, isDismissed: true });
}

function cancel() {
  close({ isConfirmed: false, isDenied: false, isDismissed: true });
}

function onKey(e: KeyboardEvent) {
  if (!swalState.current) return;
  if (e.key === "Escape") dismiss();
}
onMounted(() => window.addEventListener("keydown", onKey));
onBeforeUnmount(() => window.removeEventListener("keydown", onKey));
</script>

<template>
  <ClientOnly>
    <Teleport to="body">
      <div
        v-if="opts"
        class="fixed inset-0 z-[9998] flex items-center justify-center p-4"
      >
        <div class="absolute inset-0 bg-slate-950/60 backdrop-blur-xs" @click="dismiss" />
        <div
          role="dialog"
          aria-modal="true"
          class="relative w-full max-w-md rounded-2xl bg-white p-6 text-center shadow-2xl"
        >
          <div
            v-if="opts.icon && iconMap[opts.icon]"
            :class="[
              'mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full border-4 text-2xl font-bold',
              iconMap[opts.icon]!.cls,
            ]"
          >
            {{ iconMap[opts.icon]!.sym }}
          </div>
          <img
            v-if="opts.imageUrl"
            :src="opts.imageUrl"
            alt=""
            class="mx-auto mb-3 max-h-48 rounded-lg"
          />
          <h2 v-if="opts.title" class="text-xl font-semibold text-slate-900">
            {{ opts.title }}
          </h2>
          <p v-if="opts.text" class="mt-2 text-sm text-slate-600">
            {{ opts.text }}
          </p>
          <div
            v-if="opts.html"
            class="mt-2 text-left text-sm text-slate-700"
            v-html="opts.html"
          />

          <div v-if="opts.input" class="mt-4 text-left">
            <label v-if="opts.inputLabel" class="mb-1 block text-sm font-medium">{{
              opts.inputLabel
            }}</label>
            <textarea
              v-if="opts.input === 'textarea'"
              v-model="inputValue"
              :placeholder="opts.inputPlaceholder"
              rows="3"
              class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-hidden focus:ring-2 focus:ring-brand-200"
            />
            <input
              v-else
              v-model="inputValue"
              :type="opts.input"
              :placeholder="opts.inputPlaceholder"
              class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-hidden focus:ring-2 focus:ring-brand-200"
              @keydown.enter.prevent="confirm"
            />
          </div>

          <div class="mt-6 flex justify-center gap-3">
            <button
              v-if="opts.showCancelButton"
              type="button"
              class="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              @click="cancel"
            >
              {{ opts.cancelButtonText || "Cancel" }}
            </button>
            <button
              v-if="opts.showConfirmButton !== false"
              type="button"
              :disabled="busy"
              class="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-60"
              @click="confirm"
            >
              {{ opts.confirmButtonText || "OK" }}
            </button>
          </div>
        </div>
      </div>
    </Teleport>
  </ClientOnly>
</template>
