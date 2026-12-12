<template>
  <div
    class="auth page-container"
    :class="{ 'auth--split': isAuthScreen }"
    data-testid="user-view"
  >
    <div class="auth__form-column">
      <nav
        v-if="isAuthScreen"
        class="auth__tabs"
        aria-label="Log in or sign up"
      >
        <RouterLink
          :to="{ name: 'login' }"
          class="auth__tab"
          :class="{ 'auth__tab--active': $route.name !== 'register' }"
          >Log in</RouterLink
        >
        <RouterLink
          :to="{ name: 'register' }"
          class="auth__tab"
          :class="{ 'auth__tab--active': $route.name === 'register' }"
          >Sign up</RouterLink
        >
      </nav>
      <RouterView :key="$route.path" />
    </div>

    <!-- Decorative panel: the photo is a placeholder until real photos are chosen -->
    <aside
      v-if="isAuthScreen"
      class="auth__panel"
      aria-hidden="true"
    >
      <p class="auth__panel-quote">“Every recipe you keep is a meal you can make again.”</p>
      <span class="auth__panel-photo">Dish photo</span>
    </aside>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const AUTH_SCREENS = ['login', 'register', 'forgotten-password']
const isAuthScreen = computed<boolean>(() => AUTH_SCREENS.includes(String(route.name)))
</script>

<style scoped lang="scss">
.auth {
  @apply py-8 sm:py-12;

  &--split {
    @apply grid gap-8 lg:grid-cols-2 lg:gap-16 items-stretch;
  }

  &__form-column {
    @apply w-full max-w-[440px] mx-auto lg:py-6;
  }

  &__tabs {
    @apply flex gap-1 p-1 mb-8 rounded-full bg-cuisinea-100;
  }

  &__tab {
    @apply flex-1 flex items-center justify-center h-11 rounded-full font-semibold text-cuisinea-800;

    &--active {
      @apply bg-white text-ink shadow-sm;
    }
  }

  &__panel {
    @apply hidden sm:flex flex-col justify-between gap-6 order-first lg:order-none p-8 rounded-panel lg:rounded-hero bg-tint-rose text-cuisinea-900 min-h-[160px] lg:min-h-[560px];
  }

  &__panel-quote {
    @apply font-display font-semibold text-2xl lg:text-3xl leading-snug max-w-sm;
  }

  &__panel-photo {
    @apply self-end text-sm font-medium opacity-70;
  }
}
</style>
