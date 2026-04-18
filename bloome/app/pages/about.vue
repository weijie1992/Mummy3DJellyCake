<script setup lang="ts">
useSeo({
  title: 'Our Story',
  description: 'Bloomé is a small Brooklyn studio making translucent flower jelly cakes by hand, one at a time. Started in 2022. Twelve cakes a day, made to order.',
  canonicalPath: '/about',
})
</script>

<template>
  <main>
    <!-- Hero -->
    <section class="px-10 pt-24 pb-20 max-w-[880px] mx-auto">
      <div class="font-mono-design mb-6" style="color: var(--ink-mute)">Our Story</div>
      <h1 class="font-serif font-light mb-10" style="font-size: 88px; line-height: 1">
        A small studio,<br /><em style="font-style: italic; color: var(--rose)">slow cakes.</em>
      </h1>
      <div class="text-[16px] leading-[1.7]" style="columns: 2; column-gap: 40px; color: var(--ink-soft)">
        <p class="mb-5">Bloomé started as a home kitchen experiment — one cake, one bloom, for a friend's birthday. A photograph travelled. The inbox filled.</p>
        <p class="mb-5">Today we work out of a single studio in Williamsburg, Brooklyn. Everything is piped by hand, the morning of your pickup, from agar and sweet bean paste tinted with real fruit and vegetables.</p>
        <p class="mb-5">We make no more than a dozen cakes each day. When the book is full for the week, it's full.</p>
        <p>Thank you for ordering something slow.</p>
      </div>
    </section>

    <!-- Photo placeholder -->
    <section class="px-10 py-20" style="background: var(--bg-warm)">
      <div class="max-w-8xl mx-auto">
        <div class="grid gap-20 items-center" style="grid-template-columns: 1fr 1fr">
          <div
            class="rounded-[16px] relative overflow-hidden flex items-end p-6"
            style="aspect-ratio: 4/3; background: linear-gradient(135deg, oklch(92% 0.03 30), oklch(88% 0.05 150))"
          >
            <div
              class="absolute inset-0"
              style="background-image: repeating-linear-gradient(45deg, oklch(95% 0.02 50 / 0.2) 0, oklch(95% 0.02 50 / 0.2) 1px, transparent 1px, transparent 18px)"
            />
            <div class="font-mono-design relative text-[10px]" style="color: var(--ink-soft)">
              photo · the studio, 184 Kent Ave, Williamsburg
            </div>
          </div>
          <div>
            <div class="font-mono-design mb-4" style="color: var(--ink-mute)">The Values</div>
            <div class="flex flex-col gap-6">
              <div v-for="[title, body] in [
                ['Made to order', 'We never pre-make. Every cake begins when your order confirms.'],
                ['Natural colour', 'Beet, matcha, butterfly pea, saffron. Nothing artificial enters the studio.'],
                ['Small batches', 'Twelve cakes per day. That\'s the limit. It keeps us honest.'],
                ['48h ahead', 'Jelly needs time. Two days is the minimum. The morning before is too late.'],
              ]" :key="title" class="pb-4" style="border-bottom: 1px solid var(--line-soft)">
                <div class="font-mono-design mb-1" style="color: var(--rose)">{{ title }}</div>
                <div class="text-[15px] leading-[1.6]" style="color: var(--ink-soft)">{{ body }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Team -->
    <section class="px-10 py-24 max-w-8xl mx-auto">
      <div class="font-mono-design mb-4" style="color: var(--ink-mute)">The People</div>
      <h2 class="font-serif font-light mb-16" style="font-size: 56px; line-height: 1">
        Two hands,<br /><em style="font-style: italic">one studio.</em>
      </h2>
      <div class="grid gap-10" style="grid-template-columns: repeat(3, 1fr)">
        <div v-for="person in [
          { name: 'Mei Lin', role: 'Founder & Head Piper', note: 'Trained in Taiwanese flower-cake technique. Runs the studio since 2022.' },
          { name: 'Jamie Park', role: 'Flavour & Jelly', note: 'Develops the agar formulas and seasonal flavour combinations.' },
          { name: 'Ola Santos', role: 'Studio & Orders', note: 'Coordinates pickups and keeps the book from overflowing.' },
        ]" :key="person.name">
          <div
            class="w-full aspect-square rounded-[12px] mb-4"
            style="background: linear-gradient(135deg, var(--rose-soft), var(--sage-soft))"
          />
          <div class="font-serif text-[24px]">{{ person.name }}</div>
          <div class="font-mono-design mt-1 mb-2" style="color: var(--rose)">{{ person.role }}</div>
          <div class="text-[14px] leading-[1.6]" style="color: var(--ink-soft)">{{ person.note }}</div>
        </div>
      </div>
    </section>
  </main>
</template>
