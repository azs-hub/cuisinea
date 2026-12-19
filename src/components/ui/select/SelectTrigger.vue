<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { SelectIcon, SelectTrigger } from 'reka-ui'
import { ChevronDown } from 'lucide-vue-next'
import { cn } from '@/lib/utils'

const props = defineProps<{
  class?: HTMLAttributes['class']
}>()
</script>

<template>
  <SelectTrigger
    data-slot="select-trigger"
    :class="
      cn(
        'flex min-h-control w-full cursor-pointer items-center justify-between gap-2 rounded-card border-2 border-ink bg-cream px-4 text-control font-medium text-ink data-[placeholder]:text-ink-soft/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent aria-invalid:border-accent disabled:cursor-not-allowed disabled:opacity-50 [&_svg]:shrink-0',
        props.class
      )
    "
  >
    <slot />
    <SelectIcon as-child>
      <ChevronDown
        class="size-4"
        aria-hidden="true"
      />
    </SelectIcon>
  </SelectTrigger>
</template>
