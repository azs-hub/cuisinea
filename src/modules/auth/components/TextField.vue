<script setup lang="ts">
import { computed } from 'vue'
import { Input } from '@/components/ui/input'

defineOptions({ inheritAttrs: false })

const props = defineProps<{
  id: string
  label: string
  hint?: string
  error?: string
  // Id of a message about the whole form which also concerns this field
  formErrorId?: string
}>()

const model = defineModel<string>()

const describedBy = computed(
  () =>
    [props.hint && `${props.id}-hint`, props.error && `${props.id}-error`, props.formErrorId]
      .filter(Boolean)
      .join(' ') || undefined
)
</script>

<template>
  <div>
    <label
      :for="id"
      class="mb-2 block text-sm font-bold"
      >{{ label }}</label
    >
    <Input
      v-bind="$attrs"
      :id="id"
      :model-value="model"
      :aria-invalid="error || formErrorId ? 'true' : undefined"
      :aria-describedby="describedBy"
      @update:model-value="model = String($event)"
    />
    <p
      v-if="hint"
      :id="`${id}-hint`"
      class="mt-1.5 text-sm text-ink-soft"
    >
      {{ hint }}
    </p>
    <p
      v-if="error"
      :id="`${id}-error`"
      role="alert"
      class="mt-2 text-sm font-bold text-accent"
    >
      {{ error }}
    </p>
  </div>
</template>
