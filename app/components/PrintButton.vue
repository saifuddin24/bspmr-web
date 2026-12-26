<script setup>
const printTable = () => {
  window.print();
};
</script>
<template>
  <button type="button" class="ui-btn-primary" @click="printTable">
    <i class="far fa-print"></i>
    Print
  </button>
</template>
