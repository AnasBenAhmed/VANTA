import type { CartItem } from '~/types'

// Hydrate cart + wishlist from localStorage on the client, then keep them in sync.
// Client-only so static prerendering never touches localStorage.
export default defineNuxtPlugin(() => {
  const cart = useCart()
  const wishlist = useWishlist()

  try {
    const c = localStorage.getItem('vanta:cart')
    if (c) cart.items = JSON.parse(c) as CartItem[]
    const w = localStorage.getItem('vanta:wishlist')
    if (w) wishlist.slugs = JSON.parse(w) as string[]
  } catch {
    /* corrupt storage — ignore and start fresh */
  }

  watch(
    () => cart.items,
    (v) => localStorage.setItem('vanta:cart', JSON.stringify(v)),
    { deep: true },
  )
  watch(
    () => wishlist.slugs,
    (v) => localStorage.setItem('vanta:wishlist', JSON.stringify(v)),
    { deep: true },
  )
})
