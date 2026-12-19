<script setup lang="ts">
import { SelectRoot } from 'reka-ui'

// Props are declared here (not extended from reka-ui), see docs/adr/0001-declare-ui-props-locally.md
const props = defineProps<{
  defaultValue?: string
  disabled?: boolean
  name?: string
}>()

// Controlled with v-model, or uncontrolled with defaultValue
const modelValue = defineModel<string>()
</script>

<template>
  <SelectRoot
    v-model="modelValue"
    data-slot="select"
    :default-value="props.defaultValue"
    :disabled="props.disabled"
    :name="props.name"
  >
    <slot />
  </SelectRoot>
</template>
