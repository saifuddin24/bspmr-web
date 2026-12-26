<script setup lang="ts">
// কনফারেন্স অ্যাডমিন পেজের হেডার: crumbs = Admin > Conferences > <কনফারেন্স> > <সেকশন>
// `overview` হলে শিরোনাম = কনফারেন্সের নাম (পুরনো [id].vue-র h1)
const props = defineProps<{ title?: string; subtitle?: string; overview?: boolean }>();
const conference = inject<Ref<any>>("conference", ref(null));

const crumbs = computed(() => {
  const c = conference.value;
  const list: { label: string; to?: string }[] = [
    { label: "Admin", to: "/admin" },
    { label: "Conferences", to: "/conference-admin" },
  ];
  if (c) list.push(props.overview ? { label: c.short_name } : { label: c.short_name, to: `/conference-admin/${c.id}` });
  if (!props.overview && props.title) list.push({ label: props.title });
  return list;
});
</script>

<template>
  <UiPanelHead
    :title="overview ? conference?.short_name || '' : title || ''"
    :subtitle="subtitle ?? (overview ? conference?.title : conference?.short_name)"
    :crumbs="crumbs"
  >
    <slot />
  </UiPanelHead>
</template>
