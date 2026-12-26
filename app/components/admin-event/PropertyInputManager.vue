<script setup lang="ts">
import type { PropType } from "vue";
// লজিক আগের event/PropertyInputManager.vue-র মতোই (uuid -> crypto.randomUUID); শুধু ডিজাইন নতুন
const props = defineProps({
  modelValue: {
    type: Array as PropType<any[]>,
    default: () => [],
  },
  errors: {
    type: Object,
    default: () => ({}),
  },
});

const emit = defineEmits(["update:modelValue"]);

// সদস্যের প্রোফাইল থেকে যে ফিল্ডগুলো ফর্মে নেওয়া যায়
const mp = (label: string, input_type: string, meta: any = {}) => ({
  uuid: crypto.randomUUID(),
  source: "member",
  label,
  input_type,
  is_required: false,
  meta,
});

const memberProperties = ref<any[]>([
  mp("father_name", "text"),
  mp("mother_name", "text"),
  mp("spouse_name", "text"),
  mp("gender", "radio", { options: ["Male", "Female", "Other"] }),
  mp("date_of_birth", "date"),
  mp("marital_status", "select"),
  mp("mailing_address", "textarea"),
  mp("permanent_address", "textarea"),
  mp("bmdc_reg_no", "text"),
  mp("national_id_no", "text"),
  mp("orchid_id", "text"),
  mp("specialty", "text"),
  mp("field_of_special_interest", "text"),
  mp("member_of_other_society", "text"),
  mp("number_of_publications", "number"),
]);

const selectedMemberProperties = computed<string[]>({
  set: (propertyLabels) => {
    emitModelValue(propertyLabels, getOtherProperties());
  },
  get: () => {
    return getPropertiesToLabels();
  },
});

const otherProperties = computed<any[]>({
  get: () => getOtherProperties(),
  set: (otherProps) => {
    emitModelValue(selectedMemberProperties.value, otherProps);
  },
});

function emitModelValue(memberPropertyLabels: string[], otherProps: any[]) {
  emit("update:modelValue", [
    ...memberProperties.value.filter((m) => {
      return memberPropertyLabels.includes(m.label);
    }),
    ...otherProps,
  ]);
}

function getPropertiesToLabels() {
  return (
    props.modelValue
      .filter((prop: any) => !!prop.source)
      .map((prop: any) => prop.label) || []
  );
}

function getOtherProperties() {
  return props.modelValue?.length > 0
    ? props.modelValue.filter((prop: any) => !prop.source)
    : [];
}
</script>

<template>
  <div class="space-y-8">
    <div>
      <h4 class="text-base font-extrabold text-ink-900">Select Form Properties of Member</h4>
      <div class="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
        <label
          v-for="property in memberProperties"
          :key="property.label"
          :for="`member_property_${property.label}`"
          class="flex items-center gap-2 text-sm text-ink-700"
        >
          <input
            :id="`member_property_${property.label}`"
            v-model="selectedMemberProperties"
            type="checkbox"
            class="size-4 shrink-0 accent-brand-600"
            :value="property.label"
          />
          <span class="min-w-0 break-words">{{ property.label }}</span>
        </label>
      </div>
    </div>

    <AdminEventPropertiesEditor
      v-model="memberProperties"
      :selected-member-properties="selectedMemberProperties"
      :errors="errors"
      :is-default="true"
    />

    <AdminEventPropertiesEditor v-model="otherProperties" :errors="errors" />
  </div>
</template>
