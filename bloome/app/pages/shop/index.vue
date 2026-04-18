<script setup lang="ts">
import { COLLECTIONS, useProductsStore } from '~/stores/products'
import { useCartStore } from '~/stores/cart'

const products = useProductsStore()
const cart = useCartStore()

const collection = ref('all')
const sort = ref('featured')
const view = ref<'grid' | 'list'>('grid')

useSeo({
  title: 'Shop — Jelly Cake Catalog',
  description: 'Browse all eight Bloomé jelly cakes for Spring 2026. Rose lychee, matcha yuzu, pandan coconut and more. Made to order in Brooklyn, pickup available.',
  canonicalPath: '/shop',
  ogType: 'website',
})

const filtered = computed(() => products.getFiltered(collection.value, sort.value))
</script>

<template>
  <main class="px-10 pt-10 pb-20">
    <div class="max-w-8xl mx-auto">
      <!-- Header -->
      <div class="mb-12 pb-8" style="border-bottom: 1px solid var(--line-soft)">
        <div class="font-mono-design mb-5" style="color: var(--ink-mute)">The catalog · Spring 2026</div>
        <div class="flex justify-between items-end">
          <h1 class="font-serif font-light" style="font-size: 88px; line-height: 0.95">
            Every cake,<br /><em style="font-style: italic">made to order.</em>
          </h1>
          <div class="max-w-[320px] text-[14px] leading-[1.6] pb-2" style="color: var(--ink-soft)">
            Order 48 hours ahead. Each cake is prepared the morning of your pickup window.
          </div>
        </div>
      </div>

      <!-- Filter bar -->
      <div class="flex justify-between items-center mb-12">
        <!-- Collection tabs -->
        <div class="flex gap-0 p-1 rounded-full" style="background: var(--bg-warm)">
          <button
            v-for="c in COLLECTIONS"
            :key="c.id"
            class="px-[18px] py-2 rounded-full text-[13px] transition-all duration-200"
            :style="{
              color: collection === c.id ? 'var(--ink)' : 'var(--ink-soft)',
              background: collection === c.id ? 'var(--bg)' : 'transparent',
              boxShadow: collection === c.id ? '0 1px 3px oklch(30% 0.02 40 / 0.08)' : 'none',
            }"
            @click="collection = c.id"
          >
            {{ c.name }}
            <span class="text-[11px] ml-1" style="color: var(--ink-mute)">{{ c.count }}</span>
          </button>
        </div>

        <!-- View + sort controls -->
        <div class="flex gap-5 items-center">
          <div class="flex rounded-[6px]" style="border: 1px solid var(--line)">
            <button
              class="px-2.5 py-1.5 rounded-[5px] font-mono-design text-[11px]"
              :style="{ background: view === 'grid' ? 'var(--ink)' : 'transparent', color: view === 'grid' ? 'var(--bg)' : 'var(--ink-soft)' }"
              @click="view = 'grid'"
            >Grid</button>
            <button
              class="px-2.5 py-1.5 rounded-[5px] font-mono-design text-[11px]"
              :style="{ background: view === 'list' ? 'var(--ink)' : 'transparent', color: view === 'list' ? 'var(--bg)' : 'var(--ink-soft)' }"
              @click="view = 'list'"
            >List</button>
          </div>
          <select
            v-model="sort"
            class="px-3 py-2 rounded-[6px] text-[13px] outline-none"
            style="background: transparent; border: 1px solid var(--line); color: var(--ink-soft)"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: low → high</option>
            <option value="price-desc">Price: high → low</option>
          </select>
        </div>
      </div>

      <!-- Grid view -->
      <div v-if="view === 'grid'" class="grid gap-8 row-gap-14" style="grid-template-columns: repeat(4, 1fr); row-gap: 56px">
        <ProductCard
          v-for="(c, i) in filtered"
          :key="c.id"
          :cake="c"
          :index="i"
        />
      </div>

      <!-- List view -->
      <div v-else class="flex flex-col">
        <div
          v-for="(c, i) in filtered"
          :key="c.id"
          class="grid gap-10 items-center py-6 cursor-pointer transition-all duration-200"
          style="grid-template-columns: 80px 180px 1fr auto auto; border-bottom: 1px solid var(--line-soft)"
          @mouseenter="($event.currentTarget as HTMLElement).style.background = 'var(--bg-warm)'"
          @mouseleave="($event.currentTarget as HTMLElement).style.background = 'transparent'"
          @click="navigateTo(`/shop/${c.id}`)"
        >
          <div class="font-mono-design" style="color: var(--ink-mute)">№ {{ String(i + 1).padStart(2, '0') }}</div>
          <JellyDome :cake="c" :size="140" :show-label="false" :floating="false" />
          <div>
            <div class="font-serif text-[28px] mb-1">{{ c.name }}</div>
            <div class="text-[13px]" style="color: var(--ink-soft)">{{ c.tagline }}</div>
            <div class="font-mono-design mt-1.5" style="color: var(--ink-mute)">{{ c.flavor }} · {{ c.size }}</div>
          </div>
          <span class="font-serif text-[24px]">${{ c.price }}</span>
          <button
            class="px-5 py-2.5 rounded-full text-[12px] tracking-wider"
            style="border: 1px solid var(--ink); letter-spacing: 0.04em"
            @click.stop="cart.addItem(c.id)"
          >
            Add to cart
          </button>
        </div>
      </div>
    </div>
  </main>
</template>
