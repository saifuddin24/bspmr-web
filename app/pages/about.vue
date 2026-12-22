<script setup lang="ts">
definePageMeta({ layout: "home" });
</script>

<template>
  <UiPageHero
    eyebrow="Who we are"
    title="About BSPMR"
    subtitle="The leading professional organization dedicated to advancing Physical Medicine and Rehabilitation in Bangladesh."
    :crumbs="[{ label: 'About' }]"
  />

  <section class="py-16">
    <div class="wrap">
      <AboutContent />
    </div>
  </section>
</template>
