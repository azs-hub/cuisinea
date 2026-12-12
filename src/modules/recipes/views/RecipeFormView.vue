<template>
  <div
    class="recipe-form page-container"
    data-testid="recipe-form-view"
  >
    <nav
      class="recipe-form__breadcrumb"
      aria-label="Breadcrumb"
    >
      <RouterLink :to="{ name: 'my-recipes' }">My recipes</RouterLink>
      <span aria-hidden="true">/</span>
      <span>{{ pageTitle }}</span>
    </nav>

    <h1 class="recipe-form__title">{{ pageTitle }}</h1>

    <!-- Design only: the fields are not connected to any data and nothing is saved yet -->
    <form
      class="recipe-form__layout"
      @submit.prevent
    >
      <div class="recipe-form__main">
        <section class="recipe-form__card">
          <div class="recipe-form__field">
            <label
              class="recipe-form__label"
              for="recipe-name"
              >Recipe name</label
            >
            <input
              id="recipe-name"
              class="recipe-form__input"
              type="text"
              placeholder="Creamy chickpea curry"
            />
          </div>
          <div class="recipe-form__field">
            <label
              class="recipe-form__label"
              for="recipe-description"
              >Short description</label
            >
            <textarea
              id="recipe-description"
              class="recipe-form__input recipe-form__input--textarea"
              rows="3"
              placeholder="A weeknight curry with coconut milk and spinach."
            ></textarea>
          </div>
          <div class="recipe-form__field">
            <span class="recipe-form__label">Photo</span>
            <div class="recipe-form__photo">
              <span
                class="recipe-form__photo-preview"
                aria-hidden="true"
              ></span>
              <div class="recipe-form__photo-info">
                <p class="recipe-form__hint">JPG or PNG, up to 5 MB</p>
                <AppButton
                  type="button"
                  variant="outline"
                  >Choose a photo</AppButton
                >
              </div>
            </div>
          </div>
        </section>

        <section class="recipe-form__card">
          <h2 class="recipe-form__section-title">Ingredients</h2>
          <ul class="recipe-form__rows">
            <li
              v-for="n in 3"
              :key="`ingredient-${n}`"
              class="recipe-form__ingredient"
            >
              <input
                class="recipe-form__input"
                type="text"
                placeholder="Ingredient"
                :aria-label="`Ingredient ${n}`"
              />
              <input
                class="recipe-form__input recipe-form__input--qty"
                type="number"
                placeholder="Qty"
                :aria-label="`Quantity ${n}`"
              />
              <select
                class="recipe-form__input recipe-form__input--unit"
                :aria-label="`Unit ${n}`"
              >
                <option>g</option>
                <option>l</option>
                <option>unit</option>
              </select>
              <button
                type="button"
                class="recipe-form__remove"
                :aria-label="`Remove ingredient ${n}`"
              >
                <AppIcon
                  name="close"
                  :size="18"
                />
              </button>
            </li>
          </ul>
          <AppButton
            type="button"
            variant="dashed"
            block
            >+ Add ingredient</AppButton
          >
        </section>

        <section class="recipe-form__card">
          <h2 class="recipe-form__section-title">Method</h2>
          <ol class="recipe-form__rows">
            <li
              v-for="n in 3"
              :key="`step-${n}`"
              class="recipe-form__step"
            >
              <span class="recipe-form__step-number">{{ n }}</span>
              <textarea
                class="recipe-form__input recipe-form__input--textarea"
                rows="2"
                placeholder="Describe this step"
                :aria-label="`Step ${n}`"
              ></textarea>
              <button
                type="button"
                class="recipe-form__remove"
                :aria-label="`Remove step ${n}`"
              >
                <AppIcon
                  name="close"
                  :size="18"
                />
              </button>
            </li>
          </ol>
          <AppButton
            type="button"
            variant="dashed"
            block
            >+ Add step</AppButton
          >
        </section>
      </div>

      <aside class="recipe-form__aside">
        <section class="recipe-form__card">
          <h2 class="recipe-form__section-title">Details</h2>
          <div class="recipe-form__grid">
            <div class="recipe-form__field">
              <label
                class="recipe-form__label"
                for="recipe-servings"
                >Servings</label
              >
              <input
                id="recipe-servings"
                class="recipe-form__input"
                type="number"
                placeholder="4"
              />
            </div>
            <div class="recipe-form__field">
              <label
                class="recipe-form__label"
                for="recipe-cost"
                >Cost</label
              >
              <select
                id="recipe-cost"
                class="recipe-form__input"
              >
                <option>€</option>
                <option>€€</option>
                <option>€€€</option>
              </select>
            </div>
          </div>

          <fieldset class="recipe-form__fieldset">
            <legend class="recipe-form__label">Level</legend>
            <div class="recipe-form__chips">
              <AppChip
                v-for="level in levels"
                :key="level"
                tag="button"
                variant="filter"
                >{{ level }}</AppChip
              >
            </div>
          </fieldset>

          <fieldset class="recipe-form__fieldset">
            <legend class="recipe-form__label">Time (minutes)</legend>
            <div class="recipe-form__grid recipe-form__grid--three">
              <label
                v-for="time in times"
                :key="time"
                class="recipe-form__time"
              >
                <span>{{ time }}</span>
                <input
                  class="recipe-form__input"
                  type="number"
                  placeholder="0"
                />
              </label>
            </div>
          </fieldset>

          <fieldset class="recipe-form__fieldset">
            <legend class="recipe-form__label">Categories</legend>
            <div class="recipe-form__chips">
              <AppChip
                v-for="category in categories"
                :key="category"
                tag="button"
                variant="filter"
                >{{ category }}</AppChip
              >
            </div>
          </fieldset>

          <div class="recipe-form__field">
            <label
              class="recipe-form__label"
              for="recipe-note"
              >Note</label
            >
            <textarea
              id="recipe-note"
              class="recipe-form__input recipe-form__input--textarea"
              rows="3"
              placeholder="Even better the next day."
            ></textarea>
          </div>
        </section>
      </aside>

      <div class="recipe-form__footer">
        <AppButton
          :to="{ name: 'my-recipes' }"
          variant="ghost"
          >Cancel</AppButton
        >
        <AppButton
          type="button"
          variant="outline"
          >Save as draft</AppButton
        >
        <AppButton type="button">Save recipe</AppButton>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AppButton from '@/components/shared/AppButton.vue'
import AppChip from '@/components/shared/AppChip.vue'
import AppIcon from '@/components/shared/AppIcon.vue'

const route = useRoute()

const pageTitle = computed<string>(() => (route.name === 'recipe-edit' ? 'Edit recipe' : 'New recipe'))

const levels = ['Easy', 'Intermediary', 'Difficult']
const times = ['Prep', 'Soak', 'Cook']
// Placeholder categories for the design
const categories = ['Curry', 'Vegetarian', 'Pasta', 'Indian', 'Mexican', 'Chicken']
</script>

<style scoped lang="scss">
.recipe-form {
  @apply py-6 sm:py-10;

  &__breadcrumb {
    @apply flex items-center gap-2 mb-4 text-sm text-muted;

    a {
      @apply text-muted;
    }
  }

  &__title {
    @apply mb-6 sm:mb-8 font-display font-bold text-[32px] sm:text-5xl leading-tight tracking-[-0.02em];
  }

  &__layout {
    @apply grid gap-6 lg:grid-cols-[1fr_380px] lg:gap-8 items-start;
  }

  &__main,
  &__aside {
    @apply flex flex-col gap-6;
  }

  &__card {
    @apply flex flex-col gap-5 p-5 sm:p-6 rounded-panel bg-white border border-solid border-line;
  }

  &__section-title {
    @apply font-display font-bold text-xl;
  }

  &__field {
    @apply flex flex-col gap-2;
  }

  &__fieldset {
    @apply flex flex-col gap-3 border-0 p-0 m-0;
  }

  &__label {
    @apply text-sm font-semibold text-ink;
  }

  &__input {
    @apply w-full min-h-[48px] px-4 rounded-field border border-solid border-line-field bg-white text-ink text-base;

    &:focus {
      @apply outline-none border-cuisinea-600 ring-2 ring-cuisinea-100;
    }

    &--textarea {
      @apply py-3 resize-y;
    }

    &--qty {
      @apply w-24 shrink-0;
    }

    &--unit {
      @apply w-24 shrink-0;
    }
  }

  &__hint {
    @apply text-sm text-muted;
  }

  &__photo {
    @apply flex items-center gap-4;
  }

  &__photo-preview {
    @apply w-24 h-24 shrink-0 rounded-card bg-tint-oat border-2 border-dashed border-line-strong;
  }

  &__photo-info {
    @apply flex flex-col items-start gap-2;
  }

  &__rows {
    @apply flex flex-col gap-3;
  }

  &__ingredient {
    @apply flex flex-wrap sm:flex-nowrap items-center gap-2;

    > input:first-child {
      @apply flex-1 min-w-[160px];
    }
  }

  &__step {
    @apply flex items-start gap-3;
  }

  &__step-number {
    @apply flex items-center justify-center w-10 h-10 mt-1 shrink-0 rounded-full bg-cuisinea-100 text-cuisinea-700 font-display font-bold;
  }

  &__remove {
    @apply flex items-center justify-center w-11 h-11 shrink-0 rounded-full text-muted bg-transparent border-0 cursor-pointer hover:bg-cuisinea-100 hover:text-cuisinea-700;
  }

  &__grid {
    @apply grid grid-cols-2 gap-3;

    &--three {
      @apply grid-cols-3;
    }
  }

  &__time {
    @apply flex flex-col gap-1 text-sm text-muted;
  }

  &__chips {
    @apply flex flex-wrap gap-2;
  }

  &__footer {
    @apply flex flex-wrap justify-end gap-3 pt-6 border-t border-solid border-line lg:col-span-2;
  }
}
</style>
