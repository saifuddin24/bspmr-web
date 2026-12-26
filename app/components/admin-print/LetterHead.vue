<script setup lang="ts">
// প্রিন্ট রিপোর্টের letterhead: আগের components/LetterHead.vue-র হুবহু কনটেন্ট (লোগো public/logo.png)
</script>

<template>
  <div style="font-family: 'Times New Roman', Times, serif">
    <header class="flex items-start justify-center border-b-2 border-ink-200 pb-4 print:border-neutral-300">
      <div class="flex items-start gap-4">
        <img src="/logo.png" alt="Organization Logo" class="h-16 w-auto" />
        <div>
          <h2 class="text-xl font-bold text-ink-900">
            BSPMR (Bangladesh Society of Physical Medicine &amp; Rehabilitation)
          </h2>
          <div class="flex flex-wrap gap-x-6 gap-y-1">
            <div>
              <i class="fad fa-phone pr-2"></i>
              <span class="text-sm text-ink-600">01715101418</span>
            </div>
            <div>
              <i class="fad fa-at pr-2"></i>
              <span class="text-sm text-ink-600">bspmrcon@gmail.com</span>
            </div>
            <div>
              <i class="fad fa-map-marker-alt pr-2"></i>
              <span class="text-sm text-ink-600">Dhaka, Bangladesh</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  </div>
</template>
