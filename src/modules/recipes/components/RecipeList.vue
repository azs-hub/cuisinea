<template>
  <ul
    class="recipe-list"
    :class="`recipe-list--${columns}-cols`"
  >
    <li
      v-for="recipe in recipes"
      :key="recipe.id"
      class="recipe-list__item"
      data-testid="recipe-list-container"
    >
      <CardRecipe :recipe="recipe" />
    </li>
  </ul>
</template>

<script setup lang="ts">
import CardRecipe from './CardRecipe.vue'
import type { Recipe } from '../types'

withDefaults(
  defineProps<{
    recipes: Recipe[]
    columns?: 3 | 4
  }>(),
  {
    columns: 3,
  }
)
</script>

<style scoped lang="scss">
.recipe-list {
  @apply grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6;

  &--3-cols {
    @apply lg:grid-cols-3;
  }
  &--4-cols {
    @apply lg:grid-cols-4;
  }

  &__item {
    @apply flex;
  }
}
</style>
