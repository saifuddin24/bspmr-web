<script setup lang="ts">
definePageMeta({ layout: "home" });
</script>

<template>
  <UiPageHero
    eyebrow="Directory"
    title="Find a Physiatrist"
    subtitle="Search for physiatrists by location"
    :crumbs="[{ label: 'Find a Physiatrist' }]"
  />

  <section class="py-16">
    <div class="wrap">
      <ChamberFind />
    </div>
  </section>
</template>
