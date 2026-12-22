<script setup lang="ts">
definePageMeta({ layout: "home" });
</script>

<template>
  <UiPageHero
    eyebrow="Membership"
    title="Become a BSPMR Member"
    :crumbs="[{ label: 'Membership Info' }]"
  />

  <section class="py-16">
    <div class="wrap">
      <MembershipInfo />
    </div>
  </section>
</template>
