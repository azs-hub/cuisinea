<template>
  <div
    v-for="recipe in recipes"
    :key="recipe.id"
    data-testid="recipe-list-container"
  >
    <CardRecipe
      :recipe="recipe"
      class="mb-5"
    />
  </div>
</template>

<script setup lang="ts">
import CardRecipe from './CardRecipe.vue'
import type { Recipe } from '../types'

defineProps<{
  recipes: Recipe[]
}>()
</script>
