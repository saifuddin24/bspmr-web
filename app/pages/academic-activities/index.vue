<script setup lang="ts">
definePageMeta({ layout: "home" });
</script>

<template>
  <UiPageHero
    eyebrow="Learn"
    title="Latest Academic Activities"
    :crumbs="[{ label: 'Academic Activities' }]"
  />

  <section class="py-16">
    <div class="wrap">
      <AcademicActivityList />
    </div>
  </section>
</template>
