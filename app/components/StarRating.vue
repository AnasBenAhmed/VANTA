<script setup lang="ts">
const props = withDefaults(defineProps<{ value: number; size?: number }>(), { size: 13 })
const pct = computed(() => `${(props.value / 5) * 100}%`)
</script>

<template>
  <span class="inline-flex items-center" :style="{ fontSize: `${size}px` }" :aria-label="`${value} out of 5`">
    <span class="relative leading-none tracking-[2px]">
      <span class="text-faint">★★★★★</span>
      <span class="absolute inset-0 overflow-hidden text-gold" :style="{ width: pct }">★★★★★</span>
    </span>
  </span>
</template>
