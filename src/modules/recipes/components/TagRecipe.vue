<template>
  <ul
    class="recipe-tags"
    data-testid="recipe-tags"
  >
    <li
      v-for="tag in tags"
      :key="tag.id"
      class="recipe-tags__tag"
    >
      <RouterLink
        :to="{ name: 'recipesCategory', params: { categoryId: tag.id } }"
        class="recipe-tags__link"
        data-testid="recipe-tags-link"
      >
        <AppChip>{{ tag.label }}</AppChip>
      </RouterLink>
    </li>
  </ul>
</template>

<script setup lang="ts">
import type { RecipeCategory } from '../types'
import AppChip from '@/components/shared/AppChip.vue'

defineProps<{
  tags: RecipeCategory[]
}>()
</script>

<style scoped lang="scss">
.recipe-tags {
  @apply flex flex-wrap gap-2 capitalize;

  &__link {
    @apply no-underline;
  }
}
</style>
