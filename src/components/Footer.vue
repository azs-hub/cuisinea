<template>
  <footer class="footer">
    <div class="footer__inner page-container">
      <RouterLink
        to="/"
        class="footer__logo"
        >Cuisinea</RouterLink
      >
      <p class="footer__text">A recipe manager built with Vue 3 and TypeScript.</p>
      <ul class="footer__links">
        <li><a href="#">Privacy Policy</a></li>
        <li><a href="#">Terms Conditions</a></li>
      </ul>
    </div>
  </footer>
</template>

<style scoped lang="scss">
.footer {
  @apply border-0 border-t border-solid border-line;

  &__inner {
    @apply flex flex-wrap items-center justify-between gap-4 py-8 sm:py-10 text-sm text-muted;
  }

  &__logo {
    @apply font-display font-bold text-xl text-cuisinea-600 no-underline;
  }

  &__text {
    @apply m-0;
  }

  &__links {
    @apply flex gap-4;

    a {
      @apply text-muted;
    }
  }
}
</style>
