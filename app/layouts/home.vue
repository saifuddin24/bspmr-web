<script setup lang="ts"></script>

<template>
  <div
    class="home-root flex min-h-screen flex-col bg-ink-50 font-(family-name:--font-body) text-ink-900"
  >
    <!-- Header-এর দুটো root (strip + header), তাই print:hidden ভেতরেই দেওয়া -->
    <LayoutHomeHeader />
    <main class="grow">
      <slot />
    </main>
    <LayoutHomeFooter class="print:hidden" />
  </div>
</template>
