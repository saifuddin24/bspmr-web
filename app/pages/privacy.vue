<script setup lang="ts">
// ডেটা আগের privacy.vue-র মতোই
definePageMeta({ layout: "home" });

const siteContentStore = useSiteContentStore();
const { data: siteContent } = await useAsyncData("privacy-content", () =>
  siteContentStore.fetchSiteContent(),
);

const privacy = computed(() => siteContent.value?.privacy_policy || "");
</script>

<template>
  <UiPageHero
    eyebrow="Legal"
    title="Privacy Policy"
    subtitle="Your privacy is important to us. This policy outlines how we handle your personal information."
    :crumbs="[{ label: 'Privacy Policy' }]"
  />

  <section class="py-16">
    <div class="wrap">
      <div class="ui-card mx-auto max-w-4xl p-6 md:p-10">
        <div v-if="privacy" class="prose-bspmr whitespace-pre-line" v-html="privacy"></div>

        <div v-else class="prose-bspmr">
          <h2 class="!mt-0">Information We Collect</h2>
          <ul>
            <li>Personal information you provide (e.g., name, email).</li>
            <li>Usage data (e.g., pages visited, time spent).</li>
            <li>Cookies and tracking technologies.</li>
          </ul>

          <h2>How We Use Your Information</h2>
          <ul>
            <li>To provide and maintain our services.</li>
            <li>To improve user experience and analyze usage.</li>
            <li>To communicate with you (e.g., updates, promotions).</li>
          </ul>

          <h2>Data Security</h2>
          <p>
            We implement security measures to protect your information. However, no method of transmission over the
            internet is 100% secure.
          </p>

          <h2>Your Rights</h2>
          <p>
            You have the right to access, correct, or delete your personal information. Contact us to exercise these
            rights.
          </p>

          <h2>Changes to This Policy</h2>
          <p>
            We may update this privacy policy from time to time. Changes will be posted on this page with an updated
            effective date.
          </p>

          <h2>Contact Us</h2>
          <p class="!mb-0">
            If you have any questions about this privacy policy, please contact us at [contact email].
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
