<template>
  <svg
    class="app-icon"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    :stroke-width="strokeWidth"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path
      v-for="(d, index) in paths"
      :key="index"
      :d="d"
    />
  </svg>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { ICONS } from './icons'
import type { IconName } from './icons'

/*
  Props
*/
const props = withDefaults(
  defineProps<{
    name: IconName
    size?: number
    strokeWidth?: number
  }>(),
  {
    size: 20,
    strokeWidth: 1.8,
  }
)

/*
  Computed
*/
const paths = computed<readonly string[]>(() => ICONS[props.name])
</script>

<style scoped lang="scss">
.app-icon {
  @apply shrink-0;
}
</style>
