<script setup lang="ts">
const cart = useCart()
const SHIPPING_THRESHOLD = 300
const shipping = computed(() => (cart.subtotal >= SHIPPING_THRESHOLD || cart.subtotal === 0 ? 0 : 20))
const total = computed(() => cart.subtotal + shipping.value)
useHead({ title: 'Cart — VANTA' })
</script>

<template>
  <div class="u-container pt-10 md:pt-14 pb-24">
    <h1 class="font-serif text-4xl md:text-5xl mb-10">Your Cart</h1>

    <ClientOnly>
      <div v-if="cart.items.length" class="grid lg:grid-cols-[1fr_360px] gap-12">
        <!-- Items -->
        <div class="divide-y divide-line border-y border-line">
          <div v-for="item in cart.items" :key="`${item.slug}${item.size}${item.color}`" class="flex gap-5 py-6">
            <NuxtLink :to="`/product/${item.slug}`" class="shrink-0">
              <img :src="item.image" :alt="item.name" class="w-24 h-32 object-cover bg-surface" />
            </NuxtLink>
            <div class="flex-1 flex flex-col">
              <div class="flex justify-between gap-3">
                <NuxtLink :to="`/product/${item.slug}`" class="font-serif text-lg hover:text-gold-soft">{{ item.name }}</NuxtLink>
                <span class="text-sm">{{ money(item.price * item.qty) }}</span>
              </div>
              <p class="text-[0.72rem] uppercase tracking-[0.14em] text-muted mt-1">{{ item.color }} · {{ item.size }}</p>
              <div class="flex items-center justify-between mt-auto pt-4">
                <div class="flex items-center border border-line">
                  <button class="w-8 h-8 grid place-items-center text-muted hover:text-fg" @click="cart.setQty(item, item.qty - 1)">−</button>
                  <span class="w-8 text-center text-sm">{{ item.qty }}</span>
                  <button class="w-8 h-8 grid place-items-center text-muted hover:text-fg" @click="cart.setQty(item, item.qty + 1)">+</button>
                </div>
                <button class="text-[0.72rem] uppercase tracking-[0.14em] text-faint hover:text-fg" @click="cart.remove(item)">Remove</button>
              </div>
            </div>
          </div>
        </div>

        <!-- Summary -->
        <aside class="lg:sticky lg:top-28 h-fit border border-line p-7">
          <h2 class="text-[0.78rem] uppercase tracking-[0.2em] mb-6">Order Summary</h2>
          <dl class="space-y-3 text-sm">
            <div class="flex justify-between"><dt class="text-muted">Subtotal</dt><dd>{{ money(cart.subtotal) }}</dd></div>
            <div class="flex justify-between"><dt class="text-muted">Shipping</dt><dd>{{ shipping === 0 ? 'Free' : money(shipping) }}</dd></div>
            <div v-if="shipping > 0" class="text-[0.72rem] text-faint">Free shipping on orders over {{ money(SHIPPING_THRESHOLD) }}.</div>
          </dl>
          <div class="flex justify-between border-t border-line mt-5 pt-5 text-base">
            <span>Total</span><span>{{ money(total) }}</span>
          </div>
          <NuxtLink to="/checkout" class="u-btn-solid w-full mt-6">Proceed to Checkout</NuxtLink>
          <NuxtLink to="/shop" class="block text-center text-[0.72rem] uppercase tracking-[0.18em] text-muted hover:text-fg mt-4">Continue shopping</NuxtLink>
        </aside>
      </div>

      <!-- Empty -->
      <div v-else class="py-24 text-center border-y border-line">
        <p class="font-serif text-3xl mb-3">Your cart is empty</p>
        <p class="text-sm text-muted mb-8">Find something worth keeping.</p>
        <NuxtLink to="/shop" class="u-btn">Shop the collection</NuxtLink>
      </div>

      <template #fallback>
        <div class="py-24 text-center text-muted text-sm">Loading your cart…</div>
      </template>
    </ClientOnly>
  </div>
</template>
