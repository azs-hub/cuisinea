<template>
  <component
    :is="tag"
    class="app-chip"
    :class="[`app-chip--${variant}`, { 'app-chip--active': active }]"
    :type="tag === 'button' ? 'button' : undefined"
    :aria-pressed="tag === 'button' ? active : undefined"
  >
    <slot />
  </component>
</template>

<script setup lang="ts">
/*
  Props
  - tag: small coloured label on cards and recipe pages
  - filter: pill used for categories, filters and segmented choices
*/
withDefaults(
  defineProps<{
    tag?: string
    variant?: 'tag' | 'tag-green' | 'filter'
    active?: boolean
  }>(),
  {
    tag: 'span',
    variant: 'tag',
    active: false,
  }
)
</script>

<style scoped lang="scss">
.app-chip {
  @apply inline-flex items-center gap-2 rounded-full font-semibold no-underline whitespace-nowrap;

  &--tag {
    @apply self-start bg-cuisinea-100 text-cuisinea-700 text-[13px] px-3 py-1;
  }
  &--tag-green {
    @apply self-start bg-sage-50 text-sage-700 text-[13px] px-3 py-1;
  }
  &--filter {
    @apply min-h-[44px] px-5 text-[15px] font-medium bg-white text-ink border border-solid border-line-strong cursor-pointer;

    &:hover {
      @apply border-ink text-ink;
    }
  }
  &--active {
    @apply bg-ink text-white border-ink;

    &:hover {
      @apply text-white;
    }
  }
}
</style>
