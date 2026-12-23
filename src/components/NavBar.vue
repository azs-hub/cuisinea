<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { ChevronDown } from 'lucide-vue-next'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import BrandName from '@/components/shared/BrandName.vue'
import { getInitials } from '@/utilities/helpers/stringUtils'
import type { User } from '@/types/User'

// Presentational on purpose: it does not know where the session comes from, the layout does
const props = defineProps<{ user: Pick<User, 'displayName'> | null }>()
const emit = defineEmits<{ logout: [] }>()

const links = computed(() => [
  { label: 'Recipes', to: { name: 'recipes' } },
  ...(props.user
    ? [
        { label: 'My recipes', to: { name: 'my-recipes' } },
        { label: 'Favourites', to: { name: 'favourites' } },
      ]
    : []),
])

const linkClass =
  'inline-flex min-h-control items-center rounded-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'
</script>

<template>
  <header
    data-testid="navbar"
    class="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b-2 border-ink bg-banner px-4 py-4 text-ink md:px-10"
  >
    <RouterLink
      :to="{ name: 'home' }"
      :class="linkClass"
    >
      <BrandName class="text-4xl" />
    </RouterLink>

    <!-- Always visible, no burger menu: on a small screen the list takes its own row -->
    <nav
      aria-label="Main"
      class="order-last w-full md:order-none md:w-auto"
    >
      <ul
        class="flex flex-wrap items-center justify-center gap-x-4 text-control md:gap-x-7 font-medium"
      >
        <li
          v-for="link in links"
          :key="link.label"
        >
          <RouterLink
            :to="link.to"
            :class="[
              linkClass,
              'aria-[current=page]:font-bold aria-[current=page]:underline aria-[current=page]:decoration-accent aria-[current=page]:decoration-wavy aria-[current=page]:underline-offset-8',
            ]"
          >
            {{ link.label }}
          </RouterLink>
        </li>
      </ul>
    </nav>

    <DropdownMenu v-if="props.user">
      <DropdownMenuTrigger>
        <Button
          variant="outline"
          class="pr-3 pl-1"
          :aria-label="`Account menu for ${props.user.displayName}`"
          data-testid="navbar-account-btn"
        >
          <span
            aria-hidden="true"
            class="flex size-control-sm items-center justify-center rounded-full bg-ink text-sm text-cream"
            >{{ getInitials(props.user.displayName) }}</span
          >
          <ChevronDown
            class="size-4"
            aria-hidden="true"
          />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem @select="emit('logout')">Log out</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
    <div
      v-else
      class="flex items-center gap-3"
    >
      <RouterLink
        :to="{ name: 'login' }"
        :class="[linkClass, 'px-2 text-control font-bold']"
        data-testid="navbar-login-btn"
      >
        Log in
      </RouterLink>
      <Button as-child>
        <RouterLink
          :to="{ name: 'register' }"
          data-testid="navbar-signup-btn"
        >
          Sign up
        </RouterLink>
      </Button>
    </div>
  </header>
</template>
