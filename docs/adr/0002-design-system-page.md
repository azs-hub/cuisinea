# 0002. A public /design-system page that reads its values from the stylesheet

Status: accepted (2026-12-20)

## Context

The design tokens live in the `@theme` block of `src/assets/main.css`, and the ui components in
`src/components/ui/`. Nothing shows them together, and nothing stops a list of tokens written elsewhere (in a doc, in a
test) from drifting away from the stylesheet. The block and the components are copied to the Nuxt and Next ports, so the
page has to be portable too. Storybook was left out of v2.

## Options

Three decisions, each with two options.

1. **Who holds the token values?**
   - A. `main.css` only. A TS file lists the token names, their group and their role, and the page reads the values
     from the browser (`getComputedStyle`, after mount).
   - B. A TS file holds names and values, and the CSS is checked against it.
   - A keeps one copy of each value. B is a second copy that a test has to police, and the ports copy `@theme`, not the TS file.
2. **Who can open the page?**
   - A. Public route `/design-system`, loaded on demand, not linked from the NavBar.
   - B. Dev only (`import.meta.env.DEV`).
   - A makes the design system visible in the portfolio and costs nothing to visitors who do not open it. B leaves nothing to maintain in production, but nobody sees it.
3. **What happens to a token that no class uses?**
   - A. `@theme static`: Tailwind 4 writes every token to the built CSS.
   - B. Leave `@theme` as it is and accept that some tokens are missing in production.
   - Measured on the first build: `--color-tint-lilac`, `--color-tint-mint`, `--color-tint-sand`, `--color-tint-butter` and
     `--shadow-hard-sm` were not in the built CSS, because Tailwind 4 drops the tokens no class uses. The page would
     have shown an empty preview and "not available" for them.

## Decision

1. A. `src/modules/design-system/tokens.ts` is pure data (names, groups, roles, contrast pairs). A test reads `@theme`
   from `main.css` and fails when a name exists on one side only, in either direction.
2. A. The route is public and lazy.
3. A. `@theme static`, guarded by a test, because the failure is silent (no error, only empty cells in production).

## Consequences

- Adding a token to `@theme` fails the test until it is documented in `tokens.ts`, and the other way round.
- The variants of Button and Badge are documented in `variants.ts` as records keyed by the variant types of the
  components, so `vue-tsc` fails when a variant is added or removed without a line here. This is checked at compile
  time, not at runtime.
- `src/lib/__tests__/theme-tokens.spec.ts` still holds its own hand-written list (`roleTokens`). It is a second copy of
  names that this test now covers: to remove in a later PR.
- The page reads `document` only in `onMounted`, so the Nuxt port can render it on the server. In the first render the
  values are "not available", then filled in on the client.
- `<main>` is used by this page only. Where the landmark belongs (App or each view) is a question for the
  accessibility audit card.
- The contrast ratios are computed on the values read in the browser, for the pairs listed in `tokens.ts` only. A
  pair that is used in the app but not listed is not checked.
