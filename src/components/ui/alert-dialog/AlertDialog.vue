<script setup lang="ts">
import { AlertDialogRoot } from 'reka-ui'

// Props are declared here (not extended from reka-ui), see docs/adr/0001-declare-ui-props-locally.md
const props = defineProps<{
  defaultOpen?: boolean
}>()

// Controlled with v-model:open, or uncontrolled (the trigger opens it)
const open = defineModel<boolean>('open')
</script>

<template>
  <AlertDialogRoot
    v-model:open="open"
    data-slot="alert-dialog"
    :default-open="props.defaultOpen"
  >
    <slot />
  </AlertDialogRoot>
</template>
