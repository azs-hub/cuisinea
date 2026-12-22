<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'
import NavBar from '@/components/NavBar.vue'
import AppFooter from '@/components/AppFooter.vue'
import { useAuthStore } from '@/stores/user'

const authStore = useAuthStore()
const route = useRoute()
const router = useRouter()

function logout() {
  authStore.logout()
  // Stay on a public page, leave a protected one
  if (route.meta.requiresAuth) router.push({ name: 'home' })
}
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <a
      href="#content"
      class="sr-only focus:not-sr-only focus:p-3 focus:font-bold"
      >Skip to content</a
    >
    <NavBar
      :user="authStore.user"
      @logout="logout"
    />
    <div
      id="content"
      tabindex="-1"
      class="flex-1 pb-16"
    >
      <slot />
    </div>
    <AppFooter />
  </div>
</template>
