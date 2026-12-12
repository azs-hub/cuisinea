<template>
  <div
    class="recipe page-container"
    data-testid="recipe-view"
  >
    <div
      v-if="isRecipeLoaded"
      data-testid="recipe-view-card"
    >
      <nav
        class="recipe__breadcrumb"
        aria-label="Breadcrumb"
      >
        <RouterLink :to="{ name: 'home' }">Home</RouterLink>
        <span aria-hidden="true">/</span>
        <RouterLink :to="{ name: 'recipes' }">Recipes</RouterLink>
        <span aria-hidden="true">/</span>
        <span class="recipe__breadcrumb-current">{{ recipe?.name }}</span>
      </nav>

      <section class="recipe__hero">
        <div class="recipe__photo">
          <img
            v-if="recipe?.image"
            :src="recipe.image"
            :alt="recipe?.name"
          />
          <span v-else>Dish photo</span>
        </div>

        <div class="recipe__summary">
          <TagsRecipe
            v-if="recipe?.tags"
            :tags="recipe.tags"
          />
          <h1 class="recipe__title">{{ recipe?.name }}</h1>
          <p class="recipe__short-description">{{ recipe?.shortDescription }}</p>

          <dl class="recipe__facts">
            <div class="recipe__fact">
              <dt>Total</dt>
              <dd>{{ recipe?.duration?.totalTimeMin }} min</dd>
            </div>
            <div class="recipe__fact">
              <dt>Prep</dt>
              <dd>{{ recipe?.duration?.prepTimeMin }} min</dd>
            </div>
            <div class="recipe__fact">
              <dt>Cook</dt>
              <dd>{{ recipe?.duration?.cookTimeMin }} min</dd>
            </div>
            <div class="recipe__fact">
              <dt>Serves</dt>
              <dd>{{ recipe?.serving }}</dd>
            </div>
            <div class="recipe__fact">
              <dt>Level</dt>
              <dd class="capitalize">{{ recipe?.level }}</dd>
            </div>
            <div class="recipe__fact">
              <dt>Cost</dt>
              <dd>{{ recipe?.cost }} €</dd>
            </div>
          </dl>

          <div class="recipe__actions">
            <!-- Favourites are not wired yet: static button for the design -->
            <AppButton type="button">
              <AppIcon
                name="heart"
                :size="18"
              />
              Save to favourites
            </AppButton>
            <AppButton
              v-if="recipe?.id"
              :to="{ name: 'recipe-edit', params: { id: recipe.id } }"
              variant="outline"
            >
              <AppIcon
                name="edit"
                :size="18"
              />
              Edit recipe
            </AppButton>
          </div>
        </div>
      </section>

      <section class="recipe__body">
        <aside class="recipe__ingredients">
          <h2 class="recipe__section-title">Ingredients</h2>
          <ul class="recipe__ingredient-list">
            <li
              v-for="(ingredient, index) in recipe?.ingredients"
              :key="ingredient.id"
              class="recipe__ingredient"
            >
              <span
                class="recipe__ingredient-dot"
                :class="`recipe__ingredient-dot--${index % 4}`"
                aria-hidden="true"
              ></span>
              <span class="recipe__ingredient-name">{{ ingredient.name }}</span>
              <span class="recipe__ingredient-qty"
                >{{ ingredient.quantity }}
                <span v-if="isMeasurementUnit(ingredient.unit)">{ { ingredient.unit } }</span></span
              >
            </li>
          </ul>
        </aside>

        <div class="recipe__method">
          <h2 class="recipe__section-title">Method</h2>
          <ol class="recipe__steps">
            <li
              v-for="(step, index) in recipe?.steps"
              :key="step.id"
              class="recipe__step"
            >
              <span class="recipe__step-number">{{ index + 1 }}</span>
              <div>
                <h3 class="recipe__step-title">{{ `Step ${index + 1}` }}</h3>
                <p>{{ step.description }}</p>
              </div>
            </li>
          </ol>

          <aside
            v-if="recipe?.note"
            class="recipe__note"
          >
            <h3 class="recipe__note-title">Note from the author</h3>
            <p>{{ recipe?.note }}</p>
          </aside>
        </div>
      </section>

      <section class="recipe__more">
        <LatestRecipes :layout="Layout.carousel" />
      </section>
    </div>
    <div
      v-else
      data-testid="recipe-view-skeleton"
    >
      <SkeletonRecipeView />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, Ref, onMounted, computed, defineExpose } from 'vue'
import type { Recipe } from '../types'
import { Layout, IngredientUnit } from '../types'
import { getRecipe } from '../api'
import { getParamValue } from '@/utilities/helpers/stringUtils'
import { useRoute } from 'vue-router'
import TagsRecipe from '../components/TagRecipe.vue'
import SkeletonRecipeView from '../components/SkeletonRecipeView.vue'
import LatestRecipes from '../components/LatestRecipes.vue'
import AppButton from '@/components/shared/AppButton.vue'
import AppIcon from '@/components/shared/AppIcon.vue'
const route = useRoute()

const loading: Ref<Boolean> = ref(true)
const recipe: Ref<Recipe | null> = ref(null)

/*
  Computed
*/
const isRecipeLoaded = computed<Boolean>(() => loading.value === false)

/*
  Methods
*/
const fetchRecipe = async (idParam: string | string[]) => {
  // while getching data the Skeleton design will be displayed
  loading.value = true
  const id = getParamValue(idParam)

  // setTimeout(async () => {
  try {
    recipe.value = await getRecipe(id)
  } catch (err) {
    console.error('Error fetching data:', err.message)
  } finally {
    loading.value = false
  }
  // }, 800)
}
const isMeasurementUnit = (unit: IngredientUnit): Boolean => {
  return unit != IngredientUnit.unit
}

/*
  Hooks
*/
// Load the recipe before the component load
onMounted(() => {
  fetchRecipe(route.params.id)
})

defineExpose({
  fetchRecipe,
})
</script>

<style lang="scss" scoped>
.recipe {
  @apply py-6 sm:py-10;

  &__breadcrumb {
    @apply flex flex-wrap items-center gap-2 mb-6 text-sm text-muted;

    a {
      @apply text-muted;
    }
  }

  &__breadcrumb-current {
    @apply text-ink font-medium truncate;
  }

  &__hero {
    @apply grid gap-6 sm:gap-8 lg:grid-cols-2 lg:gap-12 items-start;
  }

  &__photo {
    @apply flex items-center justify-center aspect-[4/3] overflow-hidden rounded-panel lg:rounded-hero bg-tint-rose text-cuisinea-800 font-medium;

    img {
      @apply w-full h-full object-cover;
    }
  }

  &__summary {
    @apply flex flex-col gap-4;
  }

  &__title {
    @apply font-display font-bold text-[32px] leading-tight sm:text-5xl tracking-[-0.02em];
  }

  &__short-description {
    @apply text-lg text-muted leading-relaxed;
  }

  &__facts {
    @apply grid grid-cols-3 gap-px overflow-hidden rounded-card border border-solid border-line bg-line;
  }

  &__fact {
    @apply flex flex-col gap-1 p-3 sm:p-4 bg-white;

    dt {
      @apply text-xs font-semibold uppercase tracking-wider text-muted;
    }

    dd {
      @apply font-display font-semibold text-lg text-ink;
    }
  }

  &__actions {
    @apply flex flex-wrap gap-3 pt-2;
  }

  &__body {
    @apply grid gap-6 mt-10 sm:mt-14 lg:grid-cols-[360px_1fr] lg:gap-12 items-start;
  }

  &__section-title {
    @apply font-display font-bold text-2xl mb-4;
  }

  &__ingredients {
    @apply p-6 rounded-panel bg-white border border-solid border-line lg:sticky lg:top-24;
  }

  &__ingredient-list {
    @apply flex flex-col;
  }

  &__ingredient {
    @apply flex items-center gap-3 py-3 border-b border-solid border-line-light last:border-b-0;
  }

  &__ingredient-dot {
    @apply w-3 h-3 rounded-full shrink-0;

    &--0 {
      @apply bg-tint-rose;
    }
    &--1 {
      @apply bg-tint-leaf;
    }
    &--2 {
      @apply bg-tint-sand;
    }
    &--3 {
      @apply bg-tint-lilac;
    }
  }

  &__ingredient-name {
    @apply flex-1;
  }

  &__ingredient-qty {
    @apply text-muted font-medium whitespace-nowrap;
  }

  &__steps {
    @apply flex flex-col gap-6;
  }

  &__step {
    @apply flex gap-4;
  }

  &__step-number {
    @apply flex items-center justify-center w-10 h-10 shrink-0 rounded-full bg-cuisinea-100 text-cuisinea-700 font-display font-bold;
  }

  &__step-title {
    @apply font-semibold mb-1;
  }

  &__note {
    @apply mt-8 p-6 rounded-card bg-sage-50 text-sage-800;
  }

  &__note-title {
    @apply font-display font-semibold text-lg mb-2;
  }

  &__more {
    @apply mt-14 pt-10 border-t border-solid border-line;
  }
}
</style>
