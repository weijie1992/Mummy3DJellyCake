import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const collections = [
  { slug: 'signature', name: 'Signature', sortOrder: 0 },
  { slug: 'petite', name: 'Petite (5")', sortOrder: 1 },
  { slug: 'seasonal', name: "Spring '26", sortOrder: 2 },
]

const cakes = [
  {
    slug: 'peony-dome',
    name: 'Peony Atelier',
    tagline: 'Pink peonies suspended in rose lychee',
    blurb: 'A translucent dome of rose-lychee jelly, hand-piped peonies blooming inside. Each cake takes four hours to set.',
    price: 82,
    size: '6" · serves 8',
    servings: 8,
    flavor: 'Rose · Lychee · Coconut',
    allergens: 'Contains tree nuts, coconut',
    keepsDays: 3,
    palette: ['#f4c3c7', '#e99aa3', '#f8e4e1', '#a8cdb3'],
    bgGradient: 'radial-gradient(ellipse at 30% 30%, oklch(88% 0.09 15) 0%, oklch(82% 0.08 20) 30%, oklch(78% 0.06 160) 70%, oklch(72% 0.055 170) 100%)',
    isFeatured: true,
    sortOrder: 0,
    collectionSlug: 'signature',
  },
  {
    slug: 'garden-bouquet',
    name: 'Garden Bouquet',
    tagline: 'Carnation, peony, daisy in matcha jelly',
    blurb: 'Our signature. Five flowers — pink peony, white daisy, yellow carnation — suspended like a garden in bloom.',
    price: 96,
    size: '7" · serves 10',
    servings: 10,
    flavor: 'Matcha · Yuzu · Cream',
    allergens: 'Contains dairy',
    keepsDays: 3,
    palette: ['#c9e4d4', '#e8f1dc', '#f7cfd1', '#dbe69c'],
    bgGradient: 'radial-gradient(ellipse at 60% 40%, oklch(90% 0.05 150) 0%, oklch(84% 0.065 160) 45%, oklch(78% 0.05 155) 80%, oklch(72% 0.045 160) 100%)',
    isFeatured: true,
    sortOrder: 1,
    collectionSlug: 'signature',
  },
  {
    slug: 'snow-lotus',
    name: 'Snow Lotus',
    tagline: 'White lotus in osmanthus pear',
    blurb: 'A single sculpted lotus floating in pale honey-pear jelly. Subtle, quiet, ceremonial.',
    price: 78,
    size: '6" · serves 8',
    servings: 8,
    flavor: 'Osmanthus · Pear · Honey',
    allergens: 'Contains honey',
    keepsDays: 3,
    palette: ['#f4efe6', '#e8dfcf', '#f7e3c2', '#d9cfb9'],
    bgGradient: 'radial-gradient(ellipse at 40% 50%, oklch(96% 0.018 80) 0%, oklch(90% 0.03 85) 35%, oklch(84% 0.04 90) 75%, oklch(78% 0.045 85) 100%)',
    isFeatured: true,
    sortOrder: 2,
    collectionSlug: 'signature',
  },
  {
    slug: 'cherry-moon',
    name: 'Cherry Moon',
    tagline: 'Sakura cluster, cherry blossom jelly',
    blurb: 'Eight sakura blossoms drifting through pale pink jelly. Our spring-season favorite.',
    price: 88,
    size: '6" · serves 8',
    servings: 8,
    flavor: 'Sakura · Cherry · Almond',
    allergens: 'Contains tree nuts (almond)',
    keepsDays: 3,
    palette: ['#f8d4dc', '#f4b9c4', '#fce8ed', '#e89cb0'],
    bgGradient: 'radial-gradient(ellipse at 50% 40%, oklch(92% 0.06 10) 0%, oklch(86% 0.08 12) 40%, oklch(80% 0.09 15) 80%, oklch(74% 0.1 18) 100%)',
    isFeatured: false,
    sortOrder: 3,
    collectionSlug: 'seasonal',
  },
  {
    slug: 'honey-daisy',
    name: 'Honey Daisy',
    tagline: 'Yellow carnation, chamomile jelly',
    blurb: 'A single cheerful chamomile-honey jelly with three yellow carnations. The smallest in our catalog.',
    price: 72,
    size: '5" · serves 6',
    servings: 6,
    flavor: 'Chamomile · Honey · Lemon',
    allergens: 'Contains honey',
    keepsDays: 3,
    palette: ['#f4e7b5', '#ece3c0', '#f9f4e2', '#dcd39a'],
    bgGradient: 'radial-gradient(ellipse at 40% 40%, oklch(93% 0.06 95) 0%, oklch(88% 0.075 95) 40%, oklch(82% 0.07 100) 80%, oklch(76% 0.06 105) 100%)',
    isFeatured: false,
    sortOrder: 4,
    collectionSlug: 'petite',
  },
  {
    slug: 'jade-orchid',
    name: 'Jade Orchid',
    tagline: 'White orchid in pandan-coconut',
    blurb: 'Our Southeast Asian-inspired cake. Three hand-piped orchids in translucent pandan jelly.',
    price: 94,
    size: '7" · serves 10',
    servings: 10,
    flavor: 'Pandan · Coconut · Lime',
    allergens: 'Contains coconut',
    keepsDays: 3,
    palette: ['#d8ead8', '#f1f6ec', '#f4eadd', '#b8d4b8'],
    bgGradient: 'radial-gradient(ellipse at 55% 45%, oklch(91% 0.04 155) 0%, oklch(85% 0.055 160) 45%, oklch(78% 0.05 165) 80%, oklch(72% 0.045 170) 100%)',
    isFeatured: false,
    sortOrder: 5,
    collectionSlug: null,
  },
  {
    slug: 'plum-blossom',
    name: 'Plum Blossom',
    tagline: 'Five-petal plum, ume jelly',
    blurb: 'Five plum blossoms arranged in the traditional Japanese ume pattern. A touch of sake in the jelly.',
    price: 76,
    size: '5" · serves 6',
    servings: 6,
    flavor: 'Ume · Plum · Sake',
    allergens: 'Contains alcohol (trace)',
    keepsDays: 3,
    palette: ['#f0c2c5', '#e8a3ad', '#f5dbdb', '#c78a94'],
    bgGradient: 'radial-gradient(ellipse at 45% 55%, oklch(88% 0.08 18) 0%, oklch(82% 0.09 22) 40%, oklch(76% 0.08 25) 80%, oklch(70% 0.07 28) 100%)',
    isFeatured: false,
    sortOrder: 6,
    collectionSlug: 'petite',
  },
  {
    slug: 'dusk-rose',
    name: 'Dusk Rose',
    tagline: 'Single coral rose, raspberry',
    blurb: 'A minimalist statement. One perfect coral rose centered in deep raspberry jelly.',
    price: 68,
    size: '5" · serves 6',
    servings: 6,
    flavor: 'Raspberry · Rose · Vanilla',
    allergens: 'Contains dairy',
    keepsDays: 3,
    palette: ['#f3b4b0', '#edc8c2', '#f9dfd9', '#da8480'],
    bgGradient: 'radial-gradient(ellipse at 50% 50%, oklch(86% 0.09 25) 0%, oklch(80% 0.1 22) 40%, oklch(73% 0.09 20) 80%, oklch(66% 0.08 18) 100%)',
    isFeatured: false,
    sortOrder: 7,
    collectionSlug: 'petite',
  },
]

async function main() {
  console.log('Seeding database...')

  // Upsert collections
  const collectionMap: Record<string, string> = {}
  for (const col of collections) {
    const record = await prisma.collection.upsert({
      where: { slug: col.slug },
      update: { name: col.name, sortOrder: col.sortOrder },
      create: col,
    })
    collectionMap[col.slug] = record.id
  }

  // Upsert products
  for (const cake of cakes) {
    const { collectionSlug, ...data } = cake
    await prisma.product.upsert({
      where: { slug: data.slug },
      update: {
        ...data,
        palette: data.palette,
        collectionId: collectionSlug ? collectionMap[collectionSlug] : null,
      },
      create: {
        ...data,
        palette: data.palette,
        collectionId: collectionSlug ? collectionMap[collectionSlug] : null,
      },
    })
  }

  console.log(`Seeded ${collections.length} collections and ${cakes.length} products.`)
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
