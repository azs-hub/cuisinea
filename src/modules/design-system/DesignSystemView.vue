<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Skeleton } from '@/components/ui/skeleton'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { toast } from '@/components/ui/toast'
import { AA_NORMAL_TEXT, contrastRatio } from './contrast'
import { contrastPairs, tokenGroups, tokens } from './tokens'
import {
  badgeVariantDocs,
  buttonSizeDocs,
  buttonVariantDocs,
  type BadgeVariantName,
  type ButtonSizeName,
  type ButtonVariantName,
} from './variants'

// The values come from the stylesheet, read in the browser once the page is mounted: nothing touches `document`
// when this module is imported (the Nuxt port renders it on the server first).
const values = ref<Record<string, string>>({})
onMounted(() => {
  const style = getComputedStyle(document.documentElement)
  values.value = Object.fromEntries(
    tokens.map((token) => [token.name, style.getPropertyValue(`--${token.name}`).trim()])
  )
})
const valueOf = (name: string) => values.value[name] || 'not available'

const tokensByGroup = tokenGroups.map((group) => ({
  ...group,
  tokens: tokens.filter((token) => token.group === group.id),
}))

// Level AA is shown in words next to the ratio: a color alone must not carry the information
const contrastRows = computed(() =>
  contrastPairs.map((pair) => {
    const ratio = contrastRatio(valueOf(pair.foreground), valueOf(pair.background))
    return {
      ...pair,
      ratio: ratio === null ? 'not available' : `${ratio.toFixed(2)}:1`,
      verdict: ratio === null ? 'not checked' : ratio >= AA_NORMAL_TEXT ? 'passes AA' : 'fails AA',
    }
  })
)

const buttonVariants = Object.keys(buttonVariantDocs) as ButtonVariantName[]
const buttonSizes = Object.keys(buttonSizeDocs) as ButtonSizeName[]
const badgeVariants = Object.keys(badgeVariantDocs) as BadgeVariantName[]

const showSuccessToast = () =>
  toast.add({ title: 'Recipe saved', description: 'It is in your recipes.', status: 'success' })
const showErrorToast = () =>
  toast.add({ title: 'Could not save', description: 'Try again in a moment.', status: 'error' })
</script>

<template>
  <main
    data-testid="design-system-view"
    class="container mx-auto grid gap-12 px-4 py-10"
  >
    <header class="grid gap-2">
      <h1 class="text-4xl">Design system</h1>
      <p class="max-w-prose text-ink-soft">
        The tokens declared in <code>src/assets/main.css</code> and the components of
        <code>src/components/ui</code>, as they are used in the app. Values are read from the
        stylesheet, so this page cannot show a value that the app does not use.
      </p>
    </header>

    <section
      aria-labelledby="tokens-title"
      class="grid gap-8"
    >
      <h2
        id="tokens-title"
        class="text-3xl"
        >Tokens</h2
      >

      <section
        v-for="group in tokensByGroup"
        :key="group.id"
        :aria-labelledby="`tokens-${group.id}`"
        :data-testid="`tokens-${group.id}`"
        class="grid gap-3"
      >
        <h3
          :id="`tokens-${group.id}`"
          class="text-2xl"
          >{{ group.title }}</h3
        >
        <div class="overflow-x-auto">
          <table class="w-full border-collapse text-left">
            <caption class="sr-only"> {{ group.title }}: token name, value and role </caption>
            <thead>
              <tr class="border-b-2 border-ink">
                <th
                  scope="col"
                  class="py-2 pr-4"
                  >Preview</th
                >
                <th
                  scope="col"
                  class="py-2 pr-4"
                  >Token</th
                >
                <th
                  scope="col"
                  class="py-2 pr-4"
                  >Value</th
                >
                <th
                  scope="col"
                  class="py-2"
                  >Role</th
                >
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="token in group.tokens"
                :key="token.name"
                class="border-b border-line align-middle"
              >
                <td class="py-2 pr-4">
                  <!-- The preview is decoration: the name and the value in the next cells say the same thing -->
                  <span
                    v-if="group.id === 'brand' || group.id === 'category'"
                    aria-hidden="true"
                    class="block size-10 rounded-card border-2 border-ink"
                    :style="{ backgroundColor: `var(--${token.name})` }"
                  />
                  <span
                    v-else-if="token.name === 'text-control'"
                    aria-hidden="true"
                    class="text-control font-bold"
                  >
                    Aa
                  </span>
                  <span
                    v-else-if="group.id === 'size'"
                    aria-hidden="true"
                    class="block h-3 rounded-full bg-accent"
                    :style="{ width: `var(--${token.name})` }"
                  />
                  <span
                    v-else-if="group.id === 'typography'"
                    aria-hidden="true"
                    class="text-2xl"
                    :style="{ fontFamily: `var(--${token.name})` }"
                  >
                    Aa
                  </span>
                  <span
                    v-else-if="group.id === 'radius'"
                    aria-hidden="true"
                    class="block size-12 border-2 border-ink bg-tag"
                    :style="{ borderRadius: `var(--${token.name})` }"
                  />
                  <span
                    v-else
                    aria-hidden="true"
                    class="block size-12 rounded-card border-2 border-ink bg-cream"
                    :style="{ boxShadow: `var(--${token.name})` }"
                  />
                </td>
                <th
                  scope="row"
                  class="py-2 pr-4 font-mono text-sm font-bold"
                  >--{{ token.name }}</th
                >
                <td class="py-2 pr-4 font-mono text-sm">{{ valueOf(token.name) }}</td>
                <td class="py-2">{{ token.role }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section
        aria-labelledby="contrast-title"
        class="grid gap-3"
        data-testid="contrast"
      >
        <h3
          id="contrast-title"
          class="text-2xl"
          >Text contrast</h3
        >
        <p class="max-w-prose text-ink-soft">
          WCAG level AA asks for at least {{ AA_NORMAL_TEXT }}:1 for normal text. The verdict is
          written out, it does not rely on color.
        </p>
        <div class="overflow-x-auto">
          <table class="w-full border-collapse text-left">
            <caption class="sr-only">
              Contrast ratio of the text and background color pairs used in the app
            </caption>
            <thead>
              <tr class="border-b-2 border-ink">
                <th
                  scope="col"
                  class="py-2 pr-4"
                  >Use</th
                >
                <th
                  scope="col"
                  class="py-2 pr-4"
                  >Text on background</th
                >
                <th
                  scope="col"
                  class="py-2 pr-4"
                  >Ratio</th
                >
                <th
                  scope="col"
                  class="py-2"
                  >Level AA</th
                >
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="row in contrastRows"
                :key="`${row.foreground}-${row.background}`"
                class="border-b border-line"
              >
                <th
                  scope="row"
                  class="py-2 pr-4 font-medium"
                  >{{ row.use }}</th
                >
                <td class="py-2 pr-4 font-mono text-sm"
                  >--{{ row.foreground }} on --{{ row.background }}</td
                >
                <td class="py-2 pr-4 font-mono text-sm">{{ row.ratio }}</td>
                <td class="py-2">{{ row.verdict }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </section>

    <section
      aria-labelledby="components-title"
      class="grid gap-8"
    >
      <h2
        id="components-title"
        class="text-3xl"
        >Components</h2
      >
      <p class="max-w-prose text-ink-soft">
        Hover and focus states are real: use the mouse and the Tab key on any control below.
      </p>

      <section
        aria-labelledby="button-title"
        class="grid gap-4"
        data-testid="component-button"
      >
        <h3
          id="button-title"
          class="text-2xl"
          >Button</h3
        >
        <div
          v-for="variant in buttonVariants"
          :key="variant"
          class="grid gap-2"
        >
          <p>
            <strong>{{ variant }}</strong>
            <span class="text-ink-soft"> — {{ buttonVariantDocs[variant] }}</span>
          </p>
          <div class="flex flex-wrap items-center gap-3">
            <Button
              v-for="size in buttonSizes"
              :key="size"
              :variant="variant"
              :size="size"
              :aria-label="size === 'icon' ? `${variant} icon button` : undefined"
            >
              {{ size === 'icon' ? '★' : `${variant}, ${size}` }}
            </Button>
            <Button
              :variant="variant"
              disabled
              >{{ variant }}, disabled</Button
            >
          </div>
        </div>
        <ul class="text-ink-soft">
          <li
            v-for="size in buttonSizes"
            :key="size"
          >
            <strong>{{ size }}</strong> — {{ buttonSizeDocs[size] }}
          </li>
        </ul>
      </section>

      <section
        aria-labelledby="badge-title"
        class="grid gap-3"
        data-testid="component-badge"
      >
        <h3
          id="badge-title"
          class="text-2xl"
          >Badge</h3
        >
        <ul class="grid gap-2">
          <li
            v-for="variant in badgeVariants"
            :key="variant"
            class="flex flex-wrap items-center gap-3"
          >
            <Badge :variant="variant">{{ variant }}</Badge>
            <span class="text-ink-soft">{{ badgeVariantDocs[variant] }}</span>
          </li>
          <li class="flex flex-wrap items-center gap-3">
            <Badge class="border-transparent bg-tint-sage text-ink">Starter</Badge>
            <span class="text-ink-soft"
              >A category color is passed by the parent with <code>class</code>, it is not a
              variant.</span
            >
          </li>
        </ul>
      </section>

      <section
        aria-labelledby="input-title"
        class="grid max-w-sm gap-4"
        data-testid="component-input"
      >
        <h3
          id="input-title"
          class="text-2xl"
          >Input</h3
        >
        <div class="grid gap-1">
          <label
            for="ds-input-default"
            class="font-bold"
            >Default</label
          >
          <Input
            id="ds-input-default"
            placeholder="Recipe title"
          />
        </div>
        <div class="grid gap-1">
          <label
            for="ds-input-invalid"
            class="font-bold"
            >Invalid</label
          >
          <Input
            id="ds-input-invalid"
            aria-invalid="true"
            aria-describedby="ds-input-invalid-error"
            model-value=""
          />
          <p
            id="ds-input-invalid-error"
            class="text-accent"
            >The title is required.</p
          >
        </div>
        <div class="grid gap-1">
          <label
            for="ds-input-disabled"
            class="font-bold"
            >Disabled</label
          >
          <Input
            id="ds-input-disabled"
            disabled
            model-value="Not editable"
          />
        </div>
      </section>

      <section
        aria-labelledby="select-title"
        class="grid max-w-sm gap-3"
        data-testid="component-select"
      >
        <h3
          id="select-title"
          class="text-2xl"
          >Select</h3
        >
        <Select>
          <SelectTrigger aria-label="Level">
            <SelectValue placeholder="Any level" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="easy">Easy</SelectItem>
            <SelectItem value="medium">Medium</SelectItem>
            <SelectItem value="hard">Hard</SelectItem>
          </SelectContent>
        </Select>
      </section>

      <section
        aria-labelledby="tabs-title"
        class="grid max-w-sm gap-3"
        data-testid="component-tabs"
      >
        <h3
          id="tabs-title"
          class="text-2xl"
          >Tabs</h3
        >
        <Tabs default-value="login">
          <TabsList aria-label="Account">
            <TabsTrigger value="login">Log in</TabsTrigger>
            <TabsTrigger value="signup">Sign up</TabsTrigger>
          </TabsList>
          <TabsContent value="login">The log in form goes here.</TabsContent>
          <TabsContent value="signup">The sign up form goes here.</TabsContent>
        </Tabs>
      </section>

      <section
        aria-labelledby="card-title"
        class="grid max-w-sm gap-3"
        data-testid="component-card"
      >
        <h3
          id="card-title"
          class="text-2xl"
          >Card</h3
        >
        <Card>
          <CardTitle as="h4">Tomato soup</CardTitle>
          <CardContent
            >Padding is --spacing-surface, radius is --radius-panel, shadow is
            --shadow-hard.</CardContent
          >
        </Card>
      </section>

      <section
        aria-labelledby="dialog-title"
        class="grid gap-3"
        data-testid="component-alert-dialog"
      >
        <h3
          id="dialog-title"
          class="text-2xl"
          >Alert dialog</h3
        >
        <div>
          <AlertDialog>
            <AlertDialogTrigger>
              <Button variant="outline">Delete a recipe</Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogTitle class="font-display text-xl font-bold"
                >Delete this recipe?</AlertDialogTitle
              >
              <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
              <div class="flex justify-end gap-3">
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction>Delete</AlertDialogAction>
              </div>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </section>

      <section
        aria-labelledby="dropdown-menu-title"
        class="grid gap-3"
        data-testid="component-dropdown-menu"
      >
        <h3
          id="dropdown-menu-title"
          class="text-2xl"
          >Dropdown menu</h3
        >
        <div>
          <DropdownMenu>
            <DropdownMenuTrigger>
              <Button variant="outline">Open the account menu</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuItem>My recipes</DropdownMenuItem>
              <DropdownMenuItem disabled>Disabled item</DropdownMenuItem>
              <DropdownMenuItem>Log out</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </section>

      <section
        aria-labelledby="toast-title"
        class="grid gap-3"
        data-testid="component-toast"
      >
        <h3
          id="toast-title"
          class="text-2xl"
          >Toast</h3
        >
        <div class="flex flex-wrap gap-3">
          <Button
            variant="outline"
            @click="showSuccessToast"
            >Show a success toast</Button
          >
          <Button
            variant="outline"
            @click="showErrorToast"
            >Show an error toast</Button
          >
        </div>
      </section>

      <section
        aria-labelledby="skeleton-title"
        class="grid max-w-sm gap-3"
        data-testid="component-skeleton"
      >
        <h3
          id="skeleton-title"
          class="text-2xl"
          >Skeleton</h3
        >
        <p class="text-ink-soft">The pulse stops when the system asks for reduced motion.</p>
        <div
          aria-busy="true"
          class="grid gap-2"
        >
          <Skeleton class="h-6 w-2/3" />
          <Skeleton class="h-24 w-full" />
        </div>
      </section>
    </section>
  </main>
</template>
