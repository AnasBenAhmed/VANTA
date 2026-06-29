<script setup lang="ts">
import { products } from '~/data/products'

const wishlist = useWishlist()
const items = computed(() => products.filter((p) => wishlist.slugs.includes(p.slug)))
useHead({ title: 'Wishlist — VANTA' })
</script>

<template>
  <div class="u-container pt-10 md:pt-14 pb-24">
    <div class="mb-10">
      <p class="u-eyebrow mb-2">Saved</p>
      <h1 class="font-serif text-4xl md:text-5xl">Wishlist</h1>
    </div>

    <ClientOnly>
      <ProductGrid v-if="items.length" :products="items" />
      <div v-else class="py-24 text-center border-y border-line">
        <p class="font-serif text-3xl mb-3">No saved pieces yet</p>
        <p class="text-sm text-muted mb-8">Tap the heart on anything you love.</p>
        <NuxtLink to="/shop" class="u-btn">Explore the collection</NuxtLink>
      </div>

      <template #fallback>
        <div class="py-24 text-center text-muted text-sm">Loading…</div>
      </template>
    </ClientOnly>
  </div>
</template>
