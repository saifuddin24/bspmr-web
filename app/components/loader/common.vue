<template>
  <div class="card-bg flex w-full flex-col items-center space-y-2 p-8">
    <div class="relative h-12 w-12">
      <!-- Static Border -->
      <div
        class="absolute inset-0 h-full w-full rounded-full border-4 border-gray-200"
      ></div>

      <!-- Animated Spinning Border -->
      <div
        class="absolute inset-0 h-full w-full animate-spin rounded-full border-4 border-solid border-transparent border-t-indigo-600"
      ></div>
    </div>
    <span class="text-sm text-indigo-600">Loading...</span>
  </div>
</template>
