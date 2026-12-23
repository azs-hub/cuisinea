import {
  createRouter,
  createWebHistory,
  type RouteLocationNormalized,
  type RouteRecordRaw,
} from 'vue-router'
import { useAuthStore } from '@/stores/user'
import HomeView from '../views/HomeView.vue'
const RecipeView = () => import('@/modules/recipes/views/RecipeView.vue')
const RecipesCategoryView = () => import('@/modules/recipes/views/RecipesCategoryView.vue')
const DesignSystemView = () => import('@/modules/design-system/DesignSystemView.vue')
const FavouritesView = () => import('../views/FavouritesView.vue')
const AuthView = () => import('../views/AuthView.vue')
const MyRecipesView = () => import('../views/MyRecipesView.vue')
const LoginView = () => import('@/modules/auth/views/LoginView.vue')
const RegisterView = () => import('@/modules/auth/views/RegisterView.vue')
const UserAccount = () => import('@/components/auth/UserAccount.vue')

const routes: RouteRecordRaw[] = [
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
    // Public on purpose (docs/adr/0002), loaded on demand, not linked from the NavBar
    path: '/design-system',
    name: 'design-system',
    component: DesignSystemView,
  },
  {
    path: '/favourites',
    name: 'favourites',
    component: FavouritesView,
    meta: { requiresAuth: true },
  },
  // Full screen pages, without the NavBar and the footer
  {
    path: '/user/login',
    name: 'login',
    component: LoginView,
    meta: { bare: true },
  },
  {
    path: '/user/register',
    name: 'register',
    component: RegisterView,
    meta: { bare: true },
  },
  {
    path: '/user',
    name: 'auth',
    component: AuthView,
    children: [
      {
        path: 'my-account',
        name: 'my-account',
        component: UserAccount,
        meta: { requiresAuth: true },
      },
      {
        path: 'my-recipes',
        name: 'my-recipes',
        component: MyRecipesView,
        meta: { requiresAuth: true },
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// Redirects to the login page (remembering where the user wanted to go) when the route needs a user
const requireAuth = (to: RouteLocationNormalized) => {
  const authStore = useAuthStore()
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }
}

router.beforeEach(requireAuth)

export { routes, requireAuth }

export default router
