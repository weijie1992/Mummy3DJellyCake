<script setup lang="ts">
import type { Cake } from '~/stores/products'
import { useCartStore } from '~/stores/cart'

const props = defineProps<{
  cake: Cake
  index: number
}>()

const cart = useCartStore()
const hovered = ref(false)
</script>

<template>
  <div class="relative" @mouseenter="hovered = true" @mouseleave="hovered = false">
    <NuxtLink :to="`/shop/${cake.id}`" class="block cursor-pointer">
      <!-- Image container -->
      <div
        class="h-[260px] rounded-[12px] flex items-center justify-center mb-[18px] relative overflow-hidden transition-all duration-300"
        :style="{ background: hovered ? 'oklch(95% 0.018 55)' : 'var(--bg-warm)' }"
      >
        <JellyDome :cake="cake" :size="210" :show-label="false" />

        <!-- Quick add button -->
        <button
          class="absolute bottom-3.5 right-3.5 w-9 h-9 rounded-full flex items-center justify-center transition-opacity duration-200"
          :style="{ background: 'var(--ink)', color: 'var(--bg)', opacity: hovered ? 1 : 0 }"
          @click.prevent="cart.addItem(cake.id)"
        >
          <AppIcon name="plus" :size="14" />
        </button>
      </div>

      <div class="font-mono-design text-[10px] mb-1.5" style="color: var(--ink-mute)">
        № {{ String(index + 1).padStart(2, '0') }} · {{ cake.size.split('·')[0].trim() }}
      </div>
      <div class="flex justify-between items-baseline">
        <span class="font-serif text-[22px]">{{ cake.name }}</span>
        <span class="font-serif text-[18px]" style="color: var(--ink-soft)">${{ cake.price }}</span>
      </div>
      <div class="text-[12px] mt-1" style="color: var(--ink-soft)">{{ cake.flavor }}</div>
    </NuxtLink>
  </div>
</template>
