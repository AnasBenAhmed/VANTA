<script setup lang="ts">
import { categories } from '~/data/products'

const cart = useCart()
const wishlist = useWishlist()
const route = useRoute()
const router = useRouter()

const scrolled = ref(false)
const mobileOpen = ref(false)
const searchOpen = ref(false)
const searchTerm = ref('')

const onScroll = () => (scrolled.value = window.scrollY > 12)
onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))

// Close menus on navigation
watch(() => route.fullPath, () => {
  mobileOpen.value = false
  searchOpen.value = false
})

function submitSearch() {
  const q = searchTerm.value.trim()
  searchOpen.value = false
  router.push(q ? `/shop?search=${encodeURIComponent(q)}` : '/shop')
  searchTerm.value = ''
}
</script>

<template>
  <header
    class="sticky top-0 z-40 transition-colors duration-300"
    :class="scrolled || mobileOpen ? 'bg-vanta/95 backdrop-blur border-b border-line' : 'bg-transparent border-b border-transparent'"
  >
    <div class="u-container">
      <div class="flex items-center justify-between h-16 md:h-20">
        <!-- Left: mobile toggle -->
        <button
          class="md:hidden -ml-1 p-2 text-fg"
          aria-label="Menu"
          @click="mobileOpen = !mobileOpen"
        >
          <svg v-if="!mobileOpen" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
          <svg v-else width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M6 6l12 12M18 6L6 18"/></svg>
        </button>

        <!-- Logo -->
        <NuxtLink to="/" class="font-serif text-2xl md:text-[1.7rem] tracking-[0.3em] font-semibold pl-3 md:pl-0">
          VANTA
        </NuxtLink>

        <!-- Desktop nav -->
        <nav class="hidden md:flex items-center gap-9 text-[0.72rem] uppercase tracking-[0.18em] text-muted">
          <NuxtLink to="/shop?filter=new" class="u-link">New In</NuxtLink>
          <NuxtLink
            v-for="c in categories.slice(0, 4)"
            :key="c.id"
            :to="`/shop?category=${c.id}`"
            class="u-link"
          >{{ c.label }}</NuxtLink>
        </nav>

        <!-- Right: actions -->
        <div class="flex items-center gap-4 md:gap-5 text-fg">
          <button aria-label="Search" class="hover:text-gold transition-colors" @click="searchOpen = !searchOpen">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.2-3.2"/></svg>
          </button>

          <NuxtLink to="/wishlist" aria-label="Wishlist" class="relative hover:text-gold transition-colors">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M12 21s-7.5-4.6-9.7-9C.7 8.5 2.3 5 5.6 5c2 0 3.3 1.2 4.4 2.6C11 6.2 12.4 5 14.4 5c3.3 0 4.9 3.5 3.3 7C19.5 16.4 12 21 12 21Z"/></svg>
            <ClientOnly>
              <span v-if="wishlist.count" class="absolute -top-2 -right-2.5 text-[9px] font-medium bg-gold text-black rounded-full h-4 min-w-4 px-1 grid place-items-center">{{ wishlist.count }}</span>
            </ClientOnly>
          </NuxtLink>

          <button aria-label="Cart" class="relative hover:text-gold transition-colors" @click="cart.open()">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M6 7h12l-1 13H7L6 7Z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>
            <ClientOnly>
              <span v-if="cart.count" class="absolute -top-2 -right-2.5 text-[9px] font-medium bg-gold text-black rounded-full h-4 min-w-4 px-1 grid place-items-center">{{ cart.count }}</span>
            </ClientOnly>
          </button>
        </div>
      </div>
    </div>

    <!-- Search bar -->
    <Transition name="drop">
      <div v-if="searchOpen" class="border-t border-line bg-vanta/95 backdrop-blur">
        <div class="u-container py-4">
          <form class="flex items-center gap-3" @submit.prevent="submitSearch">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" class="text-muted"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.2-3.2"/></svg>
            <input
              v-model="searchTerm"
              autofocus
              type="text"
              placeholder="Search for pieces…"
              class="flex-1 bg-transparent outline-none text-fg placeholder:text-faint text-sm tracking-wide py-1"
            />
            <button type="button" class="text-muted hover:text-fg" @click="searchOpen = false">Esc</button>
          </form>
        </div>
      </div>
    </Transition>

    <!-- Mobile menu -->
    <Transition name="drop">
      <nav v-if="mobileOpen" class="md:hidden border-t border-line bg-vanta">
        <div class="u-container py-4 flex flex-col gap-1 text-sm uppercase tracking-[0.18em]">
          <NuxtLink to="/shop?filter=new" class="py-2.5 text-muted hover:text-fg">New In</NuxtLink>
          <NuxtLink v-for="c in categories" :key="c.id" :to="`/shop?category=${c.id}`" class="py-2.5 text-muted hover:text-fg">{{ c.label }}</NuxtLink>
          <NuxtLink to="/shop" class="py-2.5 text-gold">Shop All</NuxtLink>
        </div>
      </nav>
    </Transition>
  </header>
</template>

<style scoped>
.drop-enter-active, .drop-leave-active { transition: opacity 0.25s ease, transform 0.25s ease; }
.drop-enter-from, .drop-leave-to { opacity: 0; transform: translateY(-8px); }
</style>
