<script setup lang="ts">
import { RouterView } from 'vue-router'
import NavBar from './components/NavBar.vue'
import Footer from './components/Footer.vue'
import TabBar from './components/TabBar.vue'
</script>

<template>
  <div class="app">
    <NavBar />
    <main class="app__main">
      <RouterView :key="$route.path" />
    </main>
    <Footer />
    <TabBar />
  </div>
</template>

<style scoped lang="scss">
.app {
  @apply flex flex-col min-h-screen;

  &__main {
    @apply flex-1;
  }
}
</style>
