<script setup lang="ts">
import type { CartItem } from '~/types'

const cart = useCart()
const router = useRouter()
useHead({ title: 'Checkout — VANTA' })

const steps = ['Information', 'Delivery', 'Payment'] as const
const step = ref(1)

// ── Form state ──────────────────────────────────────────────
const form = reactive({
  email: '', firstName: '', lastName: '',
  address: '', city: '', zip: '', country: 'United States',
})
const delivery = ref<'standard' | 'express'>('standard')
const payment = reactive({ name: '', number: '', exp: '', cvc: '' })

// ── Promo ───────────────────────────────────────────────────
const promoInput = ref('')
const promoError = ref('')
const appliedPromo = ref<{ code: string; pct: number } | null>(null)
const PROMOS: Record<string, number> = { WELCOME10: 0.1, VANTA20: 0.2 }

function applyPromo() {
  const code = promoInput.value.trim().toUpperCase()
  if (PROMOS[code]) {
    appliedPromo.value = { code, pct: PROMOS[code] }
    promoError.value = ''
  } else {
    appliedPromo.value = null
    promoError.value = 'That code isn’t valid.'
  }
}

// ── Totals ──────────────────────────────────────────────────
const deliveryCost = computed(() => {
  if (delivery.value === 'express') return 30
  return cart.subtotal >= 300 ? 0 : 20
})
const discount = computed(() => (appliedPromo.value ? Math.round(cart.subtotal * appliedPromo.value.pct) : 0))
const total = computed(() => Math.max(0, cart.subtotal - discount.value) + deliveryCost.value)

// ── Validation ──────────────────────────────────────────────
const step1Valid = computed(() =>
  /\S+@\S+\.\S+/.test(form.email) && form.firstName && form.lastName &&
  form.address && form.city && form.zip,
)
const step3Valid = computed(() =>
  payment.name && payment.number.replace(/\s/g, '').length >= 15 && payment.exp && payment.cvc.length >= 3,
)

function next() {
  if (step.value === 1 && !step1Valid.value) return
  step.value = Math.min(3, step.value + 1)
  if (import.meta.client) window.scrollTo({ top: 0, behavior: 'smooth' })
}
function back() { step.value = Math.max(1, step.value - 1) }

// ── Place order ─────────────────────────────────────────────
const placed = ref(false)
const order = ref<{ number: string; items: CartItem[]; total: number; email: string } | null>(null)

function placeOrder() {
  if (!step3Valid.value) return
  order.value = {
    number: 'VN-' + Math.random().toString(36).slice(2, 8).toUpperCase(),
    items: cart.items.map((i) => ({ ...i })),
    total: total.value,
    email: form.email,
  }
  placed.value = true
  cart.clear()
  if (import.meta.client) window.scrollTo({ top: 0, behavior: 'smooth' })
}

const inputClass =
  'w-full bg-elevated border border-line px-4 py-3 text-sm text-fg placeholder:text-faint outline-none focus:border-gold/60 transition-colors'
</script>

<template>
  <div class="u-container pt-10 md:pt-14 pb-24">
    <ClientOnly>
      <!-- ── Confirmation ───────────────────────────────────── -->
      <div v-if="placed && order" class="max-w-xl mx-auto text-center py-12">
        <div class="w-16 h-16 mx-auto mb-7 rounded-full border border-gold grid place-items-center text-gold">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="m5 12 4.5 4.5L19 7"/></svg>
        </div>
        <p class="u-eyebrow mb-3 text-gold">Order Confirmed</p>
        <h1 class="font-serif text-4xl mb-4">Thank you.</h1>
        <p class="text-sm text-muted mb-1">Your order <span class="text-fg">{{ order.number }}</span> is confirmed.</p>
        <p class="text-sm text-muted mb-8">A receipt is on its way to {{ order.email }}.</p>

        <div class="border border-line text-left p-6 mb-8">
          <div v-for="item in order.items" :key="`${item.slug}${item.size}${item.color}`" class="flex gap-4 py-3 border-b border-line last:border-0">
            <img :src="item.image" :alt="item.name" class="w-14 h-18 object-cover bg-surface" />
            <div class="flex-1">
              <p class="font-serif text-sm">{{ item.name }}</p>
              <p class="text-[0.7rem] uppercase tracking-[0.14em] text-muted mt-0.5">{{ item.color }} · {{ item.size }} · Qty {{ item.qty }}</p>
            </div>
            <p class="text-sm">{{ money(item.price * item.qty) }}</p>
          </div>
          <div class="flex justify-between pt-4 text-base"><span>Total Paid</span><span>{{ money(order.total) }}</span></div>
        </div>
        <NuxtLink to="/shop" class="u-btn">Continue Shopping</NuxtLink>
      </div>

      <!-- ── Empty cart guard ───────────────────────────────── -->
      <div v-else-if="!cart.items.length" class="py-24 text-center border-y border-line">
        <p class="font-serif text-3xl mb-3">Nothing to check out</p>
        <p class="text-sm text-muted mb-8">Your cart is empty.</p>
        <NuxtLink to="/shop" class="u-btn">Shop the collection</NuxtLink>
      </div>

      <!-- ── Checkout flow ──────────────────────────────────── -->
      <div v-else class="grid lg:grid-cols-[1fr_380px] gap-12">
        <div>
          <!-- Stepper -->
          <ol class="flex items-center gap-3 mb-10 text-[0.72rem] uppercase tracking-[0.14em]">
            <li v-for="(s, i) in steps" :key="s" class="flex items-center gap-3">
              <span :class="step >= i + 1 ? 'text-gold' : 'text-faint'">{{ String(i + 1).padStart(2, '0') }} {{ s }}</span>
              <span v-if="i < steps.length - 1" class="w-8 h-px" :class="step > i + 1 ? 'bg-gold' : 'bg-line'" />
            </li>
          </ol>

          <!-- Step 1: Information -->
          <section v-show="step === 1">
            <h2 class="font-serif text-2xl mb-6">Contact & Shipping</h2>
            <div class="space-y-4">
              <input v-model="form.email" :class="inputClass" type="email" placeholder="Email address" />
              <div class="grid grid-cols-2 gap-4">
                <input v-model="form.firstName" :class="inputClass" placeholder="First name" />
                <input v-model="form.lastName" :class="inputClass" placeholder="Last name" />
              </div>
              <input v-model="form.address" :class="inputClass" placeholder="Address" />
              <div class="grid grid-cols-2 gap-4">
                <input v-model="form.city" :class="inputClass" placeholder="City" />
                <input v-model="form.zip" :class="inputClass" placeholder="Postal code" />
              </div>
              <input v-model="form.country" :class="inputClass" placeholder="Country" />
            </div>
            <div class="flex items-center justify-between mt-8">
              <NuxtLink to="/cart" class="text-[0.72rem] uppercase tracking-[0.16em] text-muted hover:text-fg">← Back to cart</NuxtLink>
              <button class="u-btn-solid" :disabled="!step1Valid" @click="next">Continue to delivery</button>
            </div>
          </section>

          <!-- Step 2: Delivery -->
          <section v-show="step === 2">
            <h2 class="font-serif text-2xl mb-6">Delivery</h2>
            <div class="space-y-3">
              <label class="flex items-center justify-between border p-4 cursor-pointer transition-colors" :class="delivery === 'standard' ? 'border-gold' : 'border-line hover:border-fg/40'">
                <span class="flex items-center gap-3">
                  <span class="w-4 h-4 rounded-full border grid place-items-center" :class="delivery === 'standard' ? 'border-gold' : 'border-muted'"><span v-if="delivery === 'standard'" class="w-2 h-2 rounded-full bg-gold" /></span>
                  <span><span class="text-sm block">Standard</span><span class="text-xs text-muted">4–6 business days</span></span>
                </span>
                <input v-model="delivery" type="radio" value="standard" class="sr-only" />
                <span class="text-sm">{{ cart.subtotal >= 300 ? 'Free' : money(20) }}</span>
              </label>
              <label class="flex items-center justify-between border p-4 cursor-pointer transition-colors" :class="delivery === 'express' ? 'border-gold' : 'border-line hover:border-fg/40'">
                <span class="flex items-center gap-3">
                  <span class="w-4 h-4 rounded-full border grid place-items-center" :class="delivery === 'express' ? 'border-gold' : 'border-muted'"><span v-if="delivery === 'express'" class="w-2 h-2 rounded-full bg-gold" /></span>
                  <span><span class="text-sm block">Express</span><span class="text-xs text-muted">1–2 business days</span></span>
                </span>
                <input v-model="delivery" type="radio" value="express" class="sr-only" />
                <span class="text-sm">{{ money(30) }}</span>
              </label>
            </div>

            <!-- Promo -->
            <div class="mt-8">
              <p class="text-[0.7rem] uppercase tracking-[0.16em] text-muted mb-2">Promo code</p>
              <div class="flex gap-3">
                <input v-model="promoInput" :class="inputClass" placeholder="Try WELCOME10" @keydown.enter="applyPromo" />
                <button class="u-btn shrink-0" @click="applyPromo">Apply</button>
              </div>
              <p v-if="appliedPromo" class="text-xs text-gold mt-2">Code {{ appliedPromo.code }} applied — {{ Math.round(appliedPromo.pct * 100) }}% off.</p>
              <p v-else-if="promoError" class="text-xs text-red-400 mt-2">{{ promoError }}</p>
            </div>

            <div class="flex items-center justify-between mt-8">
              <button class="text-[0.72rem] uppercase tracking-[0.16em] text-muted hover:text-fg" @click="back">← Information</button>
              <button class="u-btn-solid" @click="next">Continue to payment</button>
            </div>
          </section>

          <!-- Step 3: Payment -->
          <section v-show="step === 3">
            <h2 class="font-serif text-2xl mb-2">Payment</h2>
            <p class="text-[0.72rem] uppercase tracking-[0.14em] text-faint mb-6">Demo only — no card is charged</p>
            <div class="space-y-4">
              <input v-model="payment.name" :class="inputClass" placeholder="Name on card" />
              <input v-model="payment.number" :class="inputClass" placeholder="Card number" maxlength="19" />
              <div class="grid grid-cols-2 gap-4">
                <input v-model="payment.exp" :class="inputClass" placeholder="MM / YY" maxlength="7" />
                <input v-model="payment.cvc" :class="inputClass" placeholder="CVC" maxlength="4" />
              </div>
            </div>
            <div class="flex items-center justify-between mt-8">
              <button class="text-[0.72rem] uppercase tracking-[0.16em] text-muted hover:text-fg" @click="back">← Delivery</button>
              <button class="u-btn-solid" :disabled="!step3Valid" @click="placeOrder">Place Order · {{ money(total) }}</button>
            </div>
          </section>
        </div>

        <!-- Order summary -->
        <aside class="lg:sticky lg:top-28 h-fit border border-line p-7">
          <h2 class="text-[0.78rem] uppercase tracking-[0.2em] mb-6">Order Summary</h2>
          <div class="space-y-4 max-h-72 overflow-y-auto mb-5">
            <div v-for="item in cart.items" :key="`${item.slug}${item.size}${item.color}`" class="flex gap-3">
              <div class="relative shrink-0">
                <img :src="item.image" :alt="item.name" class="w-14 h-18 object-cover bg-surface" />
                <span class="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-elevated border border-line grid place-items-center text-[10px]">{{ item.qty }}</span>
              </div>
              <div class="flex-1 min-w-0">
                <p class="font-serif text-sm truncate">{{ item.name }}</p>
                <p class="text-[0.68rem] uppercase tracking-[0.12em] text-muted">{{ item.color }} · {{ item.size }}</p>
              </div>
              <p class="text-sm">{{ money(item.price * item.qty) }}</p>
            </div>
          </div>
          <dl class="space-y-2.5 text-sm border-t border-line pt-5">
            <div class="flex justify-between"><dt class="text-muted">Subtotal</dt><dd>{{ money(cart.subtotal) }}</dd></div>
            <div v-if="discount" class="flex justify-between text-gold"><dt>Discount</dt><dd>−{{ money(discount) }}</dd></div>
            <div class="flex justify-between"><dt class="text-muted">Delivery</dt><dd>{{ deliveryCost === 0 ? 'Free' : money(deliveryCost) }}</dd></div>
          </dl>
          <div class="flex justify-between border-t border-line mt-5 pt-5 text-base">
            <span>Total</span><span>{{ money(total) }}</span>
          </div>
        </aside>
      </div>

      <template #fallback>
        <div class="py-24 text-center text-muted text-sm">Preparing checkout…</div>
      </template>
    </ClientOnly>
  </div>
</template>
