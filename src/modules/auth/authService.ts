import type { User } from '@/types/User'
import { createMockAuthService } from '@/mocks/auth.mock'
import type { LoginInput, RegisterInput } from './schemas'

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

// The only line to change when MSW or a real API replaces the in-memory mock
export const authService: AuthService = createMockAuthService()
