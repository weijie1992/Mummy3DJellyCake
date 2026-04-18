import { defineStore } from 'pinia'
import { CAKES } from './products'

export interface CartItem {
  id: string
  qty: number
}

export interface CartLineItem extends CartItem {
  cake: (typeof CAKES)[0]
}

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])
  const isOpen = ref(false)

  // Hydrate from localStorage on client
  if (import.meta.client) {
    try {
      const stored = localStorage.getItem('bloome:cart')
      if (stored) items.value = JSON.parse(stored)
    } catch {}
  }

  function persist() {
    if (import.meta.client) {
      localStorage.setItem('bloome:cart', JSON.stringify(items.value))
    }
  }

  const lineItems = computed<CartLineItem[]>(() =>
    items.value.map(it => ({
      ...it,
      cake: CAKES.find(c => c.id === it.id)!,
    })).filter(it => it.cake)
  )

  const count = computed(() => items.value.reduce((s, x) => s + x.qty, 0))

  const subtotal = computed(() =>
    lineItems.value.reduce((s, it) => s + it.cake.price * it.qty, 0)
  )

  function addItem(id: string) {
    const existing = items.value.find(x => x.id === id)
    if (existing) {
      existing.qty++
    } else {
      items.value.push({ id, qty: 1 })
    }
    persist()
    isOpen.value = true
    setTimeout(() => { isOpen.value = false }, 2400)
  }

  function updateQty(id: string, qty: number) {
    if (qty <= 0) {
      items.value = items.value.filter(x => x.id !== id)
    } else {
      const item = items.value.find(x => x.id === id)
      if (item) item.qty = qty
    }
    persist()
  }

  function removeItem(id: string) {
    updateQty(id, 0)
  }

  function clear() {
    items.value = []
    persist()
  }

  function openCart() { isOpen.value = true }
  function closeCart() { isOpen.value = false }

  return {
    items,
    isOpen,
    lineItems,
    count,
    subtotal,
    addItem,
    updateQty,
    removeItem,
    clear,
    openCart,
    closeCart,
  }
})
