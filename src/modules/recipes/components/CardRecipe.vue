<template>
  <div
    class="card-recipe"
    data-testid="card-recipe"
  >
    <article
      v-if="recipe?.id"
      class="card card-recipe__card"
    >
      <div class="card-recipe__media">
        <RouterLink
          :to="{ name: 'recipe', params: { id: recipe.id } }"
          :aria-label="recipe.name"
          class="card-recipe__photo"
          data-testid="card-recipe-btn-link"
        >
          <img
            v-if="recipe.image"
            :src="recipe.image"
            alt=""
            class="card-recipe__image"
          />
        </RouterLink>
        <!-- Favourites are not wired yet (spec: Thu 17) -->
        <button
          type="button"
          class="card-recipe__favourite"
          aria-label="Save to favourites"
        >
          <AppIcon name="heart" />
        </button>
      </div>

      <div class="card-recipe__body">
        <AppChip v-if="recipe.tags?.length">{{ recipe.tags[0].label }}</AppChip>
        <h3 class="card-recipe__title">
          <RouterLink
            :to="{ name: 'recipe', params: { id: recipe.id } }"
            data-testid="card-recipe-title-link"
          >
            {{ recipe.name }}
          </RouterLink>
        </h3>
        <p class="card-recipe__meta">{{ recipeMeta }}</p>
      </div>
    </article>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Recipe } from '../types'
import AppChip from '@/components/shared/AppChip.vue'
import AppIcon from '@/components/shared/AppIcon.vue'

const props = defineProps<{
  recipe: Recipe
}>()

/*
  Computed
*/
const recipeMeta = computed<string>(() =>
  [props.recipe?.duration?.totalTimeMin ? `${props.recipe.duration.totalTimeMin} min` : '', props.recipe?.level]
    .filter(Boolean)
    .join(' · ')
)
</script>

<style scoped lang="scss">
.card-recipe {
  @apply flex w-full;

  &__card {
    @apply flex flex-col w-full overflow-hidden rounded-card bg-white border border-solid border-line;
  }

  &__media {
    @apply relative;
  }

  &__photo {
    @apply block h-[200px] bg-tint-rose;
  }

  &__image {
    @apply w-full h-full object-cover;
  }

  &__favourite {
    @apply absolute top-3 right-3 flex items-center justify-center w-11 h-11 rounded-full border-0 bg-white text-cuisinea-700 cursor-pointer;
  }

  &__body {
    @apply flex flex-col gap-2 px-[18px] pt-4 pb-5;
  }

  &__title {
    @apply font-semibold text-xl leading-tight;

    a {
      @apply text-ink no-underline;

      &:hover {
        @apply text-cuisinea-700;
      }
    }
  }

  &__meta {
    @apply text-sm text-muted capitalize;
  }
}
</style>
