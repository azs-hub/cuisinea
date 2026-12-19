<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { TabsTrigger } from 'reka-ui'
import { cn } from '@/lib/utils'

const props = defineProps<{
  value: string
  disabled?: boolean
  class?: HTMLAttributes['class']
}>()
</script>

<template>
  <TabsTrigger
    data-slot="tabs-trigger"
    :value="props.value"
    :disabled="props.disabled"
    :class="
      cn(
        'inline-flex min-h-control-sm flex-1 cursor-pointer items-center justify-center whitespace-nowrap rounded-full px-4 text-sm font-bold text-ink transition-colors motion-reduce:transition-none hover:bg-tag focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-ink data-[state=active]:text-cream',
        props.class
      )
    "
  >
    <slot />
  </TabsTrigger>
</template>
