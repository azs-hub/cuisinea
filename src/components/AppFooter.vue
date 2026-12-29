<template>
  <div>
    <footer class="footer">
      <div class="container mx-auto">
        <div class="flex flex-col">
          <div class="flex justify-center">
            <RouterLink to="/">
              <img
                src="@/assets/logo.jpg"
                alt="Cuisinea"
                width="150"
              />
            </RouterLink>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped lang="scss">
.footer {
  @apply my-10;
}
.footer-link {
  @apply mr-3;
}
</style>
