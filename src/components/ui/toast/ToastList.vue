<script setup lang="ts">
import { CircleAlert, CircleCheck, LoaderCircle, X } from 'lucide-vue-next'
import { ToastClose, ToastDescription, ToastRoot, ToastTitle, useToastManager } from 'reka-ui'
import { cn } from '@/lib/utils'

// Must live inside ToastProvider: useToastManager reads the nearest provider.
const { toasts } = useToastManager()
</script>

<template>
  <ToastRoot
    v-for="item in toasts"
    :key="item.id"
    :toast="item"
    data-slot="toast"
    :class="
      cn(
        'grid grid-cols-[auto_1fr_auto] items-start gap-3 rounded-card border-2 border-ink bg-cream p-toast text-ink shadow-hard',
        item.status === 'error' && 'border-accent'
      )
    "
  >
    <CircleCheck
      v-if="item.status === 'success'"
      class="mt-0.5 size-5 text-leaf"
      aria-hidden="true"
    />
    <CircleAlert
      v-else-if="item.status === 'error'"
      class="mt-0.5 size-5 text-accent"
      aria-hidden="true"
    />
    <LoaderCircle
      v-else-if="item.status === 'loading'"
      class="mt-0.5 size-5 animate-spin motion-reduce:animate-none"
      aria-hidden="true"
    />
    <span
      v-else
      aria-hidden="true"
    />
    <div class="grid gap-1">
      <ToastTitle class="font-bold" />
      <ToastDescription class="text-sm text-ink-soft" />
    </div>
    <ToastClose
      aria-label="Close"
      class="inline-flex size-8 items-center justify-center rounded-full hover:bg-tag focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      <X
        class="size-4"
        aria-hidden="true"
      />
    </ToastClose>
  </ToastRoot>
</template>
