<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import { Button } from '@/components/ui/button'
import { useAuthStore } from '@/stores/user'
import { DEMO_ACCOUNTS, DEMO_PASSWORD } from '@/mocks/demoAccounts'
import AuthShell from '../components/AuthShell.vue'
import TextField from '../components/TextField.vue'
import { AuthError } from '../authContract'
import { focusFirstInvalid, revalidateOnceInvalid } from '../formBehaviour'
import { getRedirectPath } from '../redirect'
import { loginSchema } from '../schemas'

const authStore = useAuthStore()
const route = useRoute()
const router = useRouter()

const form = ref<HTMLFormElement | null>(null)
const apiError = ref('')

const { defineField, errors, handleSubmit, isSubmitting } = useForm({
  validationSchema: toTypedSchema(loginSchema),
  initialValues: { email: '', password: '' },
})
const [email] = defineField('email', revalidateOnceInvalid)
const [password] = defineField('password', revalidateOnceInvalid)

const submit = handleSubmit(
  async (values) => {
    apiError.value = ''
    try {
      await authStore.login(values)
      await router.push(getRedirectPath(route.query.redirect))
    } catch (error) {
      apiError.value =
        error instanceof AuthError
          ? 'Email or password is incorrect.'
          : 'Something went wrong. Please try again.'
      await focusFirstInvalid(form.value)
    }
  },
  () => {
    apiError.value = ''
    focusFirstInvalid(form.value)
  }
)
</script>

<template>
  <AuthShell
    title="Welcome back"
    intro="Log in to see your recipes and favourites."
  >
    <form
      ref="form"
      novalidate
      class="flex flex-col gap-5"
      @submit.prevent="submit"
    >
      <p
        v-if="apiError"
        id="login-error"
        role="alert"
        class="rounded-card border-2 border-accent bg-tag px-4 py-3 font-bold text-accent"
      >
        {{ apiError }}
      </p>
      <TextField
        id="login-email"
        v-model="email"
        label="Email"
        type="email"
        autocomplete="username"
        :error="errors.email"
        :form-error-id="apiError ? 'login-error' : undefined"
      />
      <TextField
        id="login-password"
        v-model="password"
        label="Password"
        type="password"
        autocomplete="current-password"
        :error="errors.password"
        :form-error-id="apiError ? 'login-error' : undefined"
      />
      <Button
        type="submit"
        :disabled="isSubmitting"
        >Log in</Button
      >
    </form>
    <section
      aria-labelledby="demo-title"
      class="rounded-card border-2 border-dashed border-ink bg-field px-4 py-3.5 text-sm"
    >
      <h2
        id="demo-title"
        class="font-sans text-base font-bold"
      >
        Demo accounts
      </h2>
      <ul class="mt-1.5">
        <li
          v-for="account in DEMO_ACCOUNTS"
          :key="account.id"
        >
          <strong>{{ account.displayName }}</strong> · {{ account.email }}
        </li>
      </ul>
      <p>
        Password for both: <strong>{{ DEMO_PASSWORD }}</strong>
      </p>
      <p class="mt-1.5 text-ink-soft">Mock data only. Nothing leaves your browser.</p>
    </section>
  </AuthShell>
</template>
