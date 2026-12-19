<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '@/lib/utils'

// The heading level depends on where the card sits in the page, so the caller picks it with `as`.
// The type only allows heading tags: a title rendered as a div would carry no meaning for screen readers.
const props = withDefaults(
  defineProps<{
    as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
    class?: HTMLAttributes['class']
  }>(),
  { as: 'h3' }
)
</script>

<template>
  <component
    :is="props.as"
    data-slot="card-title"
    :class="cn('font-display text-xl font-bold', props.class)"
  >
    <slot />
  </component>
</template>
