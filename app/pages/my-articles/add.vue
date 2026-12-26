<script setup lang="ts">
const router = useRouter();
definePageMeta({
  layout: "app",
  middleware: "auth",
  requiresAuth: true,
});
</script>

<template>
  <div class="mx-auto w-full max-w-4xl space-y-6">
    <UiPanelHead
      title="Create New Article"
      :crumbs="[
        { label: 'Dashboard', to: '/dashboard' },
        { label: 'My Articles', to: '/my-articles' },
        { label: 'Add' },
      ]"
    >
      <BackButton />
    </UiPanelHead>

    <MyArticleForm :on-success="() => router.push('/my-articles')" />
  </div>
</template>
