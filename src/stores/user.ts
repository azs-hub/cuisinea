import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { User } from '@/types/User'
import { authService } from '@/modules/auth/authService'
import { userSchema, type LoginInput, type RegisterInput } from '@/modules/auth/schemas'

// What the browser kept is untrusted input: an old or broken session means logged out
function readSession(): User | null {
  try {
    const session = userSchema.safeParse(JSON.parse(localStorage.getItem('user') || 'null'))
    return session.success ? session.data : null
  } catch {
    return null
  }
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(readSession())

  // Getter: Compute whether the user is authenticated
  const isAuthenticated = computed(() => !!user.value)

  // Actions: Handle login and logout
  const setUser = (auth: User) => {
    user.value = auth
    localStorage.setItem('user', JSON.stringify(auth))
  }

  const saveUser = (auth: User) => {
    //call api to update user
    user.value = auth
    delete user.value.password
    localStorage.setItem('user', JSON.stringify(auth))
  }

  const logout = () => {
    user.value = null
    // Remove user data from localStorage
    localStorage.removeItem('user')
  }

  const login = async (input: LoginInput) => setUser(await authService.login(input))

  const register = async (input: RegisterInput) => setUser(await authService.register(input))

  return { user, isAuthenticated, login, register, logout, setUser, saveUser }
})
