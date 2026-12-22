<script setup lang="ts">
const title = ref(
  "BSPMR - Bangladesh Society of Physical Medicine & Rehabilitation"
);

const description = ref(
  "The official website of BSPMR, the leading platform for physical medicine and rehabilitation professionals in Bangladesh."
);

const keywords = ref(
  "BSPMR, Physical Medicine, Rehabilitation, Bangladesh, Doctors, Medical Society, Conferences, Medical Events"
);

const image = "/logo.jpg";

useSeoMeta({
  title,
  ogTitle: title,
  description,
  ogDescription: description,
  ogImage: image,
  ogImageAlt: "BSPMR Logo",
  twitterCard: "summary_large_image",
  twitterTitle: title,
  twitterDescription: description,
  twitterImage: image,
  keywords,
});

useHead({
  htmlAttrs: {
    lang: "en",
  },
  link: [
    { rel: "icon", type: "image/png", href: "/favicon.ico" },
    { key: "canonical", rel: "canonical", href: "https://bspmr.org" },
  ],
  bodyAttrs: {
    class: "scrollbar",
  },
});
</script>

<template>
  <div class="font-noto">
    <NuxtLayout class="bg-gray-50 print:bg-white">
      <UiToaster />
      <UiSwal />
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>
