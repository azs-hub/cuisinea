import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
const RecipeView = () => import('@/modules/recipes/views/RecipeView.vue')
const RecipesCategoryView = () => import('@/modules/recipes/views/RecipesCategoryView.vue')
const AuthView = () => import('../views/AuthView.vue')
const AuthLogin = () => import('@/components/auth/AuthLogin.vue')
const AuthRegister = () => import('@/components/auth/AuthRegister.vue')
const UserAccount = () => import('@/components/auth/UserAccount.vue')

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
  },
  {
    path: '/recipes',
    name: 'recipes',
    component: RecipesCategoryView,
    children: [
      {
        path: 'categories/:categoryId',
        name: 'recipesCategory',
        component: RecipesCategoryView,
      },
    ],
  },
  {
    path: '/recipe/:id',
    name: 'recipe',
    component: RecipeView,
  },
  {
    path: '/user',
    name: 'auth',
    component: AuthView,
    children: [
      {
        path: 'login',
        name: 'login',
        component: AuthLogin,
      },
      {
        path: 'register',
        name: 'register',
        component: AuthRegister,
      },
      {
        path: 'forgotten-password',
        name: 'forgotten-password',
        component: AuthLogin,
      },
      {
        path: 'my-account',
        name: 'my-account',
        component: UserAccount,
      },
      {
        path: 'my-recipes',
        name: 'my-recipes',
        component: AuthLogin,
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export { routes }

export default router
