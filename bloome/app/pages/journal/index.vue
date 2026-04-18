<script setup lang="ts">
useSeo({
  title: 'Journal — Notes from the Studio',
  description: 'Technique, seasonal notes, and studio observations from the Bloomé team. On piping, agar, colour, and the art of slow cakes.',
  canonicalPath: '/journal',
})

const posts = [
  { tag: 'Technique', title: 'On piping a peony through a 0.6mm needle', read: '7 min', date: 'Apr 12, 2026', excerpt: 'The needle is thinner than you think. Most students snap three before their first bloom.' },
  { tag: 'Studio', title: 'The jelly fridge, at 4°C exactly', read: '3 min', date: 'Mar 28, 2026', excerpt: 'Temperature is everything. Half a degree too warm and the jelly weeps. Half a degree too cold and the pigment separates.' },
  { tag: 'Seasonal', title: "Why we don't make cakes in August", read: '5 min', date: 'Mar 01, 2026', excerpt: 'Humidity is the enemy of jelly. We tried misters, dehumidifiers, positive pressure. None of it worked reliably enough.' },
  { tag: 'Technique', title: 'Agar vs gelatin: the case for seaweed', read: '6 min', date: 'Feb 15, 2026', excerpt: "Gelatin is clearer, cheaper, and sets faster. We use agar anyway. Here's why translucency matters more than clarity." },
  { tag: 'Studio', title: 'How we source the agar we use', read: '4 min', date: 'Jan 30, 2026', excerpt: 'There are six grades of agar-agar. We use food-grade, powdered, from a single importer in Osaka.' },
  { tag: 'Seasonal', title: "Spring's new palette: plum and osmanthus", read: '5 min', date: 'Jan 14, 2026', excerpt: "We test the season's colours six weeks before the catalog opens. This year plum and osmanthus are the story." },
]
</script>

<template>
  <main class="px-10 py-20 max-w-[1080px] mx-auto">
    <p class="font-mono-design mb-5" style="color: var(--ink-mute)">Journal</p>
    <h1 class="font-serif font-light mb-16" style="font-size: 80px; line-height: 1">
      Notes from<br /><em style="font-style: italic">the studio.</em>
    </h1>

    <ol class="flex flex-col list-none p-0 m-0">
      <li
        v-for="(p, i) in posts"
        :key="i"
        class="grid gap-10 py-8 cursor-pointer transition-all duration-200 items-start"
        style="grid-template-columns: 100px 1fr auto; border-top: 1px solid var(--line-soft)"
        @mouseenter="($event.currentTarget as HTMLElement).style.paddingLeft = '12px'"
        @mouseleave="($event.currentTarget as HTMLElement).style.paddingLeft = '0'"
      >
        <span class="font-mono-design pt-1" style="color: var(--rose)">{{ p.tag }}</span>
        <article>
          <h2 class="font-serif text-[32px] font-light leading-[1.2] mb-3">{{ p.title }}</h2>
          <p class="text-[14px] leading-[1.6]" style="color: var(--ink-soft)">{{ p.excerpt }}</p>
          <time class="font-mono-design mt-3 block" :datetime="p.date" style="color: var(--ink-mute)">{{ p.date }}</time>
        </article>
        <span class="font-mono-design pt-1" style="color: var(--ink-mute)">{{ p.read }}</span>
      </li>
    </ol>
  </main>
</template>
