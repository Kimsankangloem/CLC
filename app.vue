<script setup lang="ts">
const { initTheme } = useTheme()
const { initLocale } = useLocale()
const { initRentals } = useFleet()

onMounted(() => {
  initTheme()
  initLocale()
  initRentals()
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
