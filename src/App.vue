<script setup lang="ts">
import { RouterView } from 'vue-router'
import NavBar from './components/NavBar.vue'
import AppFooter from './components/AppFooter.vue'
</script>

<template>
  <NavBar />
  <RouterView :key="$route.path" />
  <AppFooter />
</template>

<style scoped></style>
