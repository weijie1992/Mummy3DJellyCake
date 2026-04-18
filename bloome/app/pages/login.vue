<script setup lang="ts">
import { useAuthStore } from '~/stores/auth'

definePageMeta({ layout: false })

const auth = useAuthStore()
const router = useRouter()

const mode = ref<'login' | 'signup'>('login')
const email = ref('')
const password = ref('')
const name = ref('')
const error = ref('')

async function handleSubmit() {
  error.value = ''
  if (!email.value || !password.value) {
    error.value = 'Please fill in all fields.'
    return
  }
  await auth.loginWithEmail(email.value, password.value)
  await router.push('/')
}

async function handleGoogle() {
  await auth.loginWithGoogle()
  await router.push('/')
}

useSeo({
  title: mode.value === 'login' ? 'Sign In' : 'Create Account',
  description: 'Sign in to your Bloomé account to track orders and save favourites.',
  canonicalPath: '/login',
  robots: 'noindex, nofollow',
})
</script>

<template>
  <div class="min-h-screen grid" role="main" style="grid-template-columns: 1fr 1fr">
    <!-- Left: decorative panel -->
    <div
      class="relative hidden md:flex flex-col justify-between p-12"
      style="background: var(--bg-warm)"
    >
      <NuxtLink to="/" class="font-serif text-[32px]">
        Bloomé
        <span class="inline-block w-[6px] h-[6px] rounded-full ml-1" style="background: var(--rose); vertical-align: super; font-size: 0" />
      </NuxtLink>

      <div class="flex items-center justify-center flex-1">
        <JellyDome :cake="{ id: 'garden-bouquet', name: 'Garden Bouquet', tagline: '', price: 96, size: '7&quot; · serves 10', flavor: '', palette: ['#c9e4d4', '#e8f1dc', '#f7cfd1', '#dbe69c'], bg: 'radial-gradient(ellipse at 60% 40%, oklch(90% 0.05 150) 0%, oklch(84% 0.065 160) 45%, oklch(78% 0.05 155) 80%, oklch(72% 0.045 160) 100%)', blurb: '' }" :size="380" :show-label="false" />
      </div>

      <div>
        <p class="font-serif text-[28px] leading-[1.2] mb-3" style="font-style: italic; color: var(--ink-soft)">
          "Confection as still life."
        </p>
        <span class="font-mono-design" style="color: var(--ink-mute)">— Cereal Magazine</span>
      </div>
    </div>

    <!-- Right: form -->
    <div class="flex flex-col justify-center px-12 py-16 max-w-[480px] mx-auto w-full">
      <NuxtLink to="/" class="font-mono-design mb-8 inline-flex items-center gap-1.5" style="color: var(--ink-soft)">
        <AppIcon name="arrowLeft" :size="12" /> Back to store
      </NuxtLink>

      <h1 class="font-serif font-light mb-2" style="font-size: 48px; line-height: 1">
        {{ mode === 'login' ? 'Welcome back.' : 'Create account.' }}
      </h1>
      <p class="text-[14px] mb-8" style="color: var(--ink-soft)">
        {{ mode === 'login' ? 'Sign in to track your orders.' : 'Join to order and save favourites.' }}
      </p>

      <!-- Google login -->
      <button
        class="w-full py-3.5 rounded-full text-[14px] mb-4 flex items-center justify-center gap-2.5 transition-all duration-200"
        style="border: 1px solid var(--line); color: var(--ink)"
        :disabled="auth.isLoading"
        @click="handleGoogle"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" role="img" aria-label="Google logo">
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
        </svg>
        Continue with Google
      </button>

      <!-- Divider -->
      <div class="flex items-center gap-3 my-4">
        <div class="flex-1 h-px" style="background: var(--line)" />
        <span class="font-mono-design text-[10px]" style="color: var(--ink-mute)">or</span>
        <div class="flex-1 h-px" style="background: var(--line)" />
      </div>

      <!-- Email form -->
      <form class="flex flex-col gap-4" @submit.prevent="handleSubmit">
        <div v-if="mode === 'signup'" class="flex flex-col gap-1.5">
          <label class="font-mono-design" style="color: var(--ink-mute)">Full name</label>
          <input
            v-model="name"
            type="text"
            placeholder="Your name"
            class="px-4 py-3 rounded-[10px] text-[14px] outline-none"
            style="background: var(--bg-card); border: 1px solid var(--line)"
          />
        </div>

        <div class="flex flex-col gap-1.5">
          <label class="font-mono-design" style="color: var(--ink-mute)">Email</label>
          <input
            v-model="email"
            type="email"
            placeholder="you@studio.com"
            class="px-4 py-3 rounded-[10px] text-[14px] outline-none"
            style="background: var(--bg-card); border: 1px solid var(--line)"
          />
        </div>

        <div class="flex flex-col gap-1.5">
          <label class="font-mono-design" style="color: var(--ink-mute)">Password</label>
          <input
            v-model="password"
            type="password"
            placeholder="••••••••"
            class="px-4 py-3 rounded-[10px] text-[14px] outline-none"
            style="background: var(--bg-card); border: 1px solid var(--line)"
          />
        </div>

        <div v-if="error" class="text-[13px] px-4 py-2 rounded-[8px]" style="background: var(--rose-soft); color: var(--rose)">
          {{ error }}
        </div>

        <button
          type="submit"
          class="w-full py-4 rounded-full text-[14px] tracking-wider flex items-center justify-center gap-2 mt-2"
          style="background: var(--ink); color: var(--bg); letter-spacing: 0.04em"
          :disabled="auth.isLoading"
        >
          <span v-if="auth.isLoading">Signing in…</span>
          <span v-else>{{ mode === 'login' ? 'Sign in' : 'Create account' }}</span>
        </button>
      </form>

      <!-- Toggle mode -->
      <p class="mt-6 text-[14px] text-center" style="color: var(--ink-soft)">
        {{ mode === 'login' ? "Don't have an account?" : 'Already have an account?' }}
        <button
          class="font-medium ml-1"
          style="color: var(--ink); border-bottom: 1px solid var(--ink)"
          @click="mode = mode === 'login' ? 'signup' : 'login'"
        >
          {{ mode === 'login' ? 'Sign up' : 'Sign in' }}
        </button>
      </p>
    </div>
  </div>
</template>
