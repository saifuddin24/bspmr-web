<script setup lang="ts">
// প্রিন্টযোগ্য কাগজ (letterhead + টেবিল): স্ক্রিনে কার্ড, প্রিন্টে বর্ডার/শ্যাডো ছাড়া (আগের card-bg print:shadow-none)
</script>

<template>
  <div class="ui-card flex flex-col gap-4 p-4 md:p-8 print:rounded-none print:border-0 print:shadow-none">
    <slot />
  </div>
</template>
