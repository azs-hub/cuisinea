<template>
  <!-- Static filters for the design: not wired to the recipes yet -->
  <form
    class="recipe-filters"
    @submit.prevent
  >
    <fieldset
      v-for="group in groups"
      :key="group.legend"
      class="recipe-filters__group"
    >
      <legend class="recipe-filters__legend">{{ group.legend }}</legend>
      <label
        v-for="option in group.options"
        :key="option"
        class="recipe-filters__option"
      >
        <input
          type="checkbox"
          class="recipe-filters__checkbox"
        />
        {{ option }}
      </label>
    </fieldset>
    <button
      type="reset"
      class="recipe-filters__reset"
    >
      Clear filters
    </button>
  </form>
</template>

<script setup lang="ts">
const groups = [
  { legend: 'Total time', options: ['Under 20 min', '20 to 45 min', 'Over 45 min'] },
  { legend: 'Level', options: ['Easy', 'Intermediary', 'Difficult'] },
  { legend: 'Diet', options: ['Vegetarian', 'Vegan', 'Gluten free'] },
]
</script>

<style scoped lang="scss">
.recipe-filters {
  @apply flex flex-col gap-6 p-6 rounded-panel bg-white border border-solid border-line;

  &__group {
    @apply flex flex-col gap-3 border-0 p-0 m-0;
  }

  &__legend {
    @apply mb-3 text-xs font-semibold uppercase tracking-wider text-muted;
  }

  &__option {
    @apply flex items-center gap-3 min-h-[44px] sm:min-h-0 text-[15px] cursor-pointer;
  }

  &__checkbox {
    @apply w-5 h-5 rounded accent-cuisinea-600;
  }

  &__reset {
    @apply self-start font-semibold text-cuisinea-700 hover:text-cuisinea-800 bg-transparent border-0 p-0 cursor-pointer;
  }
}
</style>
