<template>
  <div class="flex flex-col h-screen">
    <AppHeader />
    <main class="flex-1 min-h-0 overflow-auto">
      <slot />
    </main>
    <AppFooter />
  </div>
</template>
