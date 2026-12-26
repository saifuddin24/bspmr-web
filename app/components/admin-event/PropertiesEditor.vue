<script setup lang="ts">
import type { PropType } from "vue";
// লজিক আগের event/PropertiesEditor.vue-র মতোই (uuid -> crypto.randomUUID); শুধু ডিজাইন নতুন
const props = defineProps({
  modelValue: Array as PropType<any[]>,
  selectedMemberProperties: {
    type: Array as PropType<any[]>,
    default: () => [],
  },
  errors: Object,
  isDefault: {
    type: Boolean,
    default: false,
  },
});
const emit = defineEmits(["update:modelValue", "removeItem"]);
const { $swal } = useNuxtApp();

const properties = computed<any[]>({
  get: () => props.modelValue || [],
  set: (val) => emit("update:modelValue", val),
});

const add = () => {
  properties.value = [
    ...properties.value,
    {
      uuid: crypto.randomUUID(),
      label: "",
      input_type: "text",
      is_required: false,
      meta: {},
    },
  ];
};

const remove = async (uuid: any, id: any) => {
  const res = await $swal.fire({
    title: "Remove this input property?",
    icon: "question",
    showCancelButton: true,
    confirmButtonText: "Remove",
  });
  if (!res.isConfirmed) return;

  properties.value = properties.value.filter((prop: any) => {
    if (uuid && prop.uuid === uuid) {
      return false; // Filter out the property to be removed
    }

    if (id && prop.id === id) {
      return false;
    }

    return true; // Keep other properties
  });

  if (!uuid && !id) {
    console.error("No valid identifier provided for removal.");
    return;
  }

  emit("removeItem", uuid);
};
</script>

<template>
  <div class="space-y-4">
    <template v-for="(prop, index) in properties" :key="prop.id || prop.uuid">
      <AdminEventPropertyItem
        v-if="!props.isDefault || props.selectedMemberProperties.includes(prop.label)"
        v-model:property="properties[index]"
        :errors="errors"
        :index="index"
        :options-editable="!props.isDefault"
        @remove="remove(prop.uuid, prop.id)"
      />
    </template>

    <div v-if="!props.isDefault" class="flex justify-center">
      <button type="button" class="ui-btn-outline" @click="add">
        <i class="far fa-plus-circle"></i> Add More Field
      </button>
    </div>
  </div>
</template>
