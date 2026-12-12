import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
const RecipeView = () => import('@/modules/recipes/views/RecipeView.vue')
const RecipesCategoryView = () => import('@/modules/recipes/views/RecipesCategoryView.vue')
const MyRecipesView = () => import('@/modules/recipes/views/MyRecipesView.vue')
const RecipeFormView = () => import('@/modules/recipes/views/RecipeFormView.vue')
import AuthView from '../views/AuthView.vue'
import AuthLogin from '@/components/auth/AuthLogin.vue'
import AuthRegister from '@/components/auth/AuthRegister.vue'
import UserAccount from '@/components/auth/UserAccount.vue'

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
    path: '/my-recipes',
    name: 'my-recipes',
    component: MyRecipesView,
  },
  {
    path: '/my-recipes/new',
    name: 'recipe-new',
    component: RecipeFormView,
  },
  {
    path: '/my-recipes/:id/edit',
    name: 'recipe-edit',
    component: RecipeFormView,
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
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export { routes }

export default router
