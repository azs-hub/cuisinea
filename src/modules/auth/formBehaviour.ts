import { nextTick } from 'vue'

// Errors wait for a submit. An invalid field is then revalidated as the user types, until it is valid
export const revalidateOnceInvalid = (state: { errors: string[] }) => ({
  validateOnModelUpdate: state.errors.length > 0,
})

export async function focusFirstInvalid(form: HTMLFormElement | null) {
  await nextTick()
  form?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
}
