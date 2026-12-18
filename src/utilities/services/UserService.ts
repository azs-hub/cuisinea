import { User } from '@/types/User'
import { Recipe } from '@/modules/recipes/types'
import { getFakeUser } from '@/mocks/user.mock'
import { getFakeRecipes } from '@/mocks/recipe.mock'

const user = {
  username: 'ana',
  email: 'xyz@g.com',
  password: 'Ana123',
}

export const userLogin = async (username: string, password: string): Promise<User> => {
  try {
    if (username === user.username && password === user.password) {
      return getFakeUser()
    } else {
      throw new Error('Invalid username or password')
    }
  } catch (error) {
    throw new Error('Login failed: ' + (error instanceof Error ? error.message : String(error)))
  }
}

export const userRegister = async (username: string, email: string): Promise<User> => {
  try {
    if (username !== user.username && email !== user.email) {
      return getFakeUser()
    } else {
      throw new Error('Username or email already exist')
    }
  } catch (error) {
    throw new Error('Register failed: ' + (error instanceof Error ? error.message : String(error)))
  }
}

export const fetchMyRecipes = async (
  listLength: number,
  currentPage: number
): Promise<Recipe[]> => {
  try {
    if (listLength > 0 && currentPage) {
      return await getFakeRecipes(listLength)
    } else {
      throw new Error('No recipes found')
    }
  } catch (error) {
    throw new Error('My Recipes failed: ' + (error instanceof Error ? error.message : String(error)))
  }
}
