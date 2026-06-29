<script setup lang="ts">
const props = defineProps<{ error: { statusCode: number; statusMessage?: string } }>()
useHead({ title: `${props.error.statusCode} — VANTA` })
</script>

<template>
  <div class="min-h-screen bg-vanta text-fg grid place-items-center text-center px-6">
    <div>
      <p class="font-serif text-[7rem] md:text-[10rem] leading-none text-fg/[0.06] select-none">{{ error.statusCode }}</p>
      <h1 class="font-serif text-3xl md:text-4xl -mt-4 mb-3">{{ error.statusCode === 404 ? 'Page not found' : 'Something went wrong' }}</h1>
      <p class="text-sm text-muted mb-8 max-w-sm mx-auto">{{ error.statusMessage || 'The page you’re looking for has moved or no longer exists.' }}</p>
      <button class="u-btn" @click="clearError({ redirect: '/' })">Return home</button>
    </div>
  </div>
</template>
