<template>
  <nav
    aria-label="Sections"
    class="tab-bar"
    data-testid="tab-bar"
  >
    <RouterLink
      v-for="tab in tabs"
      :key="tab.label"
      :to="tab.path"
      class="tab-bar__tab"
    >
      <AppIcon
        :name="tab.icon"
        :size="22"
      />
      <span>{{ tab.label }}</span>
    </RouterLink>
  </nav>
</template>

<script setup lang="ts">
import AppIcon from '@/components/shared/AppIcon.vue'
import type { IconName } from '@/components/shared/icons'

/*
  Phone only: bottom tab bar from the v2 mockups
*/
const tabs: { label: string; icon: IconName; path: object }[] = [
  { label: 'Home', icon: 'home', path: { name: 'home' } },
  { label: 'Recipes', icon: 'search', path: { name: 'recipes' } },
  { label: 'My recipes', icon: 'book', path: { name: 'my-recipes' } },
  { label: 'Favourites', icon: 'heart', path: { name: 'my-recipes', query: { filter: 'favourites' } } },
]
</script>

<style scoped lang="scss">
.tab-bar {
  @apply sticky bottom-0 z-10 flex sm:hidden bg-white border-0 border-t border-solid border-line px-1;

  &__tab {
    @apply flex flex-1 flex-col items-center justify-center gap-0.5 min-h-[60px] text-muted no-underline text-xs font-medium;

    &.router-link-exact-active {
      @apply text-cuisinea-700 font-semibold;
    }
  }
}
</style>
