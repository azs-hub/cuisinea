<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { SelectContent, SelectPortal, SelectViewport } from 'reka-ui'
import { cn } from '@/lib/utils'

const props = defineProps<{
  class?: HTMLAttributes['class']
}>()
</script>

<template>
  <!-- No open/close animation on purpose: nothing to switch off for prefers-reduced-motion -->
  <SelectPortal>
    <SelectContent
      data-slot="select-content"
      position="popper"
      :side-offset="4"
      :class="
        cn(
          'relative z-50 max-h-72 min-w-32 overflow-hidden rounded-card border-2 border-ink bg-cream text-ink shadow-hard',
          props.class
        )
      "
    >
      <SelectViewport class="w-full min-w-(--reka-select-trigger-width) p-1">
        <slot />
      </SelectViewport>
    </SelectContent>
  </SelectPortal>
</template>
