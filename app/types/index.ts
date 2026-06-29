export type Category =
  | 'outerwear'
  | 'knitwear'
  | 'shirts'
  | 'trousers'
  | 'footwear'
  | 'accessories'

export interface ColorOption {
  name: string
  hex: string
}

export interface Review {
  author: string
  rating: number // 1–5
  date: string
  title: string
  body: string
}

export interface Product {
  slug: string
  name: string
  category: Category
  price: number
  description: string
  details: string[]
  colors: ColorOption[]
  sizes: string[]
  images: string[]
  rating: number
  reviewCount: number
  reviews: Review[]
  featured?: boolean
  isNew?: boolean
}

export interface CartItem {
  slug: string
  name: string
  price: number
  image: string
  size: string
  color: string
  qty: number
}
