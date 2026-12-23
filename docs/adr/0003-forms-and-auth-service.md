# 0003. Forms with vee-validate + zod, auth behind a service interface

## Context

Login and Register leave PrimeVue Forms. The app will be ported to Nuxt and Next.js, and MSW will
later replace the hand-written mock.

## Options

1. vee-validate + zod: field state, validation timing and submission are handled by the library.
2. zod + a home-made composable: no dependency, but those edge cases are ours to write.

## Choice

Option 1. The schemas (`modules/auth/schemas.ts`) and the `AuthService` interface are plain
TypeScript; only the views know vee-validate. The dependency goes view → store → service.

## Consequences

- A React or Next port keeps the schemas and the service, and replaces the form library.
- `@vee-validate/zod` supports zod 3 only: moving to zod 4 has to wait for it or drop the adapter.
- The mock keeps registered accounts in memory: after a reload they cannot log in again (the
  current session survives). Persistence belongs to the data layer card.
