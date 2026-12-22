<script setup lang="ts">
definePageMeta({ layout: "home" });
</script>

<template>
  <UiPageHero
    eyebrow="Membership"
    title="BSPMR Life Members"
    :crumbs="[{ label: 'Membership', to: '/membership' }, { label: 'Life Members' }]"
  />

  <section class="py-16">
    <div class="wrap">
      <MembersMemberDirectory type="life" />
    </div>
  </section>
</template>
