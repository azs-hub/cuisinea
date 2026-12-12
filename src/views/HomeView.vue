<template>
  <div
    class="home"
    data-testid="home-view"
  >
    <BannerHome />
    <div class="home__latest page-container">
      <LatestRecipes />
    </div>
    <HomeFeatures />
  </div>
</template>

<script setup lang="ts">
import BannerHome from '@/components/home/BannerHome.vue'
import HomeFeatures from '@/components/home/HomeFeatures.vue'
import LatestRecipes from '@/modules/recipes/components/LatestRecipes.vue'
</script>

<style scoped lang="scss">
.home {
  &__latest {
    @apply pt-6 pb-12 lg:pt-8 lg:pb-[72px];
  }
}
</style>
