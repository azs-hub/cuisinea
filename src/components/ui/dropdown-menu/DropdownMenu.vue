<script setup lang="ts">
import { DropdownMenuRoot } from 'reka-ui'

// Controlled with v-model:open, or uncontrolled (the trigger opens it)
const open = defineModel<boolean>('open')
</script>

<template>
  <DropdownMenuRoot
    v-model:open="open"
    data-slot="dropdown-menu"
  >
    <slot />
  </DropdownMenuRoot>
</template>
