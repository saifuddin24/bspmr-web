<script setup lang="ts">
definePageMeta({ layout: "home" });
</script>

<template>
  <UiPageHero
    eyebrow="Membership"
    title="BSPMR General Members"
    :crumbs="[{ label: 'Membership', to: '/membership' }, { label: 'General Members' }]"
  />

  <section class="py-16">
    <div class="wrap">
      <MembersMemberDirectory type="general" />
    </div>
  </section>
</template>
