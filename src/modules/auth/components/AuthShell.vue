<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import BrandName from '@/components/shared/BrandName.vue'

defineProps<{
  title: string
  intro: string
}>()

const route = useRoute()

// The page the user asked for must survive a switch between the two forms
const links = computed(() =>
  [
    { name: 'login', label: 'Log in' },
    { name: 'register', label: 'Sign up' },
  ].map((link) => ({
    ...link,
    to: { name: link.name, query: route.query },
    current: route.name === link.name,
  }))
)
</script>

<template>
  <div class="flex min-h-screen flex-wrap">
    <main class="flex flex-[1_1_480px] flex-col px-6 py-8 md:px-12">
      <RouterLink
        to="/"
        class="self-start text-4xl"
      >
        <BrandName />
      </RouterLink>
      <div class="mx-auto flex w-full max-w-105 flex-1 flex-col justify-center gap-5 py-10">
        <h1 class="text-4xl md:text-5xl">{{ title }}</h1>
        <p class="text-lg text-ink-muted">{{ intro }}</p>
        <nav
          aria-label="Account"
          class="flex self-start overflow-hidden rounded-full border-2 border-ink bg-field"
        >
          <RouterLink
            v-for="link in links"
            :key="link.name"
            :to="link.to"
            :aria-current="link.current ? 'page' : undefined"
            :class="[
              'flex min-h-control items-center px-6 font-bold focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-accent',
              link.current && 'bg-ink text-cream',
            ]"
            >{{ link.label }}</RouterLink
          >
        </nav>
        <slot />
      </div>
    </main>
    <aside class="flex min-h-80 flex-[1_1_480px] items-center justify-center bg-tint-pink p-12">
      <p
        class="max-w-120 text-center font-display text-4xl leading-snug font-extrabold md:text-6xl md:leading-snug"
      >
        Your recipes,
        <em class="text-accent underline decoration-wavy underline-offset-8">wherever</em> you cook.
      </p>
    </aside>
  </div>
</template>
