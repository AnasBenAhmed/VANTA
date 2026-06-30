import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useWishlist } from '~/stores/wishlist'

beforeEach(() => {
  setActivePinia(createPinia())
})

describe('wishlist store', () => {
  it('starts empty', () => {
    const wl = useWishlist()
    expect(wl.count).toBe(0)
    expect(wl.has('onyx-overcoat')).toBe(false)
  })

  it('toggles a slug on and off', () => {
    const wl = useWishlist()
    wl.toggle('onyx-overcoat')
    expect(wl.has('onyx-overcoat')).toBe(true)
    expect(wl.count).toBe(1)
    wl.toggle('onyx-overcoat')
    expect(wl.has('onyx-overcoat')).toBe(false)
    expect(wl.count).toBe(0)
  })

  it('tracks multiple items independently', () => {
    const wl = useWishlist()
    wl.toggle('overcoat')
    wl.toggle('scarf')
    expect(wl.count).toBe(2)
    wl.toggle('overcoat')
    expect(wl.has('overcoat')).toBe(false)
    expect(wl.has('scarf')).toBe(true)
    expect(wl.count).toBe(1)
  })

  it('does not add the same slug twice', () => {
    const wl = useWishlist()
    wl.toggle('scarf')
    wl.toggle('scarf') // off
    wl.toggle('scarf') // on again
    expect(wl.count).toBe(1)
    expect(wl.slugs).toEqual(['scarf'])
  })
})
