<script setup lang="ts">
import { products, categories } from '~/data/products'

const featured = computed(() => products.filter((p) => p.featured).slice(0, 6))
const newIn = computed(() => products.filter((p) => p.isNew).slice(0, 3))

const heroImg = 'https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=2000&q=80&auto=format&fit=crop'
const editorialImg = 'https://images.unsplash.com/photo-1633972767447-5098f0322a45?w=1400&q=80&auto=format&fit=crop'

const tileCats = ['outerwear', 'knitwear', 'footwear'] as const
const tileImg: Record<string, string> = {
  outerwear: 'https://images.unsplash.com/photo-1619603364904-c0498317e145?w=1000&q=80&auto=format&fit=crop',
  knitwear: 'https://images.unsplash.com/photo-1574201635302-388dd92a4c3f?w=1000&q=80&auto=format&fit=crop',
  footwear: 'https://images.unsplash.com/photo-1603796847227-9183fd69e884?w=1000&q=80&auto=format&fit=crop',
}
const catLabel = (id: string) => categories.find((c) => c.id === id)?.label ?? id

useHead({ title: 'VANTA — Modern Luxury' })
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="relative h-[88vh] min-h-[560px] -mt-16 md:-mt-20 flex items-end">
      <img :src="heroImg" alt="" class="absolute inset-0 w-full h-full object-cover" />
      <div class="absolute inset-0 bg-vanta/40" />
      <div class="absolute inset-0 bg-gradient-to-t from-vanta via-vanta/65 to-transparent" />
      <div class="relative u-container pb-20 md:pb-28">
        <p class="u-eyebrow text-gold mb-5">AW26 — The Shadow Collection</p>
        <h1 class="font-serif text-5xl md:text-8xl leading-[0.95] max-w-4xl">Dressed in restraint.</h1>
        <p class="text-muted max-w-md mt-6 leading-relaxed">Considered pieces in a near-black palette — built from the finest mills, made to be worn for years, not seasons.</p>
        <NuxtLink to="/shop" class="u-btn mt-9">Shop the collection</NuxtLink>
      </div>
    </section>

    <!-- Featured -->
    <section class="u-container py-20 md:py-28">
      <div class="flex items-end justify-between mb-12">
        <div>
          <p class="u-eyebrow mb-2">Selected</p>
          <h2 class="font-serif text-3xl md:text-4xl">Featured Pieces</h2>
        </div>
        <NuxtLink to="/shop" class="u-link text-[0.72rem] uppercase tracking-[0.18em] text-muted hidden md:inline">View all</NuxtLink>
      </div>
      <ProductGrid :products="featured" />
    </section>

    <!-- Category tiles -->
    <section class="u-container pb-20 md:pb-28">
      <div class="grid md:grid-cols-3 gap-4 md:gap-6">
        <NuxtLink
          v-for="cat in tileCats"
          :key="cat"
          v-reveal
          :to="`/shop?category=${cat}`"
          class="group relative overflow-hidden aspect-[4/5]"
        >
          <img :src="tileImg[cat]" :alt="catLabel(cat)" class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
          <div class="absolute inset-0 bg-gradient-to-t from-vanta/85 to-transparent" />
          <div class="absolute bottom-0 left-0 p-6">
            <h3 class="font-serif text-2xl">{{ catLabel(cat) }}</h3>
            <span class="u-eyebrow text-gold">Shop now →</span>
          </div>
        </NuxtLink>
      </div>
    </section>

    <!-- Editorial band -->
    <section class="relative py-24 md:py-36 my-4 overflow-hidden">
      <img :src="editorialImg" alt="" class="absolute inset-0 w-full h-full object-cover opacity-30" />
      <div class="absolute inset-0 bg-vanta/50" />
      <div class="relative u-container text-center max-w-2xl mx-auto" v-reveal>
        <p class="u-eyebrow mb-5 text-gold">The VANTA Ethos</p>
        <p class="font-serif text-2xl md:text-4xl leading-snug">“True luxury is quiet. It is the cut you feel before you see, the cloth that outlasts the trend.”</p>
      </div>
    </section>

    <!-- New in -->
    <section class="u-container py-20 md:py-28">
      <div class="flex items-end justify-between mb-12">
        <div>
          <p class="u-eyebrow mb-2">Just Landed</p>
          <h2 class="font-serif text-3xl md:text-4xl">New In</h2>
        </div>
        <NuxtLink to="/shop?filter=new" class="u-link text-[0.72rem] uppercase tracking-[0.18em] text-muted hidden md:inline">View all</NuxtLink>
      </div>
      <ProductGrid :products="newIn" />
    </section>
  </div>
</template>
