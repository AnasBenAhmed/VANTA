<script setup lang="ts">
const cart = useCart()
const router = useRouter()

watch(() => cart.isOpen, (open) => {
  if (import.meta.client) document.body.style.overflow = open ? 'hidden' : ''
})
onBeforeUnmount(() => { if (import.meta.client) document.body.style.overflow = '' })

function goCheckout() {
  cart.close()
  router.push('/checkout')
}
function goCart() {
  cart.close()
  router.push('/cart')
}
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="cart.isOpen" class="fixed inset-0 z-50 bg-black/60" @click="cart.close()" />
    </Transition>

    <Transition name="slide">
      <aside
        v-if="cart.isOpen"
        class="fixed top-0 right-0 z-50 h-full w-full max-w-md bg-vanta border-l border-line flex flex-col"
      >
        <header class="flex items-center justify-between px-6 h-16 border-b border-line shrink-0">
          <h2 class="text-[0.78rem] uppercase tracking-[0.2em]">Cart <span class="text-muted">({{ cart.count }})</span></h2>
          <button aria-label="Close" class="text-muted hover:text-fg" @click="cart.close()">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M6 6l12 12M18 6L6 18"/></svg>
          </button>
        </header>

        <!-- Empty -->
        <div v-if="!cart.items.length" class="flex-1 grid place-items-center text-center px-6">
          <div>
            <p class="font-serif text-2xl mb-2">Your cart is empty</p>
            <p class="text-sm text-muted mb-6">Considered pieces are waiting.</p>
            <button class="u-btn" @click="goCart(); router.push('/shop')">Shop the collection</button>
          </div>
        </div>

        <!-- Items -->
        <div v-else class="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          <div v-for="item in cart.items" :key="`${item.slug}${item.size}${item.color}`" class="flex gap-4">
            <NuxtLink :to="`/product/${item.slug}`" class="shrink-0" @click="cart.close()">
              <img :src="item.image" :alt="item.name" class="w-20 h-26 object-cover bg-surface" />
            </NuxtLink>
            <div class="flex-1 min-w-0">
              <div class="flex justify-between gap-2">
                <NuxtLink :to="`/product/${item.slug}`" class="font-serif text-sm leading-snug hover:text-gold-soft" @click="cart.close()">{{ item.name }}</NuxtLink>
                <button class="text-muted hover:text-fg shrink-0" aria-label="Remove" @click="cart.remove(item)">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M6 6l12 12M18 6L6 18"/></svg>
                </button>
              </div>
              <p class="text-[0.7rem] uppercase tracking-[0.14em] text-muted mt-1">{{ item.color }} · {{ item.size }}</p>
              <div class="flex items-center justify-between mt-3">
                <div class="flex items-center border border-line">
                  <button class="w-7 h-7 grid place-items-center text-muted hover:text-fg" @click="cart.setQty(item, item.qty - 1)">−</button>
                  <span class="w-7 text-center text-xs">{{ item.qty }}</span>
                  <button class="w-7 h-7 grid place-items-center text-muted hover:text-fg" @click="cart.setQty(item, item.qty + 1)">+</button>
                </div>
                <span class="text-sm">{{ money(item.price * item.qty) }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Footer -->
        <footer v-if="cart.items.length" class="border-t border-line px-6 py-5 shrink-0 space-y-4">
          <div class="flex justify-between text-sm">
            <span class="text-muted uppercase tracking-[0.14em] text-[0.72rem]">Subtotal</span>
            <span>{{ money(cart.subtotal) }}</span>
          </div>
          <p class="text-[0.7rem] text-faint">Shipping & taxes calculated at checkout.</p>
          <button class="u-btn-solid w-full" @click="goCheckout">Checkout</button>
          <button class="w-full text-[0.72rem] uppercase tracking-[0.2em] text-muted hover:text-fg" @click="goCart">View Cart</button>
        </footer>
      </aside>
    </Transition>
  </Teleport>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
.slide-enter-active, .slide-leave-active { transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1); }
.slide-enter-from, .slide-leave-to { transform: translateX(100%); }
.h-26 { height: 6.5rem; }
</style>
