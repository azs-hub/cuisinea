import { nextTick } from 'vue'

// Errors wait for the first submit, then follow the typing so that the user sees them go away
export const revalidateOnceInvalid = (state: { errors: string[] }) => ({
  validateOnModelUpdate: state.errors.length > 0,
  validateOnBlur: false,
})

export async function focusFirstInvalid(form: HTMLFormElement | null) {
  await nextTick()
  form?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
}
