<script setup lang="ts">
// লজিক আগের event/registration/FieldValue.vue-র মতোই; স্টাইল নতুন
const props = defineProps({
  regData: {
    type: Object,
    required: true,
    default: () => ({}),
  },
});

const fileIsImageFile = computed(() => {
  if (typeof props.regData.value === "string") {
    return /\.(jpe?g|png|gif|webp|bmp|tiff|svg)$/i.test(props.regData.value);
  }
  return false;
});

const filenameIsUrl = computed(() => {
  if (typeof props.regData.value !== "string") return false;
  try {
    const url = new URL(props.regData.value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
});
</script>

<template>
  <div>
    <template v-if="regData.input_type == 'file'">
      <template v-if="fileIsImageFile">
        <slot name="image" :src="regData.value">
          <div class="w-full overflow-hidden rounded-xl border border-ink-100 shadow-sm">
            <img :src="regData.value" alt="" />
          </div>
        </slot>
      </template>
      <template v-else>
        <slot name="url" :url="regData.value">
          <div class="break-all">
            <a
              v-if="filenameIsUrl"
              :href="regData.value"
              target="_blank"
              class="text-brand-700 hover:underline"
            >
              {{ regData.value }}</a
            ><span v-else>{{ regData.value }}</span>
          </div>
        </slot>
      </template>
    </template>

    <template v-else>
      <slot name="otherValue" :value="regData.value">
        <div>{{ regData.value }}</div>
      </slot>
    </template>
  </div>
</template>
