<script setup lang="ts">
import type { Product } from '~/types'

const props = defineProps<{ product: Product }>()

const wishlist = useWishlist()
const quickView = useQuickView()

const hover = ref(false)
const secondImage = computed(() => props.product.images[1])
const shown = computed(() =>
  hover.value && secondImage.value ? secondImage.value : props.product.images[0],
)
</script>

<template>
  <div class="group relative" @mouseenter="hover = true" @mouseleave="hover = false">
    <NuxtLink :to="`/product/${product.slug}`" class="block">
      <!-- Image -->
      <div class="relative overflow-hidden bg-surface aspect-[3/4]">
        <img
          :src="shown"
          :alt="product.name"
          loading="lazy"
          class="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.04]"
        />

        <span v-if="product.isNew" class="absolute top-3 left-3 text-[0.6rem] uppercase tracking-[0.2em] bg-vanta/80 backdrop-blur px-2.5 py-1 text-gold">New</span>

        <!-- Quick view -->
        <button
          class="absolute inset-x-3 bottom-3 py-3 text-[0.68rem] uppercase tracking-[0.2em] bg-vanta/85 backdrop-blur text-fg opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 hover:bg-gold hover:text-black"
          @click.prevent.stop="quickView.open(product.slug)"
        >
          Quick View
        </button>
      </div>
    </NuxtLink>

    <!-- Wishlist -->
    <button
      class="absolute top-3 right-3 p-1.5 transition-colors"
      :class="wishlist.has(product.slug) ? 'text-gold' : 'text-fg/70 hover:text-fg'"
      :aria-label="wishlist.has(product.slug) ? 'Remove from wishlist' : 'Add to wishlist'"
      @click.prevent.stop="wishlist.toggle(product.slug)"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" :fill="wishlist.has(product.slug) ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="1.4">
        <path d="M12 21s-7.5-4.6-9.7-9C.7 8.5 2.3 5 5.6 5c2 0 3.3 1.2 4.4 2.6C11 6.2 12.4 5 14.4 5c3.3 0 4.9 3.5 3.3 7C19.5 16.4 12 21 12 21Z"/>
      </svg>
    </button>

    <!-- Info -->
    <div class="pt-4 flex items-start justify-between gap-3">
      <div class="min-w-0">
        <NuxtLink :to="`/product/${product.slug}`" class="block font-serif text-[0.98rem] leading-snug truncate hover:text-gold-soft transition-colors">{{ product.name }}</NuxtLink>
        <p class="text-[0.7rem] uppercase tracking-[0.16em] text-muted mt-1">{{ product.category }}</p>
      </div>
      <p class="text-sm text-fg whitespace-nowrap pt-0.5">{{ money(product.price) }}</p>
    </div>
  </div>
</template>
