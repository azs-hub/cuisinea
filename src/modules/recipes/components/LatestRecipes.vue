<template>
  <section
    class="latest-recipes"
    data-testid="latest-recipes"
  >
    <div class="latest-recipes__header">
      <h2
        v-if="!recipesStore.isCategorySelected"
        class="latest-recipes__title"
        data-testid="latest-recipes-title"
        >Latest Recipes</h2
      >
      <div
        class="latest-recipes__title"
        data-testid="latest-recipes-title-category"
        v-else
      >
        <h2>Latest recipes for</h2>
        <PvChip
          :label="recipesStore.getSelectedCategory.label"
          @remove="recipesStore.setSelectedCategory({} as RecipeCategory)"
          class="latest-recipes__chip"
          removable
      /></div>
      <RouterLink
        :to="{ name: 'recipes' }"
        class="latest-recipes__see-all"
        >See all recipes →</RouterLink
      >
    </div>

    <div
      v-if="recipesStore.isLatestRecipesAvailable"
      data-testid="latest-recipes-list"
    >
      <component
        :is="getLayoutComponent"
        v-bind:recipes="recipesStore.getLatestRecipesByCategory"
        :columns="layout === Layout.carousel ? undefined : 4"
        :data-ref="layout"
        data-testid="latest-recipes-list-layout-component"
      >
      </component>
    </div>
    <div
      v-else
      class="latest-recipes__empty"
    >
      <p data-testid="latest-recipes-no-recipes">{{ noRecipesAvailableLabel }}</p>

      <RouterLink
        v-if="recipesStore.getSelectedCategory?.id"
        :to="{
          name: 'recipesCategory',
          params: { categoryId: recipesStore.getSelectedCategory?.id },
        }"
        class="btn btn-primary"
        data-testid="latest-recipes-category-page-btn"
      >
        <PvButton
          :label="noRecipesAvailableButtonLabel"
          link
        />
      </RouterLink>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted, computed } from 'vue'
import type { Component } from 'vue'
import RecipeList from './RecipeList.vue'
import CarouselRecipes from './CarouselRecipes.vue'
import { useRecipesStore } from '../store'
import { RecipeCategory, Layout } from '../types'

const props = defineProps<{
  layout?: Layout
}>()

/*
  Store
*/
const recipesStore = useRecipesStore()

/*
  Computed
*/
const noRecipesAvailableLabel = computed<string>(() => {
  return recipesStore.getSelectedCategory?.label
    ? `Oh No! There are no latest recipes for the category ${recipesStore.getSelectedCategory?.label}`
    : 'Oh No! There are no latest recipes'
})
const noRecipesAvailableButtonLabel = computed<string>(() => {
  return `Go checkout all our ${recipesStore.getSelectedCategory?.label} recipes.`
})
const getLayoutComponent = computed<Component>(() => {
  switch (props.layout) {
    case Layout.grid:
      return RecipeList
    case Layout.list:
      return RecipeList
    case Layout.carousel:
      return CarouselRecipes
    default:
      return RecipeList // Fallback layout
  }
})

/*
  Hooks
*/
onMounted(async () => {
  await recipesStore.fetchLatestRecipes(10)
})
</script>

<style scoped lang="scss">
.latest-recipes {
  &__header {
    @apply flex flex-wrap items-baseline justify-between gap-4 mb-6 sm:mb-7;
  }

  &__title {
    @apply inline-flex flex-wrap items-center gap-3 font-display font-bold text-[28px] sm:text-4xl tracking-[-0.01em];

    h2 {
      @apply font-bold;
    }
  }

  &__chip {
    @apply bg-cuisinea-100 text-cuisinea-700 text-sm font-semibold rounded-full;
  }

  &__see-all {
    @apply font-semibold text-[15px];
  }

  &__empty {
    @apply p-6 rounded-card bg-white border border-solid border-line text-muted;
  }
}
</style>
