<script setup lang="ts">
// আগের components/SearchInput.vue-র লজিক হুবহু: v-model, @search, minLength, URL-এর ?search= আপডেট।
// শুধু নতুন ডিজাইন (typing-animated placeholder বাদ, সাধারণ placeholder)।
const route = useRoute();
const router = useRouter();

const props = defineProps<{
  modelValue: string;
  minLength?: number;
  placeholder?: string;
}>();

const emit = defineEmits<{
  (e: "update:modelValue", value: string): void;
  (e: "search", value: string): void;
}>();

const input = ref(props.modelValue);
const minLength = props.minLength ?? 3;

watch(
  () => props.modelValue,
  (v) => {
    input.value = v;
  },
);
watch(input, (v) => emit("update:modelValue", v));

const onInput = () => {
  const query = { ...route.query, search: input.value || undefined };
  router.replace({ path: route.path, query });
};

const submit = () => {
  if (input.value.length >= minLength || input.value.length === 0) {
    emit("update:modelValue", input.value);
    emit("search", input.value);
  }
};
</script>

<template>
  <div class="relative">
    <i class="far fa-search pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-ink-400"></i>
    <input
      v-model="input"
      type="search"
      :placeholder="placeholder || 'Search…'"
      aria-label="Search"
      class="w-full rounded-full border border-ink-200 bg-white py-3 pl-11 pr-24 text-sm text-ink-900 placeholder:text-ink-400 transition focus:border-brand-500 focus:outline-hidden focus:ring-4 focus:ring-brand-100"
      @input="onInput"
      @keyup.enter="submit"
    />
    <button
      v-if="input.length"
      type="button"
      class="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-full bg-brand-600 px-4 py-1.5 text-xs font-bold text-white transition-colors hover:bg-brand-700"
      @click="submit"
    >
      Search
    </button>
  </div>
</template>
