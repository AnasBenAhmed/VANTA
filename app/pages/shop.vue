<script setup lang="ts">
import { products, categories } from '~/data/products'
import type { Product } from '~/types'

const route = useRoute()
const router = useRouter()

const activeCategory = computed(() => (route.query.category as string) || '')
const search = computed(() => (route.query.search as string) || '')
const onlyNew = computed(() => route.query.filter === 'new')
const sort = computed(() => (route.query.sort as string) || 'featured')

const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
]

const filtered = computed<Product[]>(() => {
  let list = products.slice()
  if (activeCategory.value) list = list.filter((p) => p.category === activeCategory.value)
  if (onlyNew.value) list = list.filter((p) => p.isNew)
  if (search.value) {
    const q = search.value.toLowerCase()
    list = list.filter((p) =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q),
    )
  }
  switch (sort.value) {
    case 'price-asc': list.sort((a, b) => a.price - b.price); break
    case 'price-desc': list.sort((a, b) => b.price - a.price); break
    case 'newest': list.sort((a, b) => Number(b.isNew ?? 0) - Number(a.isNew ?? 0)); break
    default: list.sort((a, b) => Number(b.featured ?? 0) - Number(a.featured ?? 0))
  }
  return list
})

function setQuery(patch: Record<string, string | undefined>) {
  const q = { ...route.query, ...patch }
  Object.keys(q).forEach((k) => { if (!q[k]) delete q[k] })
  router.push({ query: q })
}

const heading = computed(() => {
  if (onlyNew.value) return 'New In'
  if (activeCategory.value) return categories.find((c) => c.id === activeCategory.value)?.label ?? 'Shop'
  if (search.value) return `Search — “${search.value}”`
  return 'All Pieces'
})

useHead({ title: () => `${heading.value} — VANTA` })
</script>

<template>
  <div class="u-container pt-10 md:pt-14 pb-24">
    <!-- Header -->
    <div class="mb-8">
      <p class="u-eyebrow mb-2">Collection</p>
      <h1 class="font-serif text-4xl md:text-5xl">{{ heading }}</h1>
    </div>

    <!-- Filter bar -->
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-5 border-y border-line py-4 mb-12">
      <div class="flex items-center gap-2 overflow-x-auto -mx-1 px-1 text-[0.72rem] uppercase tracking-[0.14em]">
        <button
          class="shrink-0 px-3 py-1.5 border transition-colors"
          :class="!activeCategory && !onlyNew ? 'border-gold text-gold' : 'border-transparent text-muted hover:text-fg'"
          @click="setQuery({ category: undefined, filter: undefined })"
        >All</button>
        <button
          v-for="c in categories"
          :key="c.id"
          class="shrink-0 px-3 py-1.5 border transition-colors"
          :class="activeCategory === c.id ? 'border-gold text-gold' : 'border-transparent text-muted hover:text-fg'"
          @click="setQuery({ category: c.id, filter: undefined })"
        >{{ c.label }}</button>
      </div>

      <div class="flex items-center gap-3 shrink-0">
        <span class="text-xs text-faint">{{ filtered.length }} item{{ filtered.length === 1 ? '' : 's' }}</span>
        <div class="relative">
          <select
            :value="sort"
            class="appearance-none bg-elevated border border-line text-xs uppercase tracking-[0.12em] text-fg pl-3 pr-8 py-2 outline-none cursor-pointer hover:border-fg/40"
            @change="setQuery({ sort: ($event.target as HTMLSelectElement).value })"
          >
            <option v-for="o in sortOptions" :key="o.value" :value="o.value" class="bg-vanta">{{ o.label }}</option>
          </select>
          <svg class="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted pointer-events-none" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m6 9 6 6 6-6"/></svg>
        </div>
      </div>
    </div>

    <!-- Grid -->
    <ProductGrid v-if="filtered.length" :products="filtered" />
    <div v-else class="py-28 text-center">
      <p class="font-serif text-2xl mb-2">Nothing here yet</p>
      <p class="text-sm text-muted mb-6">No pieces match these filters.</p>
      <button class="u-btn" @click="setQuery({ category: undefined, filter: undefined, search: undefined })">Clear filters</button>
    </div>
  </div>
</template>
