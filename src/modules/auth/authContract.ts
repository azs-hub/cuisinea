import type { User } from '@/types/User'
import type { LoginInput, RegisterInput } from './schemas'

// Imports no implementation: both the mock and the service depend on it, never the reverse
export type AuthErrorCode = 'invalid-credentials' | 'email-taken'

export class AuthError extends Error {
  constructor(public readonly code: AuthErrorCode) {
    super(code)
    this.name = 'AuthError'
  }
}

export interface AuthService {
  login(input: LoginInput): Promise<User>
  register(input: RegisterInput): Promise<User>
}
