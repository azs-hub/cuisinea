<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { TabsRoot } from 'reka-ui'
import { cn } from '@/lib/utils'

// Props are declared here (not extended from reka-ui), see docs/adr/0001-declare-ui-props-locally.md
const props = defineProps<{
  defaultValue?: string
  class?: HTMLAttributes['class']
}>()

// Controlled with v-model, or uncontrolled with defaultValue
const modelValue = defineModel<string>()
</script>

<template>
  <TabsRoot
    v-model="modelValue"
    data-slot="tabs"
    :default-value="props.defaultValue"
    :class="cn('flex flex-col gap-4', props.class)"
  >
    <slot />
  </TabsRoot>
</template>
