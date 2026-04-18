<script setup lang="ts">
import { CAKES } from '~/stores/products'
import { useCartStore } from '~/stores/cart'

const route = useRoute()
const cart = useCartStore()

const cake = computed(() => CAKES.find(c => c.id === route.params.id) ?? CAKES[0])
const related = computed(() => CAKES.filter(c => c.id !== cake.value.id).slice(0, 3))

const qty = ref(1)
const pickupDay = ref('sat')
const justAdded = ref(false)

function handleAdd() {
  for (let i = 0; i < qty.value; i++) cart.addItem(cake.value.id)
  justAdded.value = true
  setTimeout(() => { justAdded.value = false }, 1800)
}

useSeo({
  title: cake.value.name,
  description: `${cake.value.tagline}. ${cake.value.blurb} ${cake.value.flavor}. ${cake.value.size}. $${cake.value.price}.`,
  canonicalPath: `/shop/${cake.value.id}`,
  ogType: 'product',
})

// JSON-LD structured data — Product schema
useHead(() => ({
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: cake.value.name,
        description: cake.value.blurb,
        brand: { '@type': 'Brand', name: 'Bloomé' },
        offers: {
          '@type': 'Offer',
          priceCurrency: 'USD',
          price: cake.value.price,
          availability: 'https://schema.org/InStock',
          seller: { '@type': 'Organization', name: 'Bloomé Studio' },
        },
        additionalProperty: [
          { '@type': 'PropertyValue', name: 'Flavor', value: cake.value.flavor },
          { '@type': 'PropertyValue', name: 'Size', value: cake.value.size },
          { '@type': 'PropertyValue', name: 'Allergens', value: 'Contains tree nuts' },
        ],
      }),
    },
  ],
}))
</script>

<template>
  <main class="px-10 pt-5 pb-20">
    <div class="max-w-8xl mx-auto">
      <!-- Breadcrumb -->
      <nav aria-label="Breadcrumb" class="font-mono-design mb-8" style="color: var(--ink-mute)">
        <ol class="flex items-center gap-1 list-none p-0 m-0">
          <li><NuxtLink to="/shop" style="color: inherit">Shop</NuxtLink></li>
          <li aria-hidden="true" class="mx-1">/</li>
          <li><span style="color: var(--ink)" aria-current="page">{{ cake.name }}</span></li>
        </ol>
      </nav>

      <div class="grid gap-20" style="grid-template-columns: 1.2fr 1fr">
        <!-- Image column -->
        <div>
          <div
            class="h-[620px] rounded-[20px] flex items-center justify-center relative overflow-hidden mb-3"
            style="background: var(--bg-warm)"
          >
            <JellyDome :cake="cake" :size="460" :show-label="false" />
            <div class="font-mono-design absolute bottom-4 left-5 text-[9px]" style="color: var(--ink-mute)">
              photo 01 · top-down on dark ceramic plate
            </div>
          </div>
          <!-- Thumbnail strip -->
          <div class="grid gap-3" style="grid-template-columns: repeat(4, 1fr)">
            <div
              v-for="n in 4"
              :key="n"
              class="aspect-square rounded-[8px] flex items-center justify-center"
              :style="{ background: 'var(--bg-warm)', border: n === 1 ? '1px solid var(--ink)' : '1px solid transparent' }"
            >
              <div class="w-[70%] h-[70%] rounded-full opacity-90" :style="{ background: cake.bg }" />
            </div>
          </div>
        </div>

        <!-- Info column -->
        <div class="pt-5">
          <div class="font-mono-design mb-3" style="color: var(--rose)">
            {{ cake.id === 'garden-bouquet' ? '★ Signature' : 'Spring 2026' }}
          </div>
          <h1 class="font-serif font-light mb-4" style="font-size: 72px; line-height: 0.98">
            {{ cake.name }}
          </h1>
          <p class="text-[18px] mb-7" style="color: var(--ink-soft); font-style: italic">{{ cake.tagline }}</p>
          <p class="text-[15px] leading-[1.7] mb-9" style="color: var(--ink-soft)">{{ cake.blurb }}</p>

          <!-- Price -->
          <div class="flex items-baseline gap-4 mb-8">
            <span class="font-serif text-[48px]">${{ cake.price }}</span>
            <span class="font-mono-design" style="color: var(--ink-mute)">{{ cake.size }}</span>
          </div>

          <!-- Specs grid -->
          <div class="grid mb-8" style="grid-template-columns: 1fr 1fr; border-top: 1px solid var(--line-soft); border-bottom: 1px solid var(--line-soft)">
            <div
              v-for="([k, v], i) in [['Flavor', cake.flavor], ['Allergens', 'Contains tree nuts'], ['Serves', cake.size.split('·')[1]?.trim()], ['Keeps', '3 days refrigerated']]"
              :key="k"
              class="py-[18px]"
              :style="{
                borderRight: i % 2 === 0 ? '1px solid var(--line-soft)' : 'none',
                paddingRight: i % 2 === 0 ? '24px' : '0',
                paddingLeft: i % 2 === 1 ? '24px' : '0',
                borderBottom: i < 2 ? '1px solid var(--line-soft)' : 'none',
              }"
            >
              <div class="font-mono-design mb-1" style="color: var(--ink-mute)">{{ k }}</div>
              <div class="text-[14px]">{{ v }}</div>
            </div>
          </div>

          <!-- Pickup window -->
          <div class="font-mono-design mb-3" style="color: var(--ink-mute)">Pickup window</div>
          <div class="flex gap-2 mb-8">
            <button
              v-for="d in [
                { id: 'sat', d: 'Sat', dt: 'Apr 25', t: '10am–2pm' },
                { id: 'sun', d: 'Sun', dt: 'Apr 26', t: '10am–2pm' },
                { id: 'next', d: 'Next week', dt: 'May 02+', t: 'scheduled' },
              ]"
              :key="d.id"
              class="flex-1 p-3 text-center rounded-[10px]"
              :style="{
                border: pickupDay === d.id ? '1px solid var(--ink)' : '1px solid var(--line)',
                background: pickupDay === d.id ? 'var(--bg-warm)' : 'transparent',
              }"
              @click="pickupDay = d.id"
            >
              <div class="text-[13px] font-medium">{{ d.d }}</div>
              <div class="font-mono-design text-[10px] mt-0.5" style="color: var(--ink-mute)">{{ d.dt }} · {{ d.t }}</div>
            </button>
          </div>

          <!-- Qty + add to cart -->
          <div class="flex gap-3 items-stretch">
            <div class="flex items-center rounded-full px-1.5" style="border: 1px solid var(--line)">
              <button class="w-9 h-11 flex items-center justify-center" style="color: var(--ink-soft)" @click="qty = Math.max(1, qty - 1)">
                <AppIcon name="minus" :size="14" />
              </button>
              <span class="min-w-[24px] text-center text-[15px]">{{ qty }}</span>
              <button class="w-9 h-11 flex items-center justify-center" style="color: var(--ink-soft)" @click="qty++">
                <AppIcon name="plus" :size="14" />
              </button>
            </div>
            <button
              class="flex-1 py-[14px] px-7 rounded-full text-[14px] tracking-wider inline-flex items-center justify-center gap-2.5 transition-all duration-300"
              :style="{ background: justAdded ? 'var(--sage)' : 'var(--ink)', color: 'var(--bg)', letterSpacing: '0.04em' }"
              @click="handleAdd"
            >
              <template v-if="justAdded">
                <AppIcon name="check" :size="14" /> Added to cart
              </template>
              <template v-else>
                Add to cart · ${{ (cake.price * qty).toFixed(0) }}
              </template>
            </button>
            <button
              class="w-[52px] rounded-full flex items-center justify-center"
              style="border: 1px solid var(--line)"
            >
              <AppIcon name="heart" :size="16" />
            </button>
          </div>

          <!-- Note -->
          <div class="mt-6 p-[14px_16px] rounded-[10px] flex gap-3 items-start" style="background: var(--bg-warm)">
            <div class="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style="background: var(--sage)" />
            <div class="text-[13px] leading-[1.5]" style="color: var(--ink-soft)">
              Made fresh morning of pickup. Please collect within your window — jellies are most beautiful on day one.
            </div>
          </div>
        </div>
      </div>

      <!-- Related -->
      <div class="mt-[140px]">
        <div class="font-mono-design mb-4" style="color: var(--ink-mute)">Also in the catalog</div>
        <h2 class="font-serif font-light mb-10" style="font-size: 40px">
          <em>You might also love</em>
        </h2>
        <div class="grid gap-8" style="grid-template-columns: repeat(3, 1fr)">
          <NuxtLink
            v-for="c in related"
            :key="c.id"
            :to="`/shop/${c.id}`"
            class="flex flex-col rounded-[14px] p-6 cursor-pointer"
            style="background: var(--bg-warm)"
          >
            <div class="h-[220px] flex items-center justify-center">
              <JellyDome :cake="c" :size="200" :show-label="false" />
            </div>
            <div class="flex justify-between items-baseline mt-4">
              <span class="font-serif text-[22px]">{{ c.name }}</span>
              <span class="font-serif text-[18px]" style="color: var(--ink-soft)">${{ c.price }}</span>
            </div>
            <div class="text-[12px] mt-1" style="color: var(--ink-soft)">{{ c.flavor }}</div>
          </NuxtLink>
        </div>
      </div>
    </div>
  </main>
</template>
