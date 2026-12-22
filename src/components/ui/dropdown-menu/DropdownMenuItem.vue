<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { DropdownMenuItem } from 'reka-ui'
import { cn } from '@/lib/utils'

// Props are declared here (not extended from reka-ui), see docs/adr/0001-declare-ui-props-locally.md
const props = defineProps<{
  disabled?: boolean
  class?: HTMLAttributes['class']
}>()

// Fired by click, Enter and Space. The menu closes afterwards.
const emit = defineEmits<{ select: [event: Event] }>()
</script>

<template>
  <DropdownMenuItem
    data-slot="dropdown-menu-item"
    :disabled="props.disabled"
    :class="
      cn(
        'flex min-h-control-sm w-full cursor-pointer items-center gap-2 rounded-card px-3 py-1 text-sm font-medium outline-none select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[highlighted]:bg-tag data-[highlighted]:text-tag-ink',
        props.class
      )
    "
    @select="(event: Event) => emit('select', event)"
  >
    <slot />
  </DropdownMenuItem>
</template>
