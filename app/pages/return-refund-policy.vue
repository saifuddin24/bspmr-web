<script setup lang="ts">
// ডেটা আগের return-refund-policy.vue-র মতোই
definePageMeta({ layout: "home" });

const siteContentStore = useSiteContentStore();
const { data: siteContent } = await useAsyncData("return-refund-content", () =>
  siteContentStore.fetchSiteContent(),
);

const policy = computed(
  () =>
    siteContent.value?.return_refund_policy ||
    "Refunds will be processed within 7 to 10 working days after approval.",
);
</script>

<template>
  <UiPageHero
    eyebrow="Legal"
    title="Return and Refund Policy"
    subtitle="Please review our return and refund process before making a payment."
    :crumbs="[{ label: 'Return and Refund Policy' }]"
  />

  <section class="py-16">
    <div class="wrap">
      <div class="ui-card mx-auto max-w-4xl p-6 md:p-10">
        <div class="prose-bspmr whitespace-pre-line" v-html="policy"></div>
      </div>
    </div>
  </section>
</template>
