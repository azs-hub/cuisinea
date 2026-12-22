<script setup lang="ts">
import { RouterView } from 'vue-router'
import DefaultLayout from './layouts/DefaultLayout.vue'
import { Toaster } from './components/ui/toast'
</script>

<template>
  <DefaultLayout>
    <RouterView :key="$route.path" />
  </DefaultLayout>
  <Toaster />
</template>

<style scoped></style>
