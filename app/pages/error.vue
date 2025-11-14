<script setup lang="ts">
const hello = ref(null);
</script>

<template>
  <ClientOnly>
    <p>{{ hello.world }}</p>
  </ClientOnly>
</template>
