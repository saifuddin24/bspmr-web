<script setup lang="ts">
// Life Member নম্বর আপডেট মডাল (আগের members/index.vue-র inline মডাল; লজিক একই)
const props = defineProps<{
  show: boolean;
  member: any;
}>();

const emit = defineEmits<{
  (e: "close"): void;
  (e: "submit", lmNo: number | undefined): void;
}>();

const lmNo = ref<number | undefined>(undefined);

// খোলার সময় বর্তমান lm_no দিয়ে শুরু
watch(
  () => props.show,
  (open) => {
    if (open && props.member) lmNo.value = props.member.lm_no;
  },
  { immediate: true },
);
</script>

<template>
  <Teleport to="body">
    <OverlyModal v-if="show && member" class="!z-[100]" @click.self="emit('close')">
      <div class="p-5 md:p-7">
        <h3 class="text-xl font-extrabold text-ink-900">Update Member LM No.</h3>
        <div class="mt-3 space-y-1 rounded-xl bg-ink-50 p-4 text-sm text-ink-700">
          <p>Name: <strong class="text-ink-900">{{ member?.user?.name }}</strong></p>
          <p>BMDC No: <strong class="text-ink-900">{{ member?.bmdc_reg_no }}</strong></p>
        </div>

        <div class="mt-4">
          <label for="lm_no" class="ui-label">Life Member No</label>
          <input id="lm_no" v-model="lmNo" class="ui-input" type="number" />
        </div>

        <div class="mt-6 flex justify-end gap-3">
          <button type="button" class="ui-btn-outline" @click="emit('close')">Cancel</button>
          <button type="button" class="ui-btn-primary" @click="emit('submit', lmNo)">Update</button>
        </div>
      </div>
    </OverlyModal>
  </Teleport>
</template>
