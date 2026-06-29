<template>
  <div class="min-h-screen bg-vanta text-fg flex flex-col">
    <AppHeader />
    <main class="flex-1">
      <slot />
    </main>
    <AppFooter />

    <!-- Global overlays -->
    <CartDrawer />
    <QuickView />
  </div>
</template>
