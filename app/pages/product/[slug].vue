<script setup lang="ts">
import { getProduct, relatedProducts, categories } from '~/data/products'

const route = useRoute()
const cart = useCart()
const wishlist = useWishlist()

const product = computed(() => getProduct(route.params.slug as string))
if (!product.value) {
  throw createError({ statusCode: 404, statusMessage: 'Product not found', fatal: true })
}
const p = product.value!

const activeImage = ref(0)
const size = ref<string | null>(null)
const color = ref<string>(p.colors[0]!.name)
const added = ref(false)

const related = computed(() => relatedProducts(p.slug, p.category))
const catLabel = computed(() => categories.find((c) => c.id === p.category)?.label ?? p.category)

function addToCart() {
  if (!size.value) return
  cart.add(p, size.value, color.value)
  added.value = true
}

useHead({ title: `${p.name} — VANTA` })
</script>

<template>
  <div class="u-container pt-6 md:pt-10 pb-24">
    <!-- Breadcrumb -->
    <nav class="text-[0.7rem] uppercase tracking-[0.14em] text-faint mb-8 flex items-center gap-2">
      <NuxtLink to="/" class="hover:text-fg">Home</NuxtLink><span>/</span>
      <NuxtLink :to="`/shop?category=${p.category}`" class="hover:text-fg">{{ catLabel }}</NuxtLink><span>/</span>
      <span class="text-muted">{{ p.name }}</span>
    </nav>

    <div class="grid lg:grid-cols-2 gap-10 lg:gap-16">
      <!-- Gallery -->
      <div class="flex flex-col-reverse md:flex-row gap-4">
        <div v-if="p.images.length > 1" class="flex md:flex-col gap-3">
          <button
            v-for="(img, i) in p.images"
            :key="i"
            class="w-16 h-20 overflow-hidden border transition-colors"
            :class="activeImage === i ? 'border-gold' : 'border-line hover:border-fg/40'"
            @click="activeImage = i"
          >
            <img :src="img" :alt="`${p.name} ${i + 1}`" class="w-full h-full object-cover" />
          </button>
        </div>
        <div class="flex-1 bg-surface aspect-[3/4] overflow-hidden">
          <img :src="p.images[activeImage]" :alt="p.name" class="w-full h-full object-cover" />
        </div>
      </div>

      <!-- Info -->
      <div class="lg:py-2">
        <p class="u-eyebrow mb-3">{{ catLabel }}</p>
        <h1 class="font-serif text-4xl md:text-5xl leading-tight mb-4">{{ p.name }}</h1>
        <div class="flex items-center gap-3 mb-5">
          <StarRating :value="p.rating" :size="14" />
          <a href="#reviews" class="text-xs text-muted hover:text-fg">{{ p.rating }} · {{ p.reviewCount }} review{{ p.reviewCount === 1 ? '' : 's' }}</a>
        </div>
        <p class="text-2xl mb-7">{{ money(p.price) }}</p>
        <p class="text-sm text-muted leading-relaxed mb-8 max-w-md">{{ p.description }}</p>

        <!-- Colour -->
        <div class="mb-6">
          <p class="text-[0.7rem] uppercase tracking-[0.16em] text-muted mb-2.5">Colour — <span class="text-fg">{{ color }}</span></p>
          <div class="flex gap-3">
            <button
              v-for="c in p.colors"
              :key="c.name"
              class="w-8 h-8 rounded-full border transition-all"
              :class="color === c.name ? 'border-gold scale-110' : 'border-line hover:border-fg/40'"
              :style="{ backgroundColor: c.hex }"
              :title="c.name"
              @click="color = c.name"
            />
          </div>
        </div>

        <!-- Size -->
        <div class="mb-8">
          <div class="flex items-center justify-between mb-2.5">
            <p class="text-[0.7rem] uppercase tracking-[0.16em] text-muted">Size</p>
            <button class="text-[0.7rem] uppercase tracking-[0.14em] text-faint hover:text-fg">Size guide</button>
          </div>
          <div class="flex flex-wrap gap-2.5">
            <button
              v-for="s in p.sizes"
              :key="s"
              class="min-w-12 px-3.5 py-2.5 text-xs border transition-colors"
              :class="size === s ? 'border-gold text-gold' : 'border-line text-muted hover:border-fg hover:text-fg'"
              @click="size = s"
            >{{ s }}</button>
          </div>
        </div>

        <!-- Actions -->
        <div class="flex gap-3 mb-8">
          <button class="u-btn-solid flex-1" :disabled="!size" @click="addToCart">
            {{ !size ? 'Select a size' : added ? 'Added ✓' : 'Add to Cart' }}
          </button>
          <button
            class="w-14 grid place-items-center border transition-colors"
            :class="wishlist.has(p.slug) ? 'border-gold text-gold' : 'border-line text-muted hover:text-fg hover:border-fg/40'"
            :aria-label="wishlist.has(p.slug) ? 'Remove from wishlist' : 'Add to wishlist'"
            @click="wishlist.toggle(p.slug)"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" :fill="wishlist.has(p.slug) ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="1.4"><path d="M12 21s-7.5-4.6-9.7-9C.7 8.5 2.3 5 5.6 5c2 0 3.3 1.2 4.4 2.6C11 6.2 12.4 5 14.4 5c3.3 0 4.9 3.5 3.3 7C19.5 16.4 12 21 12 21Z"/></svg>
          </button>
        </div>

        <!-- Details -->
        <div class="border-t border-line pt-6">
          <p class="text-[0.7rem] uppercase tracking-[0.16em] text-muted mb-3">Details & Care</p>
          <ul class="space-y-1.5 text-sm text-muted">
            <li v-for="d in p.details" :key="d" class="flex gap-2.5"><span class="text-gold">—</span>{{ d }}</li>
          </ul>
          <div class="flex gap-8 mt-6 text-[0.72rem] uppercase tracking-[0.12em] text-faint">
            <span>Free shipping over $300</span>
            <span>30-day returns</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Reviews -->
    <section id="reviews" class="mt-24 border-t border-line pt-14">
      <div class="grid md:grid-cols-[260px_1fr] gap-10">
        <div>
          <h2 class="font-serif text-3xl mb-4">Reviews</h2>
          <div class="flex items-center gap-3 mb-1">
            <span class="text-4xl font-serif">{{ p.rating }}</span>
            <StarRating :value="p.rating" :size="16" />
          </div>
          <p class="text-sm text-muted">Based on {{ p.reviewCount }} review{{ p.reviewCount === 1 ? '' : 's' }}</p>
        </div>
        <div class="space-y-8">
          <article v-for="(r, i) in p.reviews" :key="i" class="border-b border-line pb-7 last:border-0">
            <div class="flex items-center justify-between mb-2">
              <StarRating :value="r.rating" />
              <span class="text-xs text-faint">{{ r.date }}</span>
            </div>
            <h3 class="font-serif text-lg mb-1.5">{{ r.title }}</h3>
            <p class="text-sm text-muted leading-relaxed mb-3">{{ r.body }}</p>
            <p class="text-[0.72rem] uppercase tracking-[0.14em] text-faint">{{ r.author }} · Verified Buyer</p>
          </article>
        </div>
      </div>
    </section>

    <!-- Related -->
    <section v-if="related.length" class="mt-24">
      <h2 class="font-serif text-3xl mb-10">You may also like</h2>
      <ProductGrid :products="related" />
    </section>
  </div>
</template>
