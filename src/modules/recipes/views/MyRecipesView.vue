<template>
  <div
    class="my-recipes page-container"
    data-testid="my-recipes-view"
  >
    <header class="my-recipes__header">
      <div>
        <h1 class="my-recipes__title">My recipes</h1>
        <p class="my-recipes__count">{{ placeholderRecipes.length }} recipes in your collection.</p>
      </div>
      <AppButton
        :to="{ name: 'recipe-new' }"
        class="my-recipes__new"
      >
        <AppIcon
          name="plus"
          :size="18"
        />
        New recipe
      </AppButton>
    </header>

    <!-- Filters and layout toggle are static for the design: not wired yet -->
    <div class="my-recipes__toolbar">
      <div
        class="my-recipes__filters"
        role="group"
        aria-label="Filter my recipes"
      >
        <AppChip
          v-for="filter in filters"
          :key="filter.value"
          tag="button"
          variant="filter"
          :active="filter.value === activeFilter"
          >{{ filter.label }}</AppChip
        >
      </div>
      <div
        class="my-recipes__layout-toggle"
        role="group"
        aria-label="Layout"
      >
        <button
          type="button"
          class="my-recipes__layout-btn my-recipes__layout-btn--active"
          aria-label="List view"
          aria-pressed="true"
        >
          <AppIcon
            name="list"
            :size="18"
          />
        </button>
        <button
          type="button"
          class="my-recipes__layout-btn"
          aria-label="Grid view"
          aria-pressed="false"
        >
          <AppIcon
            name="grid"
            :size="18"
          />
        </button>
      </div>
    </div>

    <ul class="my-recipes__list">
      <li
        v-for="recipe in placeholderRecipes"
        :key="recipe.id"
        class="my-recipes__row"
      >
        <span
          class="my-recipes__thumb"
          :class="`my-recipes__thumb--${recipe.tint}`"
          aria-hidden="true"
        ></span>
        <div class="my-recipes__info">
          <p class="my-recipes__name">{{ recipe.name }}</p>
          <p class="my-recipes__meta">{{ recipe.meta }}</p>
        </div>
        <AppChip class="my-recipes__tag">{{ recipe.tag }}</AppChip>
        <span class="my-recipes__edited">{{ recipe.edited }}</span>
        <div class="my-recipes__actions">
          <RouterLink
            :to="{ name: 'recipe-edit', params: { id: recipe.id } }"
            class="my-recipes__action"
            :aria-label="`Edit ${recipe.name}`"
          >
            <AppIcon
              name="edit"
              :size="18"
            />
          </RouterLink>
          <!-- Delete is not wired yet -->
          <button
            type="button"
            class="my-recipes__action my-recipes__action--danger"
            :aria-label="`Delete ${recipe.name}`"
          >
            <AppIcon
              name="trash"
              :size="18"
            />
          </button>
        </div>
      </li>
    </ul>

    <RouterLink
      :to="{ name: 'recipe-new' }"
      class="my-recipes__fab"
      aria-label="New recipe"
    >
      <AppIcon
        name="plus"
        :size="24"
      />
    </RouterLink>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AppButton from '@/components/shared/AppButton.vue'
import AppChip from '@/components/shared/AppChip.vue'
import AppIcon from '@/components/shared/AppIcon.vue'

const route = useRoute()

const filters = [
  { label: 'All', value: 'all' },
  { label: 'Drafts', value: 'drafts' },
  { label: 'Favourites', value: 'favourites' },
]

// The header's Favourites link opens this page with ?filter=favourites
const activeFilter = computed<string>(() => String(route.query.filter ?? 'all'))

// Placeholder rows for the design: this page is not connected to any data yet
const placeholderRecipes = [
  { id: 'placeholder-1', name: 'Creamy chickpea curry', tag: 'Curry', meta: '35 min · Easy', edited: 'Edited today', tint: 'rose' },
  { id: 'placeholder-2', name: 'Roasted tomato pasta', tag: 'Pasta', meta: '30 min · Easy', edited: 'Edited 2 days ago', tint: 'clay' },
  { id: 'placeholder-3', name: 'Chicken tinga tacos', tag: 'Mexican', meta: '45 min · Easy', edited: 'Edited last week', tint: 'sand' },
  { id: 'placeholder-4', name: 'Lemon herb roast chicken', tag: 'Chicken', meta: '90 min · Intermediary', edited: 'Edited last week', tint: 'butter' },
  { id: 'placeholder-5', name: 'Spinach and ricotta cannelloni', tag: 'Pasta', meta: '60 min · Intermediary', edited: 'Edited 3 weeks ago', tint: 'leaf' },
]
</script>

<style scoped lang="scss">
.my-recipes {
  @apply py-6 sm:py-10;

  &__header {
    @apply flex flex-wrap items-end justify-between gap-4 mb-6;
  }

  &__title {
    @apply font-display font-bold text-[32px] sm:text-5xl leading-tight tracking-[-0.02em];
  }

  &__count {
    @apply mt-1 text-muted;
  }

  &__new {
    @apply hidden sm:inline-flex;
  }

  &__toolbar {
    @apply flex flex-wrap items-center justify-between gap-3 mb-6;
  }

  &__filters {
    @apply flex flex-wrap gap-2;
  }

  &__layout-toggle {
    @apply flex gap-1 p-1 rounded-full bg-white border border-solid border-line;
  }

  &__layout-btn {
    @apply flex items-center justify-center w-10 h-10 rounded-full text-muted bg-transparent border-0 cursor-pointer;

    &--active {
      @apply bg-cuisinea-100 text-cuisinea-700;
    }
  }

  &__list {
    @apply flex flex-col overflow-hidden rounded-panel bg-white border border-solid border-line;
  }

  &__row {
    @apply flex items-center gap-4 p-4 border-b border-solid border-line-light last:border-b-0;
  }

  &__thumb {
    @apply w-14 h-14 sm:w-16 sm:h-16 shrink-0 rounded-field;

    &--rose {
      @apply bg-tint-rose;
    }
    &--clay {
      @apply bg-tint-clay;
    }
    &--sand {
      @apply bg-tint-sand;
    }
    &--butter {
      @apply bg-tint-butter;
    }
    &--leaf {
      @apply bg-tint-leaf;
    }
  }

  &__info {
    @apply flex-1 min-w-0;
  }

  &__name {
    @apply font-semibold truncate;
  }

  &__meta {
    @apply text-sm text-muted;
  }

  &__tag {
    @apply hidden sm:inline-flex;
  }

  &__edited {
    @apply hidden lg:inline text-sm text-muted w-36;
  }

  &__actions {
    @apply flex gap-1;
  }

  &__action {
    @apply flex items-center justify-center w-11 h-11 rounded-full text-muted bg-transparent border-0 cursor-pointer hover:bg-cuisinea-100 hover:text-cuisinea-700;

    &--danger {
      @apply hover:bg-red-50 hover:text-red-700;
    }
  }

  &__fab {
    @apply fixed right-4 bottom-24 z-20 flex items-center justify-center w-14 h-14 rounded-full bg-cuisinea-600 text-white shadow-float sm:hidden;

    &:hover {
      @apply text-white bg-cuisinea-700;
    }
  }
}
</style>
