<script setup lang="ts">
import { RouterView, useRoute } from 'vue-router'
import DefaultLayout from './layouts/DefaultLayout.vue'
import { Toaster } from './components/ui/toast'

const route = useRoute()
</script>

<template>
  <RouterView
    v-if="route.meta.bare"
    :key="$route.path"
  />
  <DefaultLayout v-else>
    <RouterView :key="$route.path" />
  </DefaultLayout>
  <Toaster />
</template>

<style scoped></style>
