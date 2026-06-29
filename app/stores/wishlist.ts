export const useWishlist = defineStore('wishlist', () => {
  const slugs = ref<string[]>([])

  const count = computed(() => slugs.value.length)
  const has = (slug: string) => slugs.value.includes(slug)

  function toggle(slug: string) {
    if (has(slug)) slugs.value = slugs.value.filter((s) => s !== slug)
    else slugs.value = [...slugs.value, slug]
  }

  return { slugs, count, has, toggle }
})
