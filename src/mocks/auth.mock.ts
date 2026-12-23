import { AuthError, type AuthService } from '@/modules/auth/authContract'
import { DEMO_ACCOUNTS } from './demoAccounts'

// Accounts live in memory only: no password is ever written to the browser storage
export function createMockAuthService(): AuthService {
  const accounts = DEMO_ACCOUNTS.map((account) => ({ ...account }))
  const findByEmail = (email: string) =>
    accounts.find((account) => account.email === email.toLowerCase())

  const toUser = ({ id, displayName, email }: (typeof accounts)[number]) => ({
    id,
    displayName,
    email,
    token: `mock-token-${id}`,
  })

  return {
    async login({ email, password }) {
      const account = findByEmail(email)
      if (!account || account.password !== password) throw new AuthError('invalid-credentials')
      return toUser(account)
    },

    async register({ displayName, email, password }) {
      if (findByEmail(email)) throw new AuthError('email-taken')
      const account = {
        id: `user-${Date.now()}`,
        displayName,
        email: email.toLowerCase(),
        password,
      }
      accounts.push(account)
      return toUser(account)
    },
  }
}
