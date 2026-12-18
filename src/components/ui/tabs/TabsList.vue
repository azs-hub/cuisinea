<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { TabsList } from 'reka-ui'
import { cn } from '@/lib/utils'

const props = defineProps<{
  class?: HTMLAttributes['class']
}>()
</script>

<template>
  <TabsList
    data-slot="tabs-list"
    :class="
      cn(
        'inline-flex items-center gap-1 rounded-full border-2 border-ink bg-cream p-1',
        props.class
      )
    "
  >
    <slot />
  </TabsList>
</template>
