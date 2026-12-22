<script setup lang="ts">
// ডেটা আগের terms.vue-র মতোই
definePageMeta({ layout: "home" });

const siteContentStore = useSiteContentStore();
const { data: siteContent } = await useAsyncData("terms-content", () =>
  siteContentStore.fetchSiteContent(),
);

const terms = computed(() => siteContent.value?.terms_conditions || "");
</script>

<template>
  <UiPageHero
    eyebrow="Legal"
    title="Terms of Service"
    subtitle="Please read our terms of service carefully before using our platform."
    :crumbs="[{ label: 'Terms of Service' }]"
  />

  <section class="py-16">
    <div class="wrap">
      <div class="ui-card mx-auto max-w-4xl p-6 md:p-10">
        <div v-if="terms" class="prose-bspmr whitespace-pre-line" v-html="terms"></div>

        <div v-else class="prose-bspmr">
          <h2 class="!mt-0">Terms of Service</h2>
          <p>
            By accessing or using our platform, you agree to comply with and be bound by the following terms and
            conditions:
          </p>
          <ul>
            <li>Use of the platform is at your own risk.</li>
            <li>Content submitted must be original and not infringe on any copyrights.</li>
            <li>We reserve the right to remove any content that violates our policies.</li>
            <li>Users must respect the privacy and rights of others.</li>
            <li>We may modify these terms at any time without prior notice.</li>
            <li>Your continued use of the platform constitutes acceptance of the new terms.</li>
          </ul>
          <div class="mt-6 rounded-xl bg-brand-50 p-4">
            <p class="!mb-0 font-medium text-ink-900">
              For more details, please refer to our
              <NuxtLink to="/privacy">Privacy Policy</NuxtLink>.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
