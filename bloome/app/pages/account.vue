<script setup lang="ts">
import { useAuthStore } from '~/stores/auth'

const auth = useAuthStore()
const router = useRouter()

if (!auth.isLoggedIn) {
  await navigateTo('/login')
}

function logout() {
  auth.logout()
  router.push('/')
}

useSeo({
  title: 'My Account',
  description: 'Manage your Bloomé orders and profile.',
  canonicalPath: '/account',
  robots: 'noindex, nofollow',
})

const orders = [
  { id: 'BL-04718', date: 'Apr 18, 2026', status: 'Ready for pickup', total: 94, items: ['Jade Orchid'] },
  { id: 'BL-03921', date: 'Mar 02, 2026', status: 'Collected', total: 174, items: ['Peony Atelier', 'Snow Lotus'] },
]
</script>

<template>
  <main class="px-10 py-16 max-w-8xl mx-auto">
    <!-- Header -->
    <div class="flex justify-between items-start mb-16">
      <div>
        <div class="font-mono-design mb-3" style="color: var(--ink-mute)">Account</div>
        <h1 class="font-serif font-light" style="font-size: 64px; line-height: 1">
          Hello, <em style="font-style: italic">{{ auth.user?.name }}.</em>
        </h1>
        <p class="text-[14px] mt-2" style="color: var(--ink-soft)">{{ auth.user?.email }}</p>
      </div>
      <button
        class="font-mono-design text-[12px] px-5 py-2.5 rounded-full"
        style="border: 1px solid var(--line); color: var(--ink-soft)"
        @click="logout"
      >
        Sign out
      </button>
    </div>

    <div class="grid gap-16" style="grid-template-columns: 2fr 1fr">
      <!-- Order history -->
      <div>
        <div class="font-mono-design mb-6" style="color: var(--ink-mute)">Order History</div>
        <div class="flex flex-col">
          <div
            v-for="order in orders"
            :key="order.id"
            class="grid gap-8 py-6 items-center"
            style="grid-template-columns: 1fr auto auto; border-bottom: 1px solid var(--line-soft)"
          >
            <div>
              <div class="font-mono-design text-[12px] mb-1" style="color: var(--ink-mute)">Order {{ order.id }}</div>
              <div class="font-serif text-[20px] mb-1">{{ order.items.join(', ') }}</div>
              <div class="text-[13px]" style="color: var(--ink-soft)">{{ order.date }}</div>
            </div>
            <span
              class="font-mono-design text-[11px] px-3 py-1.5 rounded-full"
              :style="{
                background: order.status === 'Collected' ? 'var(--sage-soft)' : 'var(--rose-soft)',
                color: order.status === 'Collected' ? 'var(--sage)' : 'var(--rose)',
              }"
            >{{ order.status }}</span>
            <span class="font-serif text-[22px]">${{ order.total }}</span>
          </div>
        </div>

        <div v-if="orders.length === 0" class="py-16 text-center" style="color: var(--ink-mute)">
          <div class="font-serif text-[28px] mb-3">No orders yet.</div>
          <NuxtLink to="/shop" class="font-mono-design" style="color: var(--ink); border-bottom: 1px solid var(--ink)">
            Browse the catalog
          </NuxtLink>
        </div>
      </div>

      <!-- Account details sidebar -->
      <div>
        <div class="font-mono-design mb-6" style="color: var(--ink-mute)">Details</div>
        <div class="rounded-[16px] p-7" style="background: var(--bg-warm)">
          <div class="flex flex-col gap-4">
            <div v-for="[label, value] in [['Name', auth.user?.name], ['Email', auth.user?.email], ['Member since', 'April 2026']]" :key="label">
              <div class="font-mono-design text-[10px] mb-1" style="color: var(--ink-mute)">{{ label }}</div>
              <div class="text-[15px]">{{ value }}</div>
            </div>
          </div>
          <button
            class="mt-6 w-full py-3 rounded-full text-[13px] tracking-wider"
            style="border: 1px solid var(--line); color: var(--ink-soft); letter-spacing: 0.04em"
          >
            Edit profile
          </button>
        </div>

        <!-- Quick links -->
        <div class="mt-8 flex flex-col gap-3">
          <NuxtLink v-for="link in [{ label: 'Shop again', to: '/shop' }, { label: 'Our story', to: '/about' }, { label: 'Contact us', to: '/contact' }]" :key="link.to" :to="link.to" class="font-mono-design text-[12px] inline-flex items-center gap-2" style="color: var(--ink-soft)">
            {{ link.label }} <AppIcon name="arrow" :size="10" />
          </NuxtLink>
        </div>
      </div>
    </div>
  </main>
</template>
