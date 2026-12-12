<template>
  <section
    class="home-features"
    aria-label="Features"
  >
    <div class="home-features__inner page-container">
      <div
        v-for="feature in features"
        :key="feature.number"
        class="home-features__item"
      >
        <span class="home-features__number">{{ feature.number }}</span>
        <h3 class="home-features__title">{{ feature.title }}</h3>
        <p class="home-features__text">{{ feature.text }}</p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
/*
  Static copy from the v2 mockups
*/
const features = [
  {
    number: '01',
    title: 'Your own collection',
    text: 'Create, edit and organise your recipes with ingredients, steps, timings and a personal note.',
  },
  {
    number: '02',
    title: 'Find it fast',
    text: 'Search by name and filter by category, cooking time or difficulty. No more scrolling.',
  },
  {
    number: '03',
    title: 'Keep your favourites close',
    text: 'Mark the recipes you come back to and find them in one tap from any device.',
  },
]
</script>

<style scoped lang="scss">
.home-features {
  @apply bg-white border-0 border-y border-solid border-line;

  &__inner {
    @apply grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 py-12 lg:py-[72px];
  }

  &__number {
    @apply font-display font-bold text-[15px] text-cuisinea-700;
  }

  &__title {
    @apply mt-2 mb-2.5 font-bold text-[22px] sm:text-[26px] leading-tight;
  }

  &__text {
    @apply text-muted;
  }
}
</style>
