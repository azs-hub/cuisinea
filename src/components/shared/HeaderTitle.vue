<template>
  <div
    class="header-title"
    data-testid="header-title"
  >
    <header>
      <h1 class="header-title__title">{{ title }}</h1>
      <p
        v-if="description"
        class="header-title__description"
        >{{ description }}</p
      >
    </header>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title: string
  description?: string
}>()
</script>

<style scoped lang="scss">
.header-title {
  @apply mb-8;

  &__title {
    @apply font-display font-bold text-[32px] sm:text-4xl leading-tight tracking-[-0.02em] text-ink mb-2;
  }
  &__description {
    @apply text-base text-muted;
  }
}
</style>
