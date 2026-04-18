<script setup lang="ts">
const email = ref('')

const footerLinks = [
  {
    head: 'Shop',
    items: [
      { label: 'All cakes', to: '/shop' },
      { label: 'Signature', to: '/shop?collection=signature' },
      { label: 'Petite', to: '/shop?collection=petite' },
      { label: 'Gift cards', to: '/contact' },
    ],
  },
  {
    head: 'Studio',
    items: [
      { label: 'Our story', to: '/about' },
      { label: 'Journal', to: '/journal' },
      { label: 'Press', to: '/about#press' },
      { label: 'Stockists', to: '/contact' },
    ],
  },
  {
    head: 'Help',
    items: [
      { label: 'Orders', to: '/account' },
      { label: 'Pickup & delivery', to: '/contact' },
      { label: 'Allergens', to: '/contact' },
      { label: 'Contact', to: '/contact' },
    ],
  },
]
</script>

<template>
  <footer class="mt-36 pt-20 pb-10 px-10" style="background: var(--bg-warm); border-top: 1px solid var(--line-soft)" aria-label="Site footer">
    <div class="max-w-8xl mx-auto">
      <div class="grid gap-16 pb-16" style="grid-template-columns: 2fr 1fr 1fr 1fr">
        <!-- Brand -->
        <div>
          <p class="font-serif text-[44px] mb-4" style="line-height: 1">Bloomé</p>
          <p class="text-[14px] leading-[1.7] max-w-[360px]" style="color: var(--ink-soft)">
            A small studio making translucent flower jellies by hand. Order two days ahead — we make
            every cake the morning of pickup.
          </p>
          <div class="mt-7 flex gap-2.5">
            <label for="footer-email" class="sr-only">Email address for newsletter</label>
            <input
              id="footer-email"
              v-model="email"
              type="email"
              placeholder="your email"
              class="flex-1 max-w-[240px] px-3.5 py-2.5 rounded-full text-[13px] outline-none"
              style="background: transparent; border: 1px solid var(--line)"
            />
            <button
              class="px-5 py-2.5 rounded-full text-[12px] tracking-wider"
              style="background: var(--ink); color: var(--bg); letter-spacing: 0.04em"
              :aria-label="`Subscribe ${email} to newsletter`"
            >
              Subscribe
            </button>
          </div>
        </div>

        <!-- Link columns -->
        <nav v-for="col in footerLinks" :key="col.head" :aria-label="`${col.head} links`">
          <h3 class="font-mono-design mb-[18px]" style="color: var(--ink-mute)">{{ col.head }}</h3>
          <ul class="flex flex-col gap-2.5 list-none p-0 m-0">
            <li v-for="item in col.items" :key="item.label">
              <NuxtLink :to="item.to" class="text-[14px]" style="color: var(--ink-soft)">{{ item.label }}</NuxtLink>
            </li>
          </ul>
        </nav>
      </div>

      <!-- Bottom bar -->
      <div
        class="flex justify-between pt-6 text-[12px]"
        style="border-top: 1px solid var(--line); color: var(--ink-mute)"
      >
        <span>© 2026 Bloomé Studio. All cakes made to order.</span>
        <span class="font-mono-design">made by hand · no. 047</span>
      </div>
    </div>
  </footer>
</template>
