<script setup lang="ts">
import { categories } from '~/data/products'

const email = ref('')
const subscribed = ref(false)
function subscribe() {
  if (!email.value.trim()) return
  subscribed.value = true
  email.value = ''
}
const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-line bg-surface/40 mt-24">
    <div class="u-container py-16">
      <!-- Newsletter -->
      <div class="max-w-xl">
        <p class="u-eyebrow mb-3">The VANTA List</p>
        <h3 class="font-serif text-2xl md:text-3xl mb-4">Considered pieces, first access.</h3>
        <form class="flex items-center gap-3 border-b border-line pb-2" @submit.prevent="subscribe">
          <input
            v-model="email"
            type="email"
            placeholder="Email address"
            class="flex-1 bg-transparent outline-none text-sm text-fg placeholder:text-faint py-1.5 tracking-wide"
          />
          <button type="submit" class="text-[0.72rem] uppercase tracking-[0.2em] text-gold hover:text-gold-soft">Subscribe</button>
        </form>
        <p v-if="subscribed" class="text-xs text-gold mt-3">You're on the list. Welcome to VANTA.</p>
      </div>

      <!-- Links -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-10 mt-16 text-sm">
        <div>
          <p class="u-eyebrow mb-4">Shop</p>
          <ul class="space-y-2.5 text-muted">
            <li v-for="c in categories" :key="c.id"><NuxtLink :to="`/shop?category=${c.id}`" class="hover:text-fg transition-colors">{{ c.label }}</NuxtLink></li>
          </ul>
        </div>
        <div>
          <p class="u-eyebrow mb-4">House</p>
          <ul class="space-y-2.5 text-muted">
            <li><a href="#" class="hover:text-fg transition-colors">Our Story</a></li>
            <li><a href="#" class="hover:text-fg transition-colors">Materials</a></li>
            <li><a href="#" class="hover:text-fg transition-colors">Sustainability</a></li>
            <li><a href="#" class="hover:text-fg transition-colors">Stockists</a></li>
          </ul>
        </div>
        <div>
          <p class="u-eyebrow mb-4">Care</p>
          <ul class="space-y-2.5 text-muted">
            <li><a href="#" class="hover:text-fg transition-colors">Shipping</a></li>
            <li><a href="#" class="hover:text-fg transition-colors">Returns</a></li>
            <li><a href="#" class="hover:text-fg transition-colors">Size Guide</a></li>
            <li><a href="#" class="hover:text-fg transition-colors">Contact</a></li>
          </ul>
        </div>
        <div>
          <p class="u-eyebrow mb-4">Social</p>
          <ul class="space-y-2.5 text-muted">
            <li><a href="#" class="hover:text-fg transition-colors">Instagram</a></li>
            <li><a href="#" class="hover:text-fg transition-colors">Pinterest</a></li>
            <li><a href="#" class="hover:text-fg transition-colors">Journal</a></li>
          </ul>
        </div>
      </div>

      <!-- Wordmark + base -->
      <div class="mt-16 pt-8 border-t border-line">
        <p class="font-serif text-[16vw] md:text-[10rem] leading-[0.8] tracking-[0.06em] text-fg/[0.04] select-none pointer-events-none">VANTA</p>
        <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mt-6 text-[0.7rem] uppercase tracking-[0.15em] text-faint">
          <span>© {{ year }} VANTA — A portfolio concept by Anas Ben Ahmed</span>
          <span>Demo store · No real orders are placed</span>
        </div>
      </div>
    </div>
  </footer>
</template>
