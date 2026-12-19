<script setup lang="ts">
import { ToastProvider, ToastViewport } from 'reka-ui'
import { toast } from './toast'
import ToastList from './ToastList.vue'

// Mounted once in App.vue. The viewport is a landmark; F8 moves the focus to it.
const props = defineProps<{
  duration?: number
}>()
</script>

<template>
  <ToastProvider
    :toast-manager="toast"
    :duration="props.duration ?? 5000"
    swipe-direction="right"
  >
    <ToastList />
    <ToastViewport
      data-slot="toast-viewport"
      class="fixed right-4 bottom-4 z-60 flex w-[calc(100%-2rem)] max-w-sm flex-col gap-3 outline-none"
    />
  </ToastProvider>
</template>
