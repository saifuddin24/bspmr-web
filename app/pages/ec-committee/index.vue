<script setup lang="ts">
definePageMeta({ layout: "home" });
</script>

<template>
  <UiPageHero
    eyebrow="Leadership"
    title="EC Committee Members"
    :crumbs="[{ label: 'EC Committee' }]"
  />

  <section class="py-16">
    <div class="wrap">
      <EcCommitteeList />
    </div>
  </section>
</template>
