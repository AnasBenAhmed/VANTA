import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useCart } from '~/stores/cart'
import type { Product } from '~/types'

// Minimal product factory — only the fields the cart store actually reads.
const makeProduct = (overrides: Partial<Product> = {}): Product => ({
  slug: 'onyx-overcoat',
  name: 'Onyx Wool Overcoat',
  category: 'outerwear',
  price: 890,
  description: '',
  details: [],
  colors: [],
  sizes: [],
  images: ['/img/overcoat.jpg'],
  rating: 5,
  reviewCount: 0,
  reviews: [],
  ...overrides,
})

beforeEach(() => {
  setActivePinia(createPinia())
})

describe('cart store', () => {
  it('starts empty', () => {
    const cart = useCart()
    expect(cart.items).toHaveLength(0)
    expect(cart.count).toBe(0)
    expect(cart.subtotal).toBe(0)
  })

  it('adds a product as a new line', () => {
    const cart = useCart()
    cart.add(makeProduct(), 'M', 'Black')
    expect(cart.items).toHaveLength(1)
    expect(cart.count).toBe(1)
    expect(cart.items[0]!.size).toBe('M')
    expect(cart.items[0]!.color).toBe('Black')
  })

  it('merges the same product/size/colour into one line and bumps quantity', () => {
    const cart = useCart()
    cart.add(makeProduct(), 'M', 'Black')
    cart.add(makeProduct(), 'M', 'Black', 2)
    expect(cart.items).toHaveLength(1) // still one line
    expect(cart.count).toBe(3) // three units total
  })

  it('keeps different sizes or colours as separate lines', () => {
    const cart = useCart()
    cart.add(makeProduct(), 'M', 'Black')
    cart.add(makeProduct(), 'L', 'Black')
    cart.add(makeProduct(), 'M', 'Camel')
    expect(cart.items).toHaveLength(3)
    expect(cart.count).toBe(3)
  })

  it('computes subtotal from price × quantity', () => {
    const cart = useCart()
    cart.add(makeProduct({ price: 100 }), 'M', 'Black', 2)
    cart.add(makeProduct({ slug: 'scarf', price: 50 }), 'OS', 'Grey')
    expect(cart.subtotal).toBe(250) // 100*2 + 50
  })

  it('setQty updates a line and never drops below 1', () => {
    const cart = useCart()
    cart.add(makeProduct(), 'M', 'Black')
    cart.setQty(cart.items[0]!, 5)
    expect(cart.items[0]!.qty).toBe(5)
    cart.setQty(cart.items[0]!, 0)
    expect(cart.items[0]!.qty).toBe(1) // clamped to a minimum of 1
  })

  it('removes the right line', () => {
    const cart = useCart()
    cart.add(makeProduct(), 'M', 'Black')
    cart.add(makeProduct(), 'L', 'Black')
    cart.remove(cart.items[0]!)
    expect(cart.items).toHaveLength(1)
    expect(cart.items[0]!.size).toBe('L')
  })

  it('clear empties the cart', () => {
    const cart = useCart()
    cart.add(makeProduct(), 'M', 'Black')
    cart.add(makeProduct(), 'L', 'Black', 3)
    cart.clear()
    expect(cart.items).toHaveLength(0)
    expect(cart.count).toBe(0)
    expect(cart.subtotal).toBe(0)
  })

  it('opens the drawer when an item is added', () => {
    const cart = useCart()
    expect(cart.isOpen).toBe(false)
    cart.add(makeProduct(), 'M', 'Black')
    expect(cart.isOpen).toBe(true)
    cart.close()
    expect(cart.isOpen).toBe(false)
  })
})
