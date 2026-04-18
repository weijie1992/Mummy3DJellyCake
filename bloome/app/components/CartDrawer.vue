<script setup lang="ts">
import { useCartStore } from '~/stores/cart'

const cart = useCartStore()
const router = useRouter()

function goCheckout() {
  cart.closeCart()
  router.push('/checkout')
}
</script>

<template>
  <Teleport to="body">
    <!-- Backdrop -->
    <div
      class="fixed inset-0 z-[60] transition-opacity duration-[250ms]"
      :style="{
        background: 'oklch(20% 0.01 40 / 0.3)',
        opacity: cart.isOpen ? 1 : 0,
        pointerEvents: cart.isOpen ? 'auto' : 'none',
      }"
      @click="cart.closeCart()"
    />

    <!-- Drawer -->
    <aside
      class="fixed top-0 right-0 bottom-0 w-[460px] z-[61] flex flex-col transition-transform duration-[350ms]"
      style="background: var(--bg); box-shadow: -20px 0 60px oklch(20% 0.02 40 / 0.12); transition-timing-function: cubic-bezier(0.22, 1, 0.36, 1)"
      :style="{ transform: cart.isOpen ? 'translateX(0)' : 'translateX(100%)' }"
    >
      <!-- Header -->
      <div class="px-7 py-6 flex justify-between items-center" style="border-bottom: 1px solid var(--line-soft)">
        <div>
          <div class="font-mono-design text-[10px]" style="color: var(--ink-mute)">Your cart</div>
          <div class="font-serif text-[26px]">
            {{ cart.lineItems.length }} {{ cart.lineItems.length === 1 ? 'cake' : 'cakes' }}
          </div>
        </div>
        <button
          class="w-9 h-9 rounded-full flex items-center justify-center"
          style="border: 1px solid var(--line)"
          @click="cart.closeCart()"
        >
          <AppIcon name="close" :size="14" />
        </button>
      </div>

      <!-- Items -->
      <div class="flex-1 overflow-y-auto px-7 py-2">
        <!-- Empty state -->
        <div
          v-if="cart.lineItems.length === 0"
          class="h-full flex flex-col items-center justify-center text-center gap-4"
          style="color: var(--ink-mute)"
        >
          <div class="w-20 h-20 rounded-full flex items-center justify-center" style="background: var(--bg-warm)">
            <AppIcon name="cart" :size="24" />
          </div>
          <div class="text-[15px]" style="color: var(--ink-soft)">Your cart is empty</div>
          <button
            class="font-mono-design pb-[3px]"
            style="color: var(--ink); border-bottom: 1px solid var(--ink)"
            @click="cart.closeCart()"
          >
            Browse the catalog
          </button>
        </div>

        <!-- Line items -->
        <div v-else class="flex flex-col">
          <div
            v-for="item in cart.lineItems"
            :key="item.id"
            class="grid gap-4 py-5"
            style="grid-template-columns: 80px 1fr auto; border-bottom: 1px solid var(--line-soft)"
          >
            <!-- Thumbnail -->
            <div class="w-20 h-20 rounded-[10px] flex items-center justify-center" style="background: var(--bg-warm)">
              <div
                class="w-[60px] h-[60px] rounded-full"
                :style="{ background: item.cake.bg, boxShadow: 'inset 0 -4px 8px oklch(40% 0.04 180 / 0.2)' }"
              />
            </div>

            <!-- Info -->
            <div>
              <div class="font-serif text-[18px]">{{ item.cake.name }}</div>
              <div class="text-[12px] mt-0.5" style="color: var(--ink-soft)">{{ item.cake.size }}</div>
              <div class="flex items-center gap-2 mt-2.5">
                <button
                  class="w-6 h-6 rounded-full flex items-center justify-center"
                  style="border: 1px solid var(--line); color: var(--ink-soft)"
                  @click="cart.updateQty(item.id, item.qty - 1)"
                >
                  <AppIcon name="minus" :size="10" />
                </button>
                <span class="text-[13px] min-w-[16px] text-center">{{ item.qty }}</span>
                <button
                  class="w-6 h-6 rounded-full flex items-center justify-center"
                  style="border: 1px solid var(--line); color: var(--ink-soft)"
                  @click="cart.updateQty(item.id, item.qty + 1)"
                >
                  <AppIcon name="plus" :size="10" />
                </button>
                <button
                  class="font-mono-design text-[10px] ml-2"
                  style="color: var(--ink-mute)"
                  @click="cart.removeItem(item.id)"
                >
                  Remove
                </button>
              </div>
            </div>

            <!-- Price -->
            <div class="font-serif text-[18px] text-right">${{ item.cake.price * item.qty }}</div>
          </div>

          <!-- Info note -->
          <div class="mt-4 p-[14px] rounded-[10px] text-[12px] flex gap-2.5 items-start" style="background: var(--sage-soft); color: var(--ink-soft)">
            <div class="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style="background: var(--sage)" />
            <span>Choose a pickup window at checkout · Orders placed 48h ahead</span>
          </div>
        </div>
      </div>

      <!-- Footer -->
      <div v-if="cart.lineItems.length > 0" class="px-7 py-5" style="border-top: 1px solid var(--line-soft)">
        <div class="flex flex-col gap-1.5 mb-4">
          <div class="flex justify-between text-[13px]" style="color: var(--ink-soft)">
            <span>Subtotal</span>
            <span>${{ cart.subtotal.toFixed(2) }}</span>
          </div>
          <div class="flex justify-between text-[13px]" style="color: var(--ink-soft)">
            <span>Delivery / pickup</span>
            <span>$12.00</span>
          </div>
          <div class="flex justify-between pt-2.5 mt-1.5" style="border-top: 1px solid var(--line-soft)">
            <span class="text-[15px]">Total</span>
            <span class="font-serif text-[26px]">${{ (cart.subtotal + 12).toFixed(2) }}</span>
          </div>
        </div>
        <button
          class="w-full py-4 rounded-full text-[14px] tracking-wider flex items-center justify-center gap-2.5"
          style="background: var(--ink); color: var(--bg); letter-spacing: 0.04em"
          @click="goCheckout"
        >
          Checkout <AppIcon name="arrow" :size="14" />
        </button>
      </div>
    </aside>
  </Teleport>
</template>
