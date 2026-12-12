<template>
  <header
    class="navbar"
    data-testid="navbar"
  >
    <div class="navbar__inner page-container">
      <RouterLink
        to="/"
        class="navbar__logo"
        >Cuisinea</RouterLink
      >

      <nav
        aria-label="Main"
        class="navbar__nav"
      >
        <RouterLink
          v-for="item in navigationItems"
          :key="item.label"
          :to="item.path"
          class="navbar__link"
          >{{ item.label }}</RouterLink
        >
      </nav>

      <div class="navbar__account">
        <template v-if="!authStore.isAuthenticated">
          <AppButton
            :to="{ name: 'login' }"
            variant="ghost"
            >Log in</AppButton
          >
          <AppButton :to="{ name: 'register' }">Sign up</AppButton>
        </template>
        <div v-else>
          <button
            type="button"
            class="navbar__user"
            :aria-label="`Account menu for ${username}`"
            aria-haspopup="true"
            aria-controls="overlay_menu"
            @click="menuToggle"
          >
            <span
              class="navbar__avatar"
              aria-hidden="true"
              >{{ initials }}</span
            >
            <span class="navbar__username">{{ username }}</span>
          </button>
          <PvMenu
            ref="userMenu"
            id="overlay_menu"
            :model="userMenuItems"
            :popup="true"
          />
        </div>
      </div>

      <div class="navbar__mobile-actions">
        <RouterLink
          :to="{ name: 'recipes' }"
          class="navbar__icon-btn"
          aria-label="Search recipes"
        >
          <AppIcon
            name="search"
            :size="22"
          />
        </RouterLink>
        <button
          type="button"
          class="navbar__icon-btn"
          :aria-expanded="isMobileMenuOpen"
          :aria-label="isMobileMenuOpen ? 'Close menu' : 'Open menu'"
          @click="isMobileMenuOpen = !isMobileMenuOpen"
        >
          <AppIcon
            :name="isMobileMenuOpen ? 'close' : 'menu'"
            :size="22"
          />
        </button>
      </div>
    </div>

    <nav
      v-if="isMobileMenuOpen"
      aria-label="Main"
      class="navbar-mobile"
      @click="isMobileMenuOpen = false"
    >
      <RouterLink
        v-for="item in navigationItems"
        :key="item.label"
        :to="item.path"
        class="navbar-mobile__link"
        >{{ item.label }}</RouterLink
      >
      <div
        v-if="!authStore.isAuthenticated"
        class="navbar-mobile__actions"
      >
        <AppButton
          :to="{ name: 'login' }"
          variant="outline"
          block
          >Log in</AppButton
        >
        <AppButton
          :to="{ name: 'register' }"
          block
          >Sign up</AppButton
        >
      </div>
    </nav>
  </header>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useAuthStore } from '@/stores/user'
import { useRouter } from 'vue-router'
import AppButton from '@/components/shared/AppButton.vue'
import AppIcon from '@/components/shared/AppIcon.vue'

const router = useRouter()
/*
  Store
*/
const authStore = useAuthStore()

/*
  refs
*/
const navigationItems = ref([
  {
    label: 'Recipes',
    path: { name: 'recipes' },
  },
  {
    label: 'My recipes',
    path: { name: 'my-recipes' },
  },
  {
    label: 'Favourites',
    path: { name: 'my-recipes', query: { filter: 'favourites' } },
  },
])
const isMobileMenuOpen = ref(false)
const userMenu = ref()
const userMenuItems = ref([
  {
    items: [
      {
        label: 'My account',
        command: () => {
          router.push({ name: 'my-account' })
        },
      },
      {
        label: 'My recipes',
        command: () => {
          router.push({ name: 'my-recipes' })
        },
      },
      {
        label: 'Logout',
        command: () => {
          authStore.logout()
          router.push('/')
        },
      },
    ],
  },
])

/*
  Computed
*/
const username = computed<string>(() => authStore.user?.username || 'My account')
const initials = computed<string>(() => username.value.slice(0, 2).toUpperCase())

/*
  Methods
*/
const menuToggle = (event) => {
  userMenu.value.toggle(event)
}
</script>

<style scoped lang="scss">
.navbar {
  @apply relative bg-cream border-0 border-b border-solid border-line;

  &__inner {
    @apply flex items-center justify-between gap-6 min-h-[60px] sm:min-h-[72px];
  }

  &__logo {
    @apply font-display font-bold text-2xl sm:text-[26px] text-cuisinea-600 no-underline;
  }

  &__nav {
    @apply hidden sm:flex gap-6 lg:gap-7 text-[15px] font-medium;
  }

  &__link {
    @apply inline-flex items-center min-h-[44px] text-ink no-underline border-0 border-b-2 border-solid border-transparent;

    &.router-link-exact-active {
      @apply text-cuisinea-700 border-cuisinea-600;
    }
  }

  &__account {
    @apply hidden sm:flex items-center gap-2;
  }

  &__user {
    @apply inline-flex items-center gap-2.5 min-h-[44px] pl-1.5 pr-3.5 rounded-full border border-solid border-line-strong bg-white text-ink text-[15px] font-medium cursor-pointer;
  }

  &__avatar {
    @apply flex items-center justify-center w-8 h-8 rounded-full bg-cuisinea-600 text-white text-[13px] font-semibold;
  }

  &__mobile-actions {
    @apply flex sm:hidden items-center gap-0.5 -mr-2.5;
  }

  &__icon-btn {
    @apply inline-flex items-center justify-center w-11 h-11 border-0 bg-transparent text-ink cursor-pointer;
  }
}

.navbar-mobile {
  @apply absolute inset-x-0 top-[60px] z-20 bg-cream border-0 border-b border-solid border-line px-4 pt-1 pb-5 shadow-float sm:hidden;

  &__link {
    @apply flex items-center min-h-[52px] border-0 border-b border-solid border-line text-ink no-underline text-[17px] font-medium;
  }

  &__actions {
    @apply flex gap-2.5 pt-3;
  }
}
</style>
