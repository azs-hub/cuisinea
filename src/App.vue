<script setup lang="ts">
import { RouterView } from 'vue-router'
import NavBar from './components/NavBar.vue'
import AppFooter from './components/AppFooter.vue'
import { Toaster } from './components/ui/toast'
</script>

<template>
  <NavBar />
  <RouterView :key="$route.path" />
  <AppFooter />
  <Toaster />
</template>

<style scoped></style>
