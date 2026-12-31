# 0004 - Recipe domain in pure TypeScript

## Context

`modules/recipes/types.ts` follows the v1 data, not the v2 specs (categories mixed with tags,
three units, stored total time). The screens using it are about to be rewritten.

## Options

- A: replace the old types now and adapt screens that will be thrown away.
- B: add the new model next to the old one, and switch screen by screen.

## Decision

B. `modules/recipes/domain/` holds zod schemas and business rules. It imports zod only, so the
Nuxt and Next.js ports can copy it. `recipeInputSchema` is what a form writes; `recipeSchema`
extends it with what the data layer sets (`id`, `authorId`, dates).

Scaling returns a rounded number, `formatQuantity` turns it into text.

## Consequences

- Two `Recipe` types exist until the last old screen is rewritten, then `types.ts` is deleted.
- Steps have no `order` field: the array order is the order.
