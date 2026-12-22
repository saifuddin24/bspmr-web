<script setup lang="ts"></script>

<template>
  <div
    class="home-root flex min-h-screen flex-col bg-ink-50 font-(family-name:--font-body) text-ink-900"
  >
    <LayoutHomeHeader class="print:hidden" />
    <main class="grow">
      <slot />
    </main>
    <LayoutHomeFooter class="print:hidden" />
  </div>
</template>
