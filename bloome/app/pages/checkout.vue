<script setup lang="ts">
import { useCartStore } from '~/stores/cart'

definePageMeta({ layout: false })

const cart = useCartStore()
const router = useRouter()

const step = ref(1)
const form = reactive({
  email: '', name: '', phone: '',
  fulfill: 'pickup', address: '', city: 'Brooklyn', zip: '',
  day: 'sat', time: '10',
  card: '', exp: '', cvc: '',
  gift: false, giftNote: '',
})

const delivery = computed(() => form.fulfill === 'delivery' ? 18 : 0)
const total = computed(() => cart.subtotal + delivery.value)

const steps = ['Contact', 'Fulfillment', 'Payment']

async function placeOrder() {
  const newId = 'BL-0' + Math.floor(4000 + Math.random() * 6000)
  cart.clear()
  await router.push(`/confirmation?order=${newId}`)
}

useSeo({
  title: 'Checkout',
  description: 'Complete your Bloomé order.',
  canonicalPath: '/checkout',
  robots: 'noindex, nofollow',
})
</script>

<template>
  <div style="background: var(--bg); min-height: 100vh">
    <AppNav />

    <main class="px-10 pt-5 pb-20 max-w-8xl mx-auto">
      <NuxtLink to="/shop" class="font-mono-design mb-8 inline-flex items-center gap-1.5" style="color: var(--ink-soft)">
        <AppIcon name="arrowLeft" :size="12" /> Continue browsing
      </NuxtLink>

      <div class="grid gap-20" style="grid-template-columns: 1.3fr 1fr">
        <!-- Form -->
        <div>
          <h1 class="font-serif font-light mb-2" style="font-size: 56px; line-height: 1">Checkout</h1>
          <div class="font-mono-design mb-10" style="color: var(--ink-mute)">
            Step 0{{ step }} of 03 · {{ steps[step - 1] }}
          </div>

          <!-- Progress bar -->
          <div class="flex gap-1 mb-12">
            <div
              v-for="(s, i) in steps"
              :key="s"
              class="flex-1 h-[3px] rounded-[2px]"
              :style="{ background: i < step ? 'var(--ink)' : 'var(--line)' }"
            />
          </div>

          <!-- Step 1: Contact -->
          <div v-if="step === 1" class="flex flex-col gap-6">
            <CheckoutField label="Email" v-model="form.email" placeholder="you@studio.com" />
            <div class="grid gap-4" style="grid-template-columns: 1fr 1fr">
              <CheckoutField label="Full name" v-model="form.name" placeholder="Your name" />
              <CheckoutField label="Phone" v-model="form.phone" placeholder="(917) ..." />
            </div>
            <label class="flex gap-3 items-center text-[14px]" style="color: var(--ink-soft)">
              <input type="checkbox" v-model="form.gift" />
              This is a gift — add a handwritten note
            </label>
            <CheckoutField v-if="form.gift" label="Gift note" v-model="form.giftNote" placeholder="For Elena, with love —" :textarea="true" />
            <button class="checkout-next" @click="step = 2">
              Continue <AppIcon name="arrow" :size="14" />
            </button>
          </div>

          <!-- Step 2: Fulfillment -->
          <div v-else-if="step === 2" class="flex flex-col gap-6">
            <div>
              <div class="font-mono-design mb-2.5" style="color: var(--ink-mute)">Fulfillment</div>
              <div class="grid gap-3" style="grid-template-columns: 1fr 1fr">
                <button
                  v-for="o in [{ id: 'pickup', label: 'Studio pickup', sub: 'Brooklyn · free' }, { id: 'delivery', label: 'Courier', sub: 'NYC & BK · $18' }]"
                  :key="o.id"
                  class="p-4 text-left rounded-[10px]"
                  :style="{
                    border: form.fulfill === o.id ? '1px solid var(--ink)' : '1px solid var(--line)',
                    background: form.fulfill === o.id ? 'var(--bg-warm)' : 'transparent',
                  }"
                  @click="form.fulfill = o.id"
                >
                  <div class="text-[14px] font-medium">{{ o.label }}</div>
                  <div class="font-mono-design mt-1" style="color: var(--ink-mute)">{{ o.sub }}</div>
                </button>
              </div>
            </div>

            <template v-if="form.fulfill === 'delivery'">
              <CheckoutField label="Address" v-model="form.address" placeholder="Street address" />
              <div class="grid gap-4" style="grid-template-columns: 2fr 1fr">
                <CheckoutField label="City" v-model="form.city" />
                <CheckoutField label="Zip" v-model="form.zip" placeholder="11211" />
              </div>
            </template>

            <div>
              <div class="font-mono-design mb-2.5" style="color: var(--ink-mute)">Day</div>
              <div class="grid gap-2" style="grid-template-columns: repeat(3, 1fr)">
                <button
                  v-for="d in [{ id: 'sat', d: 'Sat · Apr 25' }, { id: 'sun', d: 'Sun · Apr 26' }, { id: 'nxt', d: 'Sat · May 02' }]"
                  :key="d.id"
                  class="p-[14px] text-[13px] rounded-[10px]"
                  :style="{
                    border: form.day === d.id ? '1px solid var(--ink)' : '1px solid var(--line)',
                    background: form.day === d.id ? 'var(--bg-warm)' : 'transparent',
                  }"
                  @click="form.day = d.id"
                >{{ d.d }}</button>
              </div>
            </div>

            <div>
              <div class="font-mono-design mb-2.5" style="color: var(--ink-mute)">Window</div>
              <div class="grid gap-2" style="grid-template-columns: repeat(4, 1fr)">
                <button
                  v-for="(t, i) in ['10–12', '12–2', '2–4', '4–6']"
                  :key="t"
                  class="p-[14px] text-[13px] rounded-[10px]"
                  :style="{
                    border: form.time === String(10 + i * 2) ? '1px solid var(--ink)' : '1px solid var(--line)',
                    background: form.time === String(10 + i * 2) ? 'var(--bg-warm)' : 'transparent',
                  }"
                  @click="form.time = String(10 + i * 2)"
                >{{ t }}pm</button>
              </div>
            </div>

            <div class="flex gap-3">
              <button class="checkout-back" @click="step = 1">
                <AppIcon name="arrowLeft" :size="14" /> Back
              </button>
              <button class="checkout-next flex-1" @click="step = 3">
                Continue to payment <AppIcon name="arrow" :size="14" />
              </button>
            </div>
          </div>

          <!-- Step 3: Payment -->
          <div v-else class="flex flex-col gap-6">
            <CheckoutField label="Card number" v-model="form.card" placeholder="4242 4242 4242 4242" />
            <div class="grid gap-4" style="grid-template-columns: 1fr 1fr">
              <CheckoutField label="Expiry" v-model="form.exp" placeholder="04/28" />
              <CheckoutField label="CVC" v-model="form.cvc" placeholder="123" />
            </div>
            <div class="p-4 rounded-[10px] text-[12px] flex gap-2.5 items-start" style="background: var(--bg-warm); color: var(--ink-soft)">
              <div class="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style="background: var(--sage)" />
              Payment is a mock — no card is charged.
            </div>
            <div class="flex gap-3">
              <button class="checkout-back" @click="step = 2">
                <AppIcon name="arrowLeft" :size="14" /> Back
              </button>
              <button class="checkout-next flex-1" @click="placeOrder">
                Place order · ${{ total.toFixed(2) }} <AppIcon name="arrow" :size="14" />
              </button>
            </div>
          </div>
        </div>

        <!-- Order summary -->
        <aside class="rounded-[16px] p-7 self-start sticky top-24" style="background: var(--bg-warm)">
          <div class="font-mono-design mb-5" style="color: var(--ink-mute)">Your order</div>

          <div v-if="cart.lineItems.length === 0" class="text-[14px]" style="color: var(--ink-mute)">
            No items in cart.
          </div>

          <div v-else class="flex flex-col gap-4 mb-5">
            <div
              v-for="item in cart.lineItems"
              :key="item.id"
              class="grid gap-3 items-center"
              style="grid-template-columns: 56px 1fr auto"
            >
              <div class="w-14 h-14 rounded-[8px] flex items-center justify-center" style="background: var(--bg)">
                <div class="w-10 h-10 rounded-full" :style="{ background: item.cake.bg }" />
              </div>
              <div>
                <div class="font-serif text-[16px]">{{ item.cake.name }}</div>
                <div class="font-mono-design mt-0.5" style="color: var(--ink-mute)">qty {{ item.qty }}</div>
              </div>
              <span class="font-serif text-[15px]">${{ item.cake.price * item.qty }}</span>
            </div>
          </div>

          <div class="flex flex-col gap-2 pt-4" style="border-top: 1px solid var(--line)">
            <div class="flex justify-between text-[13px]" style="color: var(--ink-soft)">
              <span>Subtotal</span><span>${{ cart.subtotal.toFixed(2) }}</span>
            </div>
            <div class="flex justify-between text-[13px]" style="color: var(--ink-soft)">
              <span>{{ form.fulfill === 'delivery' ? 'Delivery' : 'Pickup' }}</span>
              <span>{{ delivery ? `$${delivery.toFixed(2)}` : 'Free' }}</span>
            </div>
            <div class="flex justify-between pt-3 mt-1.5" style="border-top: 1px solid var(--line)">
              <span class="text-[14px]">Total</span>
              <span class="font-serif text-[28px]">${{ total.toFixed(2) }}</span>
            </div>
          </div>
        </aside>
      </div>
    </main>
  </div>
</template>

<style>
.checkout-next {
  padding: 16px 28px;
  background: var(--ink);
  color: var(--bg);
  border-radius: 999px;
  font-size: 14px;
  letter-spacing: 0.04em;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}
.checkout-back {
  padding: 16px 24px;
  border: 1px solid var(--line);
  border-radius: 999px;
  font-size: 14px;
  color: var(--ink-soft);
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
</style>
