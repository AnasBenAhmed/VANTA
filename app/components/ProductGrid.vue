<script setup lang="ts">
import type { Product } from '~/types'
defineProps<{ products: Product[] }>()
</script>

<template>
  <div class="grid grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-12 md:gap-x-8 md:gap-y-16">
    <div v-for="(p, i) in products" :key="p.slug" v-reveal="{ delay: (i % 3) * 70 }">
      <ProductCard :product="p" />
    </div>
  </div>
</template>
