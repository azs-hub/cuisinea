<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '@/lib/utils'

const props = defineProps<{
  class?: HTMLAttributes['class']
}>()
</script>

<template>
  <div
    data-slot="card"
    :class="
      cn(
        'flex flex-col gap-4 rounded-panel border-2 border-ink bg-cream p-surface text-ink shadow-hard',
        props.class
      )
    "
  >
    <slot />
  </div>
</template>
