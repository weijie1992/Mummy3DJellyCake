import { defineStore } from 'pinia'

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const isLoading = ref(false)

  const isLoggedIn = computed(() => !!user.value)

  // Simulate Google OAuth login (stub — replace with real provider)
  async function loginWithGoogle() {
    isLoading.value = true
    await new Promise(r => setTimeout(r, 1000))
    user.value = {
      id: 'usr_demo',
      name: 'Demo User',
      email: 'demo@example.com',
      avatar: undefined,
    }
    isLoading.value = false
    if (import.meta.client) {
      localStorage.setItem('bloome:user', JSON.stringify(user.value))
    }
  }

  async function loginWithEmail(email: string, password: string) {
    isLoading.value = true
    await new Promise(r => setTimeout(r, 800))
    user.value = {
      id: 'usr_demo',
      name: email.split('@')[0],
      email,
    }
    isLoading.value = false
    if (import.meta.client) {
      localStorage.setItem('bloome:user', JSON.stringify(user.value))
    }
  }

  function logout() {
    user.value = null
    if (import.meta.client) {
      localStorage.removeItem('bloome:user')
    }
  }

  // Hydrate from localStorage
  if (import.meta.client) {
    try {
      const stored = localStorage.getItem('bloome:user')
      if (stored) user.value = JSON.parse(stored)
    } catch {}
  }

  return { user, isLoading, isLoggedIn, loginWithGoogle, loginWithEmail, logout }
})
