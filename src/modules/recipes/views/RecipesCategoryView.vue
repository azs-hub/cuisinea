<template>
  <div class="recipes-category page-container">
    <nav
      class="recipes-category__breadcrumb"
      aria-label="Breadcrumb"
    >
      <RouterLink :to="{ name: 'home' }">Home</RouterLink>
      <span aria-hidden="true">/</span>
      <span>Recipes</span>
    </nav>

    <header class="recipes-category__title">
      <h1
        class="h1"
        v-html="recipesViewTitle"
      ></h1>
      <h2 class="h3">{{ recipesViewSubTitle }}</h2>
    </header>

    <!-- Search, sort and filters are static for the design: not wired yet -->
    <div class="recipes-category__toolbar">
      <label class="recipes-category__search">
        <AppIcon
          name="search"
          :size="18"
        />
        <span class="sr-only">Search recipes</span>
        <input
          type="search"
          placeholder="Search recipes"
        />
      </label>
      <button
        type="button"
        class="recipes-category__filters-btn"
        @click="isFiltersOpen = !isFiltersOpen"
      >
        <AppIcon
          name="filter"
          :size="18"
        />
        Filters
      </button>
      <label class="recipes-category__sort">
        <span>Sort by</span>
        <select>
          <option>Newest</option>
          <option>Quickest</option>
          <option>Easiest</option>
        </select>
      </label>
    </div>

    <div class="recipes-category__layout">
      <RecipeFilters
        class="recipes-category__filters"
        :class="{ 'recipes-category__filters--open': isFiltersOpen }"
      />

      <div class="recipes-category__results">
        <RecipesList
          v-if="isRecipesAvailable"
          :recipes="recipes"
        />
        <PvPanel
          v-else
          class="recipes-category__empty"
        >
          <p>No recipes available</p>
        </PvPanel>

        <nav
          v-if="isRecipesAvailable"
          class="recipes-category__pagination"
          aria-label="Pagination"
        >
          <button
            type="button"
            class="recipes-category__page recipes-category__page--active"
            aria-current="page"
          >
            1
          </button>
          <button
            type="button"
            class="recipes-category__page"
          >
            2
          </button>
          <button
            type="button"
            class="recipes-category__page"
          >
            3
          </button>
        </nav>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Recipe, RecipeCategory } from '../types'
import { getRecipesByCategoryId, getRecipeCategory } from '../api'
import { useRoute } from 'vue-router'
import RecipesList from '../components/RecipeList.vue'
import RecipeFilters from '../components/RecipeFilters.vue'
import AppIcon from '@/components/shared/AppIcon.vue'
import { getParamValue } from '@/utilities/helpers/stringUtils'

const route = useRoute()
const isFiltersOpen = ref<boolean>(false)
const categoryId: string | string[] = getParamValue(route.params.categoryId)

/*
  Computed
*/

const currentCategory = computed<RecipeCategory | undefined>(() => getRecipeCategory(categoryId))
const recipes = computed<Recipe[]>(() => getRecipesByCategoryId(categoryId))
const isRecipesAvailable = computed<boolean>(() => !!recipes.value.length)
const recipesViewTitle = computed<string>(
  () =>
    `Discover all our <span class='recipes-category__title--underline'>${currentCategory?.value?.label}</span> Recipes`
)
const recipesViewSubTitle = computed<string>(() => `${recipes.value.length} Recipes`)
</script>

<style lang="scss">
.recipes-category {
  @apply py-6 sm:py-10;

  &__breadcrumb {
    @apply flex items-center gap-2 mb-6 text-sm text-muted;

    a {
      @apply text-muted;
    }
  }

  &__title {
    @apply mb-6 sm:mb-8;

    .h1 {
      @apply font-display font-bold text-[32px] sm:text-5xl leading-tight tracking-[-0.02em] text-ink mb-2;
    }

    .h3 {
      @apply font-sans font-normal text-muted text-base;
    }

    &--underline {
      @apply text-cuisinea-700;
    }
  }

  &__toolbar {
    @apply flex flex-wrap items-center gap-3 mb-6;
  }

  &__search {
    @apply flex items-center gap-2 flex-1 min-w-[220px] h-11 px-4 rounded-full bg-white border border-solid border-line-field text-muted;

    input {
      @apply flex-1 bg-transparent border-0 outline-none text-ink text-[15px];
    }
  }

  &__filters-btn {
    @apply inline-flex items-center gap-2 h-11 px-4 rounded-full bg-white border border-solid border-line-strong font-semibold text-ink cursor-pointer lg:hidden;
  }

  &__sort {
    @apply inline-flex items-center gap-2 text-sm text-muted;

    select {
      @apply h-11 px-4 rounded-full bg-white border border-solid border-line-strong text-ink font-medium;
    }
  }

  &__layout {
    @apply grid gap-6 lg:grid-cols-[260px_1fr] lg:gap-8 items-start;
  }

  &__filters {
    @apply hidden lg:flex;

    &--open {
      @apply flex;
    }
  }

  &__empty {
    @apply rounded-card;
  }

  &__pagination {
    @apply flex justify-center gap-2 mt-10;
  }

  &__page {
    @apply w-11 h-11 rounded-full bg-white border border-solid border-line-strong font-semibold text-ink cursor-pointer;

    &--active {
      @apply bg-cuisinea-600 border-cuisinea-600 text-white;
    }
  }
}
</style>
