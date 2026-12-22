<script setup lang="ts">
definePageMeta({ layout: "home" });
</script>

<template>
  <UiPageHero
    eyebrow="Watch"
    title="Latest Published Videos"
    subtitle="Recent talks, workshops and highlights from BSPMR."
    :crumbs="[{ label: 'Videos' }]"
  />

  <section class="py-16">
    <div class="wrap">
      <VideoItems />
    </div>
  </section>
</template>
