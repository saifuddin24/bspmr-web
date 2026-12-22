<script setup lang="ts">
// লজিক আগের research/Item.vue-র মতোই (card → public-show); শুধু ডিজাইন নতুন
const props = defineProps<{
  research: {
    id: number;
    title: string;
    description: string;
    status: string;
    tags: string[];
    file?: string;
    created_at: string;
    member?: {
      user?: {
        name: string;
        designation?: string;
        photo?: string;
        institute?: {
          name: string;
        };
      };
    };
  };
}>();

const initial = computed(() =>
  (props.research.member?.user?.name || "?").trim().charAt(0).toUpperCase(),
);
</script>

<template>
  <NuxtLink
    :to="`/researches/${research.id}/public-show`"
    class="group flex h-full flex-col rounded-2xl border border-ink-100 bg-white p-6 transition-all hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-ink-900/5"
  >
    <div class="flex items-center gap-3">
      <img
        v-if="research.member?.user?.photo"
        :src="research.member.user.photo"
        alt=""
        class="size-11 shrink-0 rounded-full border border-ink-100 object-cover"
      />
      <span
        v-else
        class="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-50 font-bold text-brand-700"
      >
        {{ initial }}
      </span>
      <div class="min-w-0">
        <h4 class="truncate text-sm font-bold text-ink-950">
          {{ research.member?.user?.name || "Unknown Author" }}
        </h4>
        <p class="truncate text-xs text-ink-500">
          {{ research.member?.user?.designation || "Unknown Designation" }}
        </p>
      </div>
    </div>

    <h3
      class="mt-5 line-clamp-2 text-lg font-bold leading-snug text-ink-950 transition-colors group-hover:text-brand-700"
    >
      {{ research.title }}
    </h3>
    <p class="mt-2 line-clamp-3 grow text-sm leading-relaxed text-ink-600">
      {{ research.description }}
    </p>
    <span class="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
      View details
      <i class="far fa-arrow-right text-xs transition-transform group-hover:translate-x-1"></i>
    </span>
  </NuxtLink>
</template>
