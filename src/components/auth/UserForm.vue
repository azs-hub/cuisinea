<!-- UserForm.vue -->
<template>
  <PvForm
    v-slot="$form"
    :initialValues="initialValues"
    :resolver="resolver"
    @submit="onFormSubmit"
    class="login-form"
  >
    <PvFormField
      v-slot="$field"
      name="username"
      :initialValue="initialValues.username"
      class="login-form--field"
    >
      <label
        class="login-form__label"
        for="user-form-username"
        >Username</label
      >
      <PvInputText
        id="user-form-username"
        type="text"
        placeholder="Username"
        v-model="initialValues.username"
      />
      <PvMessage
        v-if="$field?.invalid"
        severity="error"
        size="small"
        variant="simple"
        >{{ $field.error?.message }}</PvMessage
      >
    </PvFormField>

    <PvFormField
      v-slot="$field"
      name="email"
      :initialValue="initialValues.email"
      class="login-form--field"
    >
      <label
        class="login-form__label"
        for="user-form-email"
        >Email</label
      >
      <PvInputText
        id="user-form-email"
        type="email"
        placeholder="Email"
        v-model="initialValues.email"
      />
      <PvMessage
        v-if="$field?.invalid"
        severity="error"
        size="small"
        variant="simple"
        >{{ $field.error?.message }}</PvMessage
      >
    </PvFormField>

    <PvFormField
      v-if="initialValues.password !== undefined"
      v-slot="$field"
      name="password"
      initialValue=""
      class="login-form--field"
    >
      <label
        class="login-form__label"
        for="user-form-password"
        >Password</label
      >
      <PvPassword
        input-id="user-form-password"
        placeholder="Password"
        v-model="initialValues.password"
        :feedback="false"
        toggleMask
        fluid
        :inputProps="{ autocomplete: true }"
      />
      <PvMessage
        v-if="$field?.invalid"
        severity="error"
        size="small"
        variant="simple"
        >{{ $field.error?.message }}</PvMessage
      >
    </PvFormField>

    <PvFormField
      v-if="initialValues.passwordConfirmation !== undefined"
      v-slot="$field"
      name="passwordConfirmation"
      initialValue=""
      class="login-form--field"
    >
      <label
        class="login-form__label"
        for="user-form-passwordConfirmation"
        >Confirm password</label
      >
      <PvPassword
        input-id="user-form-passwordConfirmation"
        placeholder="Confirm Password"
        v-model="initialValues.passwordConfirmation"
        :feedback="false"
        toggleMask
        fluid
        :inputProps="{ autocomplete: true }"
      />
      <PvMessage
        v-if="$field?.invalid"
        severity="error"
        size="small"
        variant="simple"
        >{{ $field.error?.message }}</PvMessage
      >
    </PvFormField>

    <PvMessage
      v-if="apiError"
      severity="error"
      size="small"
      variant="simple"
      >{{ apiError }}</PvMessage
    >
    <PvButton
      type="submit"
      severity="secondary"
      :label="label"
    />
  </PvForm>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { FormValues } from '@/types/User'
// import type { Resolver } from '@primevue/forms'

/*
  Emit
*/

const emit = defineEmits(['submit'])

/*
  Props and Refs
*/
interface Props {
  user: FormValues
  resolver: Function
  label: string
  apiError?: string
}
const props = defineProps<Props>()
const initialValues = ref(JSON.parse(JSON.stringify(props.user)))

/*
  Handle Form Submission
*/
const onFormSubmit = async ({ values, valid }: { values: any; valid: boolean }) => {
  if (valid) {
    emit('submit', { values, valid })
  }
}
</script>
<style scoped lang="scss">
.login {
  &-form {
    @apply flex flex-col gap-5 w-full;

    &--field {
      @apply flex flex-col gap-2;
    }

    &__label-row {
      @apply flex items-baseline justify-between gap-4;
    }

    &__label {
      @apply text-sm font-semibold text-ink;
    }

    :deep(.p-inputtext) {
      @apply w-full h-12 px-4 rounded-field border border-solid border-line-field bg-white text-ink text-base shadow-none;

      &:enabled:focus {
        @apply border-cuisinea-600 ring-2 ring-cuisinea-100;
      }
    }

    :deep(.p-password) {
      @apply w-full;
    }

    :deep(.p-button[type='submit']) {
      @apply w-full h-[52px] mt-2 rounded-full border-0 bg-cuisinea-600 text-white text-base font-semibold;

      &:enabled:hover {
        @apply bg-cuisinea-700;
      }
    }
  }
}
</style>
