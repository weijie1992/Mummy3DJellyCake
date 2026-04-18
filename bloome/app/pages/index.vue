<script setup lang="ts">
import { CAKES, PRESS } from '~/stores/products'
import { useCartStore } from '~/stores/cart'

const cart = useCartStore()
const featured = CAKES.slice(0, 3)

useSeo({
  title: 'Bloomé — Edible Gardens',
  description: 'Handmade translucent flower jelly cakes made to order in Brooklyn. Eight blooms for Spring 2026 — order 48 hours ahead, collected the same morning.',
  canonicalPath: '/',
})
</script>

<template>
  <main>
    <!-- HERO -->
    <section class="relative px-10 pt-[60px] pb-[120px] overflow-hidden">
      <div class="max-w-8xl mx-auto relative">
        <div class="font-mono-design mb-10 flex items-center gap-3" style="color: var(--ink-mute)">
          <span class="w-5 h-px" style="background: var(--ink-mute)" />
          Spring Collection · No. 04
        </div>

        <div class="grid gap-[60px] items-center" style="grid-template-columns: 1.1fr 1fr">
          <!-- Text -->
          <div>
            <h1
              class="font-serif mb-7 font-light"
              style="font-size: 108px; line-height: 0.95; letter-spacing: -0.02em"
            >
              Gardens<br />
              <em style="font-style: italic; color: var(--rose)">suspended</em><br />
              in jelly.
            </h1>
            <p class="text-[18px] leading-[1.6] mb-10 max-w-[440px]" style="color: var(--ink-soft)">
              We pipe flowers inside translucent domes of fruit jelly — one at a time,
              the morning you collect them. Eight blooms in the Spring catalog.
            </p>
            <div class="flex gap-3 items-center">
              <NuxtLink
                to="/shop"
                class="inline-flex items-center gap-2.5 px-8 py-4 rounded-full text-[14px] tracking-wider"
                style="background: var(--ink); color: var(--bg); letter-spacing: 0.04em"
              >
                Browse the catalog <AppIcon name="arrow" :size="14" />
              </NuxtLink>
              <NuxtLink
                to="/about"
                class="px-7 py-4 text-[14px] tracking-wider"
                style="color: var(--ink-soft); letter-spacing: 0.04em; border-bottom: 1px solid var(--line)"
              >
                Read our story
              </NuxtLink>
            </div>

            <!-- Stats -->
            <div class="mt-16 flex gap-10 pt-7" style="border-top: 1px solid var(--line-soft)">
              <div v-for="[n, l] in [['8', 'cakes in Spring'], ['48h', 'notice for orders'], ['1', 'studio, Brooklyn']]" :key="l">
                <div class="font-serif text-[34px]" style="line-height: 1">{{ n }}</div>
                <div class="font-mono-design mt-1.5" style="color: var(--ink-mute)">{{ l }}</div>
              </div>
            </div>
          </div>

          <!-- Hero cake -->
          <div class="relative h-[560px]">
            <div
              class="absolute"
              style="inset: -10% -20% -10% -10%; background: radial-gradient(ellipse at 50% 50%, oklch(94% 0.03 15) 0%, transparent 60%); filter: blur(20px)"
            />
            <div class="absolute inset-0 flex items-center justify-center">
              <JellyDome :cake="featured[0]" :size="460" :show-label="false" />
            </div>

            <!-- Floating price tag -->
            <div
              class="absolute top-20 right-5 p-[14px_18px] rounded-[12px] min-w-[180px]"
              style="background: var(--bg-card); border: 1px solid var(--line); box-shadow: 0 20px 50px oklch(30% 0.02 40 / 0.08)"
            >
              <div class="font-mono-design text-[10px] mb-1" style="color: var(--ink-mute)">featured</div>
              <div class="font-serif text-[22px]">{{ featured[0].name }}</div>
              <div class="text-[12px] mt-0.5" style="color: var(--ink-soft)">{{ featured[0].flavor }}</div>
              <div class="flex justify-between items-center mt-3 pt-2.5" style="border-top: 1px solid var(--line-soft)">
                <span class="font-serif text-[20px]">${{ featured[0].price }}</span>
                <NuxtLink
                  :to="`/shop/${featured[0].id}`"
                  class="font-mono-design text-[11px] inline-flex items-center gap-1"
                  style="color: var(--ink)"
                >
                  View <AppIcon name="arrow" :size="11" />
                </NuxtLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- PRESS STRIP -->
    <section class="px-10 py-8" style="border-top: 1px solid var(--line-soft); border-bottom: 1px solid var(--line-soft)">
      <div class="max-w-8xl mx-auto grid gap-[60px] items-center" style="grid-template-columns: repeat(3, 1fr)">
        <div v-for="p in PRESS" :key="p.source" class="flex flex-col gap-2">
          <span class="font-serif text-[20px] leading-[1.3]" style="font-style: italic; color: var(--ink-soft)">{{ p.line }}</span>
          <span class="font-mono-design" style="color: var(--ink-mute)">— {{ p.source }}</span>
        </div>
      </div>
    </section>

    <!-- FEATURED GRID -->
    <section class="px-10 py-[120px]">
      <div class="max-w-8xl mx-auto">
        <div class="flex justify-between items-end mb-16">
          <div>
            <div class="font-mono-design mb-4" style="color: var(--ink-mute)">01 — The Catalog</div>
            <h2 class="font-serif font-light" style="font-size: 64px; line-height: 1">
              Eight cakes,<br /><em style="font-style: italic">in bloom.</em>
            </h2>
          </div>
          <NuxtLink
            to="/shop"
            class="font-mono-design inline-flex items-center gap-2 pb-1"
            style="color: var(--ink); border-bottom: 1px solid var(--ink)"
          >
            View all <AppIcon name="arrow" :size="12" />
          </NuxtLink>
        </div>

        <div class="grid gap-10" style="grid-template-columns: repeat(3, 1fr)">
          <NuxtLink
            v-for="(c, i) in featured"
            :key="c.id"
            :to="`/shop/${c.id}`"
            class="flex flex-col rounded-[16px] p-7 transition-all duration-300 cursor-pointer"
            style="background: var(--bg-card); border: 1px solid var(--line-soft); text-align: left"
            onmouseenter="this.style.transform='translateY(-4px)';this.style.boxShadow='0 30px 60px oklch(30% 0.02 40 / 0.08)'"
            onmouseleave="this.style.transform='translateY(0)';this.style.boxShadow='none'"
          >
            <div class="h-[320px] flex items-center justify-center mb-5">
              <JellyDome :cake="c" :size="280" :show-label="false" />
            </div>
            <div class="font-mono-design text-[10px] mb-2.5" style="color: var(--ink-mute)">
              0{{ i + 1 }} · {{ c.size.split('·')[0].trim() }}
            </div>
            <div class="flex justify-between items-baseline mb-2">
              <span class="font-serif text-[28px]">{{ c.name }}</span>
              <span class="font-serif text-[22px]" style="color: var(--ink-soft)">${{ c.price }}</span>
            </div>
            <div class="text-[13px] leading-[1.5]" style="color: var(--ink-soft)">{{ c.tagline }}</div>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- PROCESS -->
    <section class="px-10 py-20" style="background: var(--bg-warm)">
      <div class="max-w-8xl mx-auto">
        <div class="grid gap-20 items-center" style="grid-template-columns: 1fr 1fr">
          <!-- Photo placeholder -->
          <div
            class="rounded-[12px] relative overflow-hidden flex items-end p-6"
            style="aspect-ratio: 4/5; background: linear-gradient(135deg, oklch(92% 0.03 30), oklch(88% 0.05 150))"
          >
            <div
              class="absolute inset-0"
              style="background-image: repeating-linear-gradient(45deg, oklch(95% 0.02 50 / 0.2) 0, oklch(95% 0.02 50 / 0.2) 1px, transparent 1px, transparent 18px)"
            />
            <div class="font-mono-design relative text-[10px]" style="color: var(--ink-soft)">
              photo · hands piping a peony inside an unset jelly dome, natural window light
            </div>
          </div>

          <!-- Content -->
          <div>
            <div class="font-mono-design mb-4" style="color: var(--ink-mute)">02 — The Process</div>
            <h2 class="font-serif font-light mb-8" style="font-size: 56px; line-height: 1">
              Every flower,<br /><em style="font-style: italic">piped by hand.</em>
            </h2>
            <div class="flex flex-col gap-5">
              <div
                v-for="[k, v] in [
                  ['First', 'The jelly sets clear. We use agar for translucency, never gelatin.'],
                  ['Second', 'Sweet bean paste is tinted with beet, matcha, saffron — never artificial color.'],
                  ['Third', 'Each petal is piped through a 0.6mm needle, directly into the dome.'],
                  ['Finally', 'A second pour seals the garden. Four hours to set. Collect the same day.'],
                ]"
                :key="k"
                class="grid gap-5 pb-4"
                style="grid-template-columns: 80px 1fr; border-bottom: 1px solid var(--line-soft)"
              >
                <span class="font-mono-design pt-0.5" style="color: var(--rose)">{{ k }}</span>
                <span class="text-[15px] leading-[1.6]" style="color: var(--ink-soft)">{{ v }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="px-10 py-[140px] text-center">
      <div class="max-w-[720px] mx-auto">
        <div class="inline-block w-10 h-0.5 mb-8" style="background: linear-gradient(90deg, transparent, var(--sage) 30%, var(--sage) 70%, transparent)" />
        <h2 class="font-serif font-light" style="font-size: 72px; line-height: 1.02">
          A cake for<br />
          <em style="font-style: italic; color: var(--rose)">your</em> occasion.
        </h2>
        <p class="text-[17px] leading-[1.6] mt-6 mb-10" style="color: var(--ink-soft)">
          Birthdays, anniversaries, apologies, arrivals.<br />
          We ship domestically and deliver in NYC & Brooklyn.
        </p>
        <NuxtLink
          to="/shop"
          class="inline-flex items-center gap-2.5 px-10 py-[18px] rounded-full text-[14px] tracking-wider"
          style="background: var(--ink); color: var(--bg); letter-spacing: 0.04em"
        >
          Shop the catalog <AppIcon name="arrow" :size="14" />
        </NuxtLink>
      </div>
    </section>
  </main>
</template>
