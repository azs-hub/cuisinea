<script setup lang="ts">
import { DropdownMenuTrigger } from 'reka-ui'

// Renders the child (usually a Button) instead of its own button
</script>

<template>
  <DropdownMenuTrigger
    data-slot="dropdown-menu-trigger"
    as-child
  >
    <slot />
  </DropdownMenuTrigger>
</template>
