<script setup lang="ts">
definePageMeta({ layout: "home" });
</script>

<template>
  <UiPageHero
    eyebrow="Reach us"
    title="Contact Us"
    subtitle="Get in touch with BSPMR."
    :crumbs="[{ label: 'Contact' }]"
  />

  <section class="py-16">
    <div class="wrap">
      <ContactInfo />
    </div>
  </section>
</template>
