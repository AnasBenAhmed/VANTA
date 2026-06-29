import type { CartItem, Product } from '~/types'

const lineId = (slug: string, size: string, color: string) => `${slug}__${size}__${color}`

export const useCart = defineStore('cart', () => {
  const items = ref<CartItem[]>([])
  const isOpen = ref(false)

  const count = computed(() => items.value.reduce((n, i) => n + i.qty, 0))
  const subtotal = computed(() => items.value.reduce((s, i) => s + i.price * i.qty, 0))

  function add(product: Product, size: string, color: string, qty = 1) {
    const id = lineId(product.slug, size, color)
    const existing = items.value.find((i) => lineId(i.slug, i.size, i.color) === id)
    if (existing) {
      existing.qty += qty
    } else {
      items.value.push({
        slug: product.slug,
        name: product.name,
        price: product.price,
        image: product.images[0]!,
        size,
        color,
        qty,
      })
    }
    isOpen.value = true
  }

  function setQty(item: CartItem, qty: number) {
    const found = items.value.find(
      (i) => lineId(i.slug, i.size, i.color) === lineId(item.slug, item.size, item.color),
    )
    if (!found) return
    found.qty = Math.max(1, qty)
  }

  function remove(item: CartItem) {
    const id = lineId(item.slug, item.size, item.color)
    items.value = items.value.filter((i) => lineId(i.slug, i.size, i.color) !== id)
  }

  function clear() {
    items.value = []
  }

  const open = () => (isOpen.value = true)
  const close = () => (isOpen.value = false)

  return { items, isOpen, count, subtotal, add, setQty, remove, clear, open, close }
})
