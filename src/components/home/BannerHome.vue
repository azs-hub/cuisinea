<template>
  <section
    class="home-banner"
    data-testid="home-banner"
  >
    <div class="home-banner__hero page-container">
      <div class="home-banner__content">
        <p class="home-banner__eyebrow">Your recipe collection</p>
        <h1 class="home-banner__title">Cook what you love. Keep what works.</h1>
        <p class="home-banner__lead">
          Save, organise and rediscover the recipes you actually cook, all in one calm, searchable
          place.
        </p>
        <div class="home-banner__actions">
          <AppButton
            :to="{ name: 'recipes' }"
            size="lg"
            >Browse recipes</AppButton
          >
          <AppButton
            :to="{ name: 'register' }"
            variant="outline"
            size="lg"
            >Create an account</AppButton
          >
        </div>
      </div>

      <!-- Placeholder until the photo question is settled (real photos or colour blocks) -->
      <div
        class="home-banner__photo"
        aria-hidden="true"
      >
        <span>Dish photo</span>
      </div>
    </div>

    <div class="page-container">
      <ul
        class="home-banner-categories"
        aria-label="Categories"
      >
        <li
          v-for="item in recipesStore.categories"
          :key="item.id"
          class="home-banner-categories__item"
        >
          <PvButton
            :label="item.label"
            @click="setSelectedCategory(item)"
            :class="{ selected: recipesStore.checkSelectedCategory(item.id) }"
            class="home-banner-categories__chip"
            outlined
            data-testid="home-banner--category-btn"
          />
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import type { RecipeCategory } from '@/modules/recipes/types'
import { useRecipesStore } from '@/modules/recipes/store'
import AppButton from '@/components/shared/AppButton.vue'

/*
  Store
*/
const recipesStore = useRecipesStore()

/*
  Methods
*/
const setSelectedCategory = (category: RecipeCategory): void => {
  recipesStore.setSelectedCategory(category)
}

/*
  Hooks
*/
// Load categories before the component load
onMounted(() => {
  recipesStore.fetchAllCategories()
})
</script>

<style scoped lang="scss">
.home-banner {
  &__hero {
    @apply flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-12 pt-7 sm:pt-12 lg:pt-14 pb-6;
  }

  &__content {
    @apply flex-1 min-w-0;
  }

  &__eyebrow {
    @apply mb-3 sm:mb-4 text-[13px] sm:text-sm font-semibold tracking-[0.08em] uppercase text-cuisinea-700;
  }

  &__title {
    @apply mb-5 font-bold text-[40px] sm:text-[52px] lg:text-[64px] leading-[1.04] tracking-[-0.02em];
  }

  &__lead {
    @apply mb-8 max-w-[480px] text-[17px] sm:text-[19px] text-muted;
  }

  &__actions {
    @apply flex flex-wrap gap-3;
  }

  &__photo {
    @apply flex flex-1 items-center justify-center min-w-0 h-[240px] sm:h-[320px] lg:h-[480px] rounded-hero bg-tint-rose text-cuisinea-800 text-sm font-medium;
  }

  &-categories {
    @apply flex gap-2.5 py-6 overflow-x-auto sm:flex-wrap sm:overflow-visible;

    &__item {
      @apply shrink-0;
    }

    &__chip {
      @apply min-h-[44px] px-5 rounded-full border border-solid border-line-strong bg-white text-ink text-[15px] font-medium;

      &:hover,
      &.selected {
        @apply bg-ink text-white border-ink;
      }
    }
  }
}
</style>
