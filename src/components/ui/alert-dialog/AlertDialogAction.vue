<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { AlertDialogAction } from 'reka-ui'
import { cn } from '@/lib/utils'
import { buttonVariants } from '@/components/ui/button'

// The answer that goes ahead (for example the deletion). It closes the dialog, the parent handles the click.
const props = defineProps<{
  class?: HTMLAttributes['class']
}>()
</script>

<template>
  <AlertDialogAction
    data-slot="alert-dialog-action"
    :class="cn(buttonVariants({ variant: 'accent' }), props.class)"
  >
    <slot />
  </AlertDialogAction>
</template>
