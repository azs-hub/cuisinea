<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { TabsContent } from 'reka-ui'
import { cn } from '@/lib/utils'

const props = defineProps<{
  value: string
  class?: HTMLAttributes['class']
}>()
</script>

<template>
  <TabsContent
    data-slot="tabs-content"
    :value="props.value"
    :class="
      cn(
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
        props.class
      )
    "
  >
    <slot />
  </TabsContent>
</template>
