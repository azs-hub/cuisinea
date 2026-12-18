<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { Primitive } from 'reka-ui'
import { cn } from '@/lib/utils'

// The heading level depends on where the card sits in the page, so the caller can change it with `as`
const props = withDefaults(
  defineProps<{
    as?: string | object
    class?: HTMLAttributes['class']
  }>(),
  { as: 'h3' }
)
</script>

<template>
  <Primitive
    data-slot="card-title"
    :as="props.as"
    :class="cn('font-display text-xl font-bold', props.class)"
  >
    <slot />
  </Primitive>
</template>
