<template>
  <div
    class="recipe-skeleton"
    data-testid="recipe-view-skeleton"
  >
    <PvSkeleton
      width="14rem"
      height="1rem"
      class="recipe-skeleton__breadcrumb"
    />
    <div class="recipe-skeleton__hero">
      <PvSkeleton
        width="100%"
        height="100%"
        class="recipe-skeleton__photo"
      />
      <div class="recipe-skeleton__summary">
        <PvSkeleton
          width="8rem"
          height="2rem"
          borderRadius="999px"
        />
        <PvSkeleton
          width="80%"
          height="3rem"
        />
        <PvSkeleton
          width="100%"
          height="4rem"
        />
        <PvSkeleton
          width="100%"
          height="9rem"
          borderRadius="20px"
        />
        <div class="recipe-skeleton__actions">
          <PvSkeleton
            width="12rem"
            height="44px"
            borderRadius="999px"
          />
          <PvSkeleton
            width="9rem"
            height="44px"
            borderRadius="999px"
          />
        </div>
      </div>
    </div>
    <div class="recipe-skeleton__body">
      <PvSkeleton
        width="100%"
        height="20rem"
        borderRadius="24px"
      />
      <div class="recipe-skeleton__steps">
        <PvSkeleton
          v-for="n in 3"
          :key="n"
          width="100%"
          height="5rem"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped lang="scss">
.recipe-skeleton {
  &__breadcrumb {
    @apply mb-6;
  }

  &__hero {
    @apply grid gap-6 sm:gap-8 lg:grid-cols-2 lg:gap-12;
  }

  &__photo {
    @apply aspect-[4/3] rounded-panel;
  }

  &__summary {
    @apply flex flex-col gap-4;
  }

  &__actions {
    @apply flex gap-3;
  }

  &__body {
    @apply grid gap-6 mt-10 lg:grid-cols-[360px_1fr] lg:gap-12;
  }

  &__steps {
    @apply flex flex-col gap-6;
  }
}
</style>
