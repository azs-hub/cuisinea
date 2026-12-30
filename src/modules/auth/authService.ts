import { createMockAuthService } from '@/mocks/auth.mock'
import type { AuthService } from './authContract'

// Picks the implementation: to change when MSW or a real API replaces the in-memory mock
export const authService: AuthService = createMockAuthService()
