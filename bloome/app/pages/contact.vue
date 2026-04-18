<script setup lang="ts">
useSeo({
  title: 'Contact',
  description: 'Questions about orders, allergens, or pickup windows? Get in touch with the Bloomé studio. We respond within one business day.',
  canonicalPath: '/contact',
})

const form = reactive({ name: '', email: '', subject: '', message: '' })
const sent = ref(false)

function handleSend() {
  sent.value = true
}
</script>

<template>
  <main class="px-10 py-20">
    <div class="max-w-8xl mx-auto">
      <div class="grid gap-20" style="grid-template-columns: 1fr 1fr">
        <!-- Left info -->
        <div>
          <div class="font-mono-design mb-5" style="color: var(--ink-mute)">Contact</div>
          <h1 class="font-serif font-light mb-8" style="font-size: 72px; line-height: 1">
            Get in<br /><em style="font-style: italic; color: var(--rose)">touch.</em>
          </h1>
          <p class="text-[16px] leading-[1.7] mb-12" style="color: var(--ink-soft)">
            Questions about orders, allergens, pickup windows, or just want to say hello —
            we read every message. Response within one business day.
          </p>

          <div class="flex flex-col gap-6">
            <div v-for="[icon, label, value] in [['mail', 'Email', 'hello@bloome.studio'], ['menu', 'Studio', '184 Kent Ave, Williamsburg, Brooklyn, NY 11211'], ['arrow', 'Hours', 'Sat & Sun · 10am – 2pm pickup only']]" :key="label" class="flex gap-4 items-start">
              <div class="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style="background: var(--bg-warm)">
                <AppIcon :name="icon as any" :size="16" />
              </div>
              <div>
                <div class="font-mono-design text-[10px] mb-1" style="color: var(--ink-mute)">{{ label }}</div>
                <div class="text-[14px] leading-[1.6]" style="color: var(--ink-soft)">{{ value }}</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Right form -->
        <div>
          <div v-if="sent" class="h-full flex flex-col items-center justify-center text-center">
            <div class="w-16 h-16 rounded-full flex items-center justify-center mb-6" style="background: var(--sage-soft)">
              <AppIcon name="check" :size="24" :stroke="1.8" style="color: var(--sage)" />
            </div>
            <h2 class="font-serif text-[40px] font-light mb-3">Message sent.</h2>
            <p class="text-[15px]" style="color: var(--ink-soft)">We'll get back to you within one business day.</p>
          </div>

          <form v-else class="flex flex-col gap-5" @submit.prevent="handleSend">
            <CheckoutField label="Your name" v-model="form.name" placeholder="Full name" />
            <CheckoutField label="Email" v-model="form.email" placeholder="you@studio.com" />
            <CheckoutField label="Subject" v-model="form.subject" placeholder="Order question, allergen info..." />
            <CheckoutField label="Message" v-model="form.message" placeholder="Tell us what's on your mind..." :textarea="true" />
            <button
              type="submit"
              class="py-4 px-8 rounded-full text-[14px] tracking-wider inline-flex items-center gap-2.5"
              style="background: var(--ink); color: var(--bg); letter-spacing: 0.04em"
            >
              Send message <AppIcon name="arrow" :size="14" />
            </button>
          </form>
        </div>
      </div>
    </div>
  </main>
</template>
