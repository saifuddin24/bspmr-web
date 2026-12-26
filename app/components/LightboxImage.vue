<template>
  <!-- Trigger (default: renders the image you pass) -->
  <span class="inline-block" @click="open">
    <slot>
      <img
        v-if="src"
        :src="src"
        :alt="alt || 'Image'"
        :class="thumbClass"
        class="cursor-zoom-in"
        draggable="false"
      />
    </slot>
  </span>

  <!-- Fullscreen Viewer -->
  <Teleport to="body">
    <Transition
      enter-active-class="transition-opacity duration-200"
      leave-active-class="transition-opacity duration-200"
      enter-from-class="opacity-0"
      leave-to-class="opacity-0"
    >
      <div
        v-if="isOpen"
        class="fixed inset-0 z-1000 bg-ink-950/80 backdrop-blur-xs print:hidden"
        role="dialog"
        aria-modal="true"
        @click.self="close"
      >
        <!-- Close -->
        <button
          class="absolute right-4 top-4 flex size-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/20 focus:outline-hidden focus-visible:ring-4 focus-visible:ring-white/30"
          aria-label="Close"
          @click="close"
        >
          <i class="far fa-times"></i>
        </button>

        <!-- Open original -->
        <a
          v-if="showOriginalLink && src"
          :href="src"
          target="_blank"
          rel="noopener"
          class="absolute right-16 top-4 flex h-9 items-center rounded-full border border-white/25 bg-white/10 px-4 text-sm font-bold text-white transition-colors hover:bg-white/20 focus:outline-hidden focus-visible:ring-4 focus-visible:ring-white/30"
        >
          Open original
        </a>

        <!-- Image -->
        <div class="h-full w-full flex items-center justify-center p-4" @click="isOpen = !isOpen">
          <img
            v-if="src"
            :src="src"
            :alt="caption || alt || 'Image preview'"
            class="max-h-[90vh] max-w-[90vw] object-contain rounded-xl shadow-2xl"
            :class="overlayImgClass"
            draggable="false"
          />
        </div>

        <!-- Caption -->
        <p
          v-if="caption"
          class="absolute bottom-6 left-1/2 max-w-[90vw] -translate-x-1/2 rounded-full bg-ink-950/60 px-4 py-1.5 text-sm text-white/90"
        >
          {{ caption }}
        </p>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'

type Props = {
  /** Full image source (required) */
  src: string
  /** Thumbnail <img> classes (applies to trigger image) */
  thumbClass?: string
  /** Extra classes for the overlay image */
  overlayImgClass?: string
  /** Alt text for image */
  alt?: string
  /** Optional caption shown at bottom */
  caption?: string
  /** Show “Open original” button */
  showOriginalLink?: boolean
  /** Start open by default */
  defaultOpen?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  thumbClass:
    'size-28 rounded-xl object-cover ring-1 ring-ink-200 hover:ring-brand-500 transition',
  overlayImgClass: '',
  alt: 'Image',
  caption: '',
  showOriginalLink: true,
  defaultOpen: false,
})

const isOpen = ref(!!props.defaultOpen)

function lockScroll(lock: boolean) {
  if (typeof document === 'undefined') return
  const el = document.documentElement
  if (lock) el.style.overflow = 'hidden'
  else el.style.overflow = ''
}

function open() {
  isOpen.value = true
}
function close() {
  isOpen.value = false
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') close()
}

watch(isOpen, (v) => {
  lockScroll(v)
})

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  lockScroll(false)
})

defineExpose({ open, close })
</script>
