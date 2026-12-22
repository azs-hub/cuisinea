<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { DropdownMenuContent, DropdownMenuPortal } from 'reka-ui'
import { cn } from '@/lib/utils'

// Props are declared here (not extended from reka-ui), see docs/adr/0001-declare-ui-props-locally.md
const props = defineProps<{
  align?: 'start' | 'center' | 'end'
  class?: HTMLAttributes['class']
}>()
</script>

<template>
  <!-- No open/close animation on purpose: nothing to switch off for prefers-reduced-motion -->
  <DropdownMenuPortal>
    <DropdownMenuContent
      data-slot="dropdown-menu-content"
      :align="props.align ?? 'end'"
      :side-offset="4"
      :class="
        cn(
          'z-50 min-w-40 rounded-card border-2 border-ink bg-cream p-1 text-ink shadow-hard',
          props.class
        )
      "
    >
      <slot />
    </DropdownMenuContent>
  </DropdownMenuPortal>
</template>
