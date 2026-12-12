<template>
  <RouterLink
    v-if="to"
    :to="to"
    class="app-button"
    :class="modifierClasses"
  >
    <slot />
  </RouterLink>
  <button
    v-else
    :type="type"
    class="app-button"
    :class="modifierClasses"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { RouteLocationRaw } from 'vue-router'

/*
  Props
*/
const props = withDefaults(
  defineProps<{
    to?: RouteLocationRaw
    type?: 'button' | 'submit' | 'reset'
    variant?: 'primary' | 'outline' | 'ghost' | 'dashed'
    size?: 'md' | 'lg'
    block?: boolean
  }>(),
  {
    to: undefined,
    type: 'button',
    variant: 'primary',
    size: 'md',
    block: false,
  }
)

/*
  Computed
*/
const modifierClasses = computed<string[]>(() => [
  `app-button--${props.variant}`,
  `app-button--${props.size}`,
  props.block ? 'app-button--block' : '',
])
</script>

<style scoped lang="scss">
.app-button {
  @apply inline-flex items-center justify-center gap-2 rounded-full font-semibold no-underline cursor-pointer border-0 transition-colors;

  &--md {
    @apply min-h-[44px] px-5 text-[15px];
  }
  &--lg {
    @apply min-h-[52px] px-7 text-base;
  }
  &--block {
    @apply flex w-full;
  }

  &--primary {
    @apply bg-cuisinea-600 text-white;

    &:hover {
      @apply bg-cuisinea-700 text-white;
    }
  }
  &--outline {
    @apply bg-transparent text-ink border-[1.5px] border-solid border-ink;

    &:hover {
      @apply bg-ink text-white;
    }
  }
  &--ghost {
    @apply bg-transparent text-ink px-3;

    &:hover {
      @apply text-cuisinea-700;
    }
  }
  &--dashed {
    @apply bg-transparent text-cuisinea-700 border-[1.5px] border-dashed border-cuisinea-700;

    &:hover {
      @apply bg-cuisinea-100;
    }
  }
}
</style>
