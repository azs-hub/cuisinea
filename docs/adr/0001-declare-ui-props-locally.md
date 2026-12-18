# 0001. Declare the props of ui components locally

Status: accepted (2026-12-18)

## Context

The components in `src/components/ui/` are copied from shadcn-vue and wrap reka-ui primitives. The shadcn-vue
originals type their props by extending the reka-ui prop types (for example `PrimitiveProps`), which are imported
from `node_modules`.

Jest runs the `.vue` files through `@vue/vue3-jest`. As noted in the comment of `Button.vue`, the SFC compiler cannot
resolve props typed that way in this setup, so the components do not compile in tests.

## Options

1. **Declare the props in each component** (the few we use: `as`, `asChild`, `variant`, `value`, `class`...).
   - Works in Jest with no extra tooling.
   - The props are duplicated, so they can drift from the reka-ui ones after an upgrade.
2. **Keep the shadcn-vue typing and change the test setup** (another Vue transformer, or Vitest).
   - No duplicated props.
   - Reopens the Jest choice (made on purpose, see PR #18) and costs a migration with no user-facing value in v2.

## Decision

Option 1. A component only declares the props the mockups need, not the whole reka-ui surface.

## Consequences

- A reka-ui upgrade can add or rename a prop that we do not forward: the component tests and `vue-tsc` are the
  safety net.
- The Nuxt and React ports should not copy this workaround blindly. Nuxt can use Vitest, where the original typing
  works, and React has no SFC compiler at all: check there before reusing it.
- This decision is worth revisiting if the test runner changes.
