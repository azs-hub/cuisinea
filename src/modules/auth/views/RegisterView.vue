<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import { Button } from '@/components/ui/button'
import { useAuthStore } from '@/stores/user'
import AuthShell from '../components/AuthShell.vue'
import TextField from '../components/TextField.vue'
import { AuthError } from '../authContract'
import { focusFirstInvalid, revalidateOnceInvalid } from '../formBehaviour'
import { getRedirectPath } from '../redirect'
import { PASSWORD_MIN_LENGTH, registerSchema } from '../schemas'

const authStore = useAuthStore()
const route = useRoute()
const router = useRouter()

const form = ref<HTMLFormElement | null>(null)
const apiError = ref('')

const { defineField, errors, handleSubmit, isSubmitting, setFieldError } = useForm({
  validationSchema: toTypedSchema(registerSchema),
  initialValues: { displayName: '', email: '', password: '' },
})
const [displayName] = defineField('displayName', revalidateOnceInvalid)
const [email] = defineField('email', revalidateOnceInvalid)
const [password] = defineField('password', revalidateOnceInvalid)

const submit = handleSubmit(
  async (values) => {
    apiError.value = ''
    try {
      await authStore.register(values)
      await router.push(getRedirectPath(route.query.redirect))
    } catch (error) {
      if (error instanceof AuthError && error.code === 'email-taken') {
        // An API error about one field is shown on that field
        setFieldError('email', 'An account already exists for this email.')
        await focusFirstInvalid(form.value)
      } else {
        apiError.value = 'Something went wrong. Please try again.'
      }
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
    title="Join Cuisinea"
    intro="Create an account to save recipes and share your own."
  >
    <form
      ref="form"
      novalidate
      class="flex flex-col gap-5"
      @submit.prevent="submit"
    >
      <p
        v-if="apiError"
        role="alert"
        class="rounded-card border-2 border-accent bg-tag px-4 py-3 font-bold text-accent"
      >
        {{ apiError }}
      </p>
      <TextField
        id="register-name"
        v-model="displayName"
        label="Display name"
        autocomplete="name"
        hint="Shown on your recipes and profile."
        :error="errors.displayName"
      />
      <TextField
        id="register-email"
        v-model="email"
        label="Email"
        type="email"
        autocomplete="email"
        :error="errors.email"
      />
      <TextField
        id="register-password"
        v-model="password"
        label="Password"
        type="password"
        autocomplete="new-password"
        :hint="`At least ${PASSWORD_MIN_LENGTH} characters.`"
        :error="errors.password"
      />
      <Button
        type="submit"
        :disabled="isSubmitting"
        >Create account</Button
      >
    </form>
    <p class="text-sm text-ink-soft">Mock data only. Nothing leaves your browser.</p>
  </AuthShell>
</template>
