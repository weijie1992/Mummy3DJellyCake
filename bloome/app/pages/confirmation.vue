<script setup lang="ts">
definePageMeta({ layout: false })

const route = useRoute()
const orderId = computed(() => route.query.order as string || 'BL-04718')

useSeo({
  title: 'Order Confirmed',
  description: 'Your Bloomé order has been placed.',
  canonicalPath: '/confirmation',
  robots: 'noindex, nofollow',
})
</script>

<template>
  <div style="background: var(--bg); min-height: 100vh">
    <AppNav />

    <main class="px-10 py-20 max-w-[720px] mx-auto text-center">
      <div
        class="w-20 h-20 mx-auto mb-8 rounded-full flex items-center justify-center"
        style="background: var(--sage-soft); color: oklch(40% 0.08 150)"
      >
        <AppIcon name="check" :size="32" :stroke="1.8" />
      </div>

      <div class="font-mono-design mb-4" style="color: var(--ink-mute)">Order № {{ orderId }}</div>

      <h1 class="font-serif font-light mb-5" style="font-size: 72px; line-height: 1">
        Order placed.<br /><em style="font-style: italic; color: var(--rose)">Thank you.</em>
      </h1>

      <p class="text-[17px] leading-[1.6] mb-12" style="color: var(--ink-soft)">
        We'll start piping on the morning of your pickup window.<br />
        A confirmation is on its way to your inbox.
      </p>

      <div class="rounded-[16px] p-7 text-left mb-10" style="background: var(--bg-warm)">
        <div class="grid gap-6" style="grid-template-columns: 1fr 1fr">
          <div>
            <div class="font-mono-design mb-1.5" style="color: var(--ink-mute)">Pickup</div>
            <div class="font-serif text-[22px]">Saturday, Apr 25</div>
            <div class="text-[13px]" style="color: var(--ink-soft)">12pm – 2pm</div>
          </div>
          <div>
            <div class="font-mono-design mb-1.5" style="color: var(--ink-mute)">Location</div>
            <div class="font-serif text-[22px]">The Bloomé Studio</div>
            <div class="text-[13px]" style="color: var(--ink-soft)">184 Kent Ave · Brooklyn</div>
          </div>
        </div>
      </div>

      <NuxtLink
        to="/"
        class="font-mono-design inline-flex items-center gap-2 pb-1"
        style="color: var(--ink); border-bottom: 1px solid var(--ink)"
      >
        Return home <AppIcon name="arrow" :size="12" />
      </NuxtLink>
    </main>
  </div>
</template>
