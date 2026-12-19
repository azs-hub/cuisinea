<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '@/lib/utils'

// A skeleton is decoration: it is hidden from screen readers. The zone that loads says so with `aria-busy`.
// The pulse stops with prefers-reduced-motion, the grey block stays so the layout is still shown.
const props = defineProps<{
  class?: HTMLAttributes['class']
}>()
</script>

<template>
  <div
    data-slot="skeleton"
    aria-hidden="true"
    :class="cn('animate-pulse rounded-card bg-line motion-reduce:animate-none', props.class)"
  />
</template>
