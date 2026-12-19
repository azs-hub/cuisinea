<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { AlertDialogContent, AlertDialogOverlay, AlertDialogPortal } from 'reka-ui'
import { cn } from '@/lib/utils'

// No open/close animation on purpose: nothing to switch off for prefers-reduced-motion.
// reka-ui gives the alertdialog role, keeps the focus inside, puts it on the cancel button at opening,
// and does not close on a click outside.
const props = defineProps<{
  class?: HTMLAttributes['class']
}>()
</script>

<template>
  <AlertDialogPortal>
    <AlertDialogOverlay
      data-slot="alert-dialog-overlay"
      class="fixed inset-0 z-50 bg-ink/50"
    />
    <AlertDialogContent
      data-slot="alert-dialog-content"
      :class="
        cn(
          'fixed inset-x-4 top-1/2 z-50 mx-auto grid max-w-md -translate-y-1/2 gap-4 rounded-panel border-2 border-ink bg-cream p-surface text-ink shadow-hard',
          props.class
        )
      "
    >
      <slot />
    </AlertDialogContent>
  </AlertDialogPortal>
</template>
