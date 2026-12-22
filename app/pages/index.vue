<script setup lang="ts">
definePageMeta({ layout: "home" });
</script>

<template>
  <HomeHeroBanner />
  <HomeEventsSection />
  <HomeResearchSection />
  <HomeMembershipCta />
  <HomeFindPhysiatrist />

  <HomeNoticesSection />
  <HomeVideosSection :count="2" />

  <HomeAboutSection />
</template>
