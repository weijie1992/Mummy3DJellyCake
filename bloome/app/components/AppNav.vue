<script setup lang="ts">
import { useCartStore } from '~/stores/cart'
import { useAuthStore } from '~/stores/auth'

const cart = useCartStore()
const auth = useAuthStore()

const scrolled = ref(false)

onMounted(() => {
  window.addEventListener('scroll', () => {
    scrolled.value = window.scrollY > 8
  })
})

const links = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Journal', to: '/journal' },
  { label: 'Our Story', to: '/about' },
]
</script>

<template>
  <header
    class="sticky top-0 z-40 transition-all duration-200"
    role="banner"
    :style="{
      background: scrolled ? 'oklch(98.5% 0.008 60 / 0.88)' : 'transparent',
      backdropFilter: scrolled ? 'blur(14px) saturate(1.2)' : 'none',
      borderBottom: scrolled ? '1px solid var(--line-soft)' : '1px solid transparent',
    }"
  >
    <div class="max-w-8xl mx-auto px-10 py-5 grid items-center gap-10" style="grid-template-columns: 1fr auto 1fr">
      <!-- Left nav -->
      <nav class="flex gap-7" aria-label="Primary navigation">
        <NuxtLink
          v-for="link in links.slice(0, 2)"
          :key="link.to"
          :to="link.to"
          class="text-[13px] tracking-wider pb-[3px] transition-all"
          style="color: var(--ink-soft); letter-spacing: 0.04em"
          active-class="border-b border-ink"
          :style-active="{ color: 'var(--ink)', borderBottom: '1px solid var(--ink)' }"
        >
          {{ link.label }}
        </NuxtLink>
      </nav>

      <!-- Logo -->
      <NuxtLink to="/" class="font-serif text-[32px] tracking-tight px-5 flex items-center">
        Bloomé
        <span class="inline-block w-[6px] h-[6px] rounded-full ml-1" style="background: var(--rose); vertical-align: super; font-size: 0" />
      </NuxtLink>

      <!-- Right nav -->
      <nav class="flex gap-7 justify-end items-center" aria-label="Secondary navigation">
        <NuxtLink
          v-for="link in links.slice(2)"
          :key="link.to"
          :to="link.to"
          class="text-[13px] tracking-wider"
          style="color: var(--ink-soft); letter-spacing: 0.04em"
        >
          {{ link.label }}
        </NuxtLink>

        <NuxtLink
          v-if="auth.isLoggedIn"
          to="/account"
          class="flex items-center gap-1.5 text-[13px] tracking-wider"
          style="color: var(--ink-soft)"
          aria-label="My account"
        >
          <AppIcon name="user" :size="16" />
        </NuxtLink>
        <NuxtLink
          v-else
          to="/login"
          class="text-[13px] tracking-wider"
          style="color: var(--ink-soft); letter-spacing: 0.04em"
        >
          Sign in
        </NuxtLink>

        <button
          class="flex items-center gap-1.5 text-[13px] tracking-wider"
          style="color: var(--ink); letter-spacing: 0.04em"
          @click="cart.openCart()"
        >
          <AppIcon name="cart" :size="16" />
          Cart
          <span
            v-if="cart.count > 0"
            class="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-medium text-white"
            style="background: var(--rose)"
            :aria-label="`${cart.count} items in cart`"
          >{{ cart.count }}</span>
        </button>
      </nav>
    </div>
  </header>
</template>
