<script setup lang="ts">
import { AlertDialogTrigger } from 'reka-ui'

// Renders the child (usually a Button) instead of its own button
</script>

<template>
  <AlertDialogTrigger
    data-slot="alert-dialog-trigger"
    as-child
  >
    <slot />
  </AlertDialogTrigger>
</template>
