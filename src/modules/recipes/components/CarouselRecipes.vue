<template>
  <PvCarousel
    :value="recipes"
    :numVisible="3"
    :numScroll="3"
    :responsiveOptions="responsiveOptions"
    class="carousel-recipes"
  >
    <template #item="slotProps">
      <div class="carousel-recipes__item">
        <CardRecipe :recipe="slotProps.data" />
      </div>
    </template>
  </PvCarousel>
</template>

<script setup lang="ts">
import type { Recipe } from '../types'
import { ref } from 'vue'
import CardRecipe from './CardRecipe.vue'

defineProps<{
  recipes: Recipe[]
}>()

const responsiveOptions = ref([
  {
    breakpoint: '1400px',
    numVisible: 2,
    numScroll: 1,
  },
  {
    breakpoint: '1199px',
    numVisible: 3,
    numScroll: 1,
  },
  {
    breakpoint: '767px',
    numVisible: 2,
    numScroll: 1,
  },
  {
    breakpoint: '575px',
    numVisible: 1,
    numScroll: 1,
  },
])
</script>

<style scoped lang="scss">
.carousel-recipes {
  &__item {
    @apply h-full p-2;
  }

  :deep(.p-carousel-indicator-button) {
    @apply rounded-full;
  }
}
</style>
