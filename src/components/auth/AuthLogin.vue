<template>
  <div class="login">
    <div>
      <HeaderTitle
        title="Welcome back"
        description="Log in to find your saved recipes and favourites."
      />
    </div>

    <div class="mb-5">
      <PvForm
        v-slot="$form"
        :initialValues
        :resolver
        @submit="onFormSubmit"
        class="login-form"
      >
        <PvFormField
          v-slot="$field"
          name="username"
          initialValue=""
          class="login-form--field"
        >
          <label
            class="login-form__label"
            for="login-username"
            >Username</label
          >
          <PvInputText
            id="login-username"
            type="text"
            placeholder="Username"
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
          name="password"
          initialValue=""
          class="login-form--field"
        >
          <div class="login-form__label-row">
            <label
              class="login-form__label"
              for="login-password"
              >Password</label
            >
            <RouterLink :to="{ name: 'forgotten-password' }">Forgot password?</RouterLink>
          </div>
          <PvPassword
            input-id="login-password"
            placeholder="Password"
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
          label="Log In"
        />
      </PvForm>
      <p class="login-register">
        New to Cuisinea?
        <RouterLink
          :to="{ name: 'register' }"
          data-testid="login-register-btn"
          >Create an account</RouterLink
        >
      </p>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { reactive, ref } from 'vue'
import HeaderTitle from '../shared/HeaderTitle.vue'
import { z } from 'zod'
import { zodResolver } from '@primevue/forms/resolvers/zod'
import { useAuthStore } from '@/stores/user'
import { userLogin } from '@/utilities/services/UserService'
import { useRouter } from 'vue-router'

const router = useRouter()

/*
  Store
*/
const authStore = useAuthStore()

/*
  Ref
*/
const apiError = ref<string | null>(null)
const initialValues = reactive({
  username: '',
  password: '',
})

/*
  Handle Form Submission
*/
interface FormValues {
  username: string
  password: string
}

const resolver = zodResolver(
  z.object({
    username: z.string().min(1, { message: 'Username is required.' }),
    password: z
      .string()
      .min(3, { message: 'Minimum 3 characters.' })
      .max(8, { message: 'Maximum 8 characters.' })
      .refine((value) => /[a-z]/.test(value), {
        message: 'Must have a lowercase letter.',
      })
      .refine((value) => /[A-Z]/.test(value), {
        message: 'Must have an uppercase letter.',
      })
      .refine((value) => /\d/.test(value), {
        message: 'Must have a number.',
      }),
  })
)

const onFormSubmit = async ({ values, valid }: { values: FormValues; valid: boolean }) => {
  if (valid) {
    try {
      const user = await userLogin(values.username, values.password)
      authStore.setUser(user)
      apiError.value = null
      router.push('/')
    } catch (error: any) {
      apiError.value = error.message || 'An error occurred. Please try again.'
    }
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

  &-register {
    @apply mt-6 text-center text-muted;

    a {
      @apply font-semibold;
    }
  }
}
</style>
