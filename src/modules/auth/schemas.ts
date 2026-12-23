import { z } from 'zod'

const email = z
  .string()
  .trim()
  .min(1, 'Enter your email.')
  .email('Enter a valid email address, like name@example.com.')

export const PASSWORD_MIN_LENGTH = 8

export const loginSchema = z.object({
  email,
  // No password policy here: it applies when a password is chosen, not when it is typed back
  password: z.string().min(1, 'Enter your password.'),
})

export const registerSchema = z.object({
  displayName: z.string().trim().min(1, 'Enter a display name.'),
  email,
  password: z
    .string()
    .min(
      PASSWORD_MIN_LENGTH,
      `Your password must have at least ${PASSWORD_MIN_LENGTH} characters.`
    ),
})

export const userSchema = z.object({
  id: z.string(),
  displayName: z.string(),
  email: z.string(),
  token: z.string(),
})

export type LoginInput = z.infer<typeof loginSchema>
export type RegisterInput = z.infer<typeof registerSchema>
