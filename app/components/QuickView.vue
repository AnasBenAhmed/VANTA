<script setup lang="ts">
import { getProduct } from '~/data/products'

const quickView = useQuickView()
const cart = useCart()
const router = useRouter()

const product = computed(() => (quickView.slug ? getProduct(quickView.slug) : undefined))
const size = ref<string | null>(null)
const color = ref<string | null>(null)

watch(product, (p) => {
  size.value = null
  color.value = p?.colors[0]?.name ?? null
}, { immediate: true })

watch(() => quickView.slug, (open) => {
  if (import.meta.client) document.body.style.overflow = open ? 'hidden' : ''
})

function addToCart() {
  if (!product.value || !size.value || !color.value) return
  cart.add(product.value, size.value, color.value)
  quickView.close()
}
function viewFull() {
  const slug = product.value?.slug
  quickView.close()
  if (slug) router.push(`/product/${slug}`)
}
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="product" class="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm grid place-items-center p-4" @click.self="quickView.close()">
        <div class="relative w-full max-w-3xl bg-vanta border border-line grid md:grid-cols-2 max-h-[88vh] overflow-hidden">
          <button class="absolute top-3 right-3 z-10 p-1.5 text-muted hover:text-fg" aria-label="Close" @click="quickView.close()">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M6 6l12 12M18 6L6 18"/></svg>
          </button>

          <div class="bg-surface aspect-[3/4] md:aspect-auto">
            <img :src="product.images[0]" :alt="product.name" class="w-full h-full object-cover" />
          </div>

          <div class="p-7 md:p-9 overflow-y-auto">
            <p class="u-eyebrow mb-2">{{ product.category }}</p>
            <h2 class="font-serif text-2xl md:text-3xl mb-2">{{ product.name }}</h2>
            <div class="flex items-center gap-3 mb-4">
              <StarRating :value="product.rating" />
              <span class="text-xs text-muted">{{ product.rating }} ({{ product.reviewCount }})</span>
            </div>
            <p class="text-lg mb-5">{{ money(product.price) }}</p>
            <p class="text-sm text-muted leading-relaxed mb-6">{{ product.description }}</p>

            <!-- Color -->
            <div class="mb-5">
              <p class="text-[0.7rem] uppercase tracking-[0.16em] text-muted mb-2">Colour — {{ color }}</p>
              <div class="flex gap-2.5">
                <button
                  v-for="c in product.colors"
                  :key="c.name"
                  class="w-7 h-7 rounded-full border transition-all"
                  :class="color === c.name ? 'border-gold scale-110' : 'border-line'"
                  :style="{ backgroundColor: c.hex }"
                  :title="c.name"
                  @click="color = c.name"
                />
              </div>
            </div>

            <!-- Size -->
            <div class="mb-6">
              <p class="text-[0.7rem] uppercase tracking-[0.16em] text-muted mb-2">Size</p>
              <div class="flex flex-wrap gap-2">
                <button
                  v-for="s in product.sizes"
                  :key="s"
                  class="min-w-11 px-3 py-2 text-xs border transition-colors"
                  :class="size === s ? 'border-gold text-gold' : 'border-line text-muted hover:border-fg hover:text-fg'"
                  @click="size = s"
                >{{ s }}</button>
              </div>
            </div>

            <button class="u-btn-solid w-full mb-3" :disabled="!size" @click="addToCart">
              {{ size ? 'Add to Cart' : 'Select a size' }}
            </button>
            <button class="w-full text-[0.72rem] uppercase tracking-[0.2em] text-muted hover:text-gold" @click="viewFull">Full details →</button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
