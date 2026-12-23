import type { z } from 'zod'
import type { userSchema } from '@/modules/auth/schemas'

// password is only there for the old account form (UserAccount)
export type User = z.infer<typeof userSchema> & { password?: string }

export interface FormValues {
  id?: string
  token?: string
  username: string
  email: string
  password: string
  passwordConfirmation: string
}
