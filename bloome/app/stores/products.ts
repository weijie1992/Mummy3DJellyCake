import { defineStore } from 'pinia'

export interface Cake {
  id: string
  name: string
  tagline: string
  price: number
  size: string
  flavor: string
  palette: string[]
  bg: string
  blurb: string
}

export interface Collection {
  id: string
  name: string
  count: number
}

export const CAKES: Cake[] = [
  {
    id: 'peony-dome',
    name: 'Peony Atelier',
    tagline: 'Pink peonies suspended in rose lychee',
    price: 82,
    size: '6" · serves 8',
    flavor: 'Rose · Lychee · Coconut',
    palette: ['#f4c3c7', '#e99aa3', '#f8e4e1', '#a8cdb3'],
    bg: 'radial-gradient(ellipse at 30% 30%, oklch(88% 0.09 15) 0%, oklch(82% 0.08 20) 30%, oklch(78% 0.06 160) 70%, oklch(72% 0.055 170) 100%)',
    blurb: 'A translucent dome of rose-lychee jelly, hand-piped peonies blooming inside. Each cake takes four hours to set.',
  },
  {
    id: 'garden-bouquet',
    name: 'Garden Bouquet',
    tagline: 'Carnation, peony, daisy in matcha jelly',
    price: 96,
    size: '7" · serves 10',
    flavor: 'Matcha · Yuzu · Cream',
    palette: ['#c9e4d4', '#e8f1dc', '#f7cfd1', '#dbe69c'],
    bg: 'radial-gradient(ellipse at 60% 40%, oklch(90% 0.05 150) 0%, oklch(84% 0.065 160) 45%, oklch(78% 0.05 155) 80%, oklch(72% 0.045 160) 100%)',
    blurb: 'Our signature. Five flowers — pink peony, white daisy, yellow carnation — suspended like a garden in bloom.',
  },
  {
    id: 'snow-lotus',
    name: 'Snow Lotus',
    tagline: 'White lotus in osmanthus pear',
    price: 78,
    size: '6" · serves 8',
    flavor: 'Osmanthus · Pear · Honey',
    palette: ['#f4efe6', '#e8dfcf', '#f7e3c2', '#d9cfb9'],
    bg: 'radial-gradient(ellipse at 40% 50%, oklch(96% 0.018 80) 0%, oklch(90% 0.03 85) 35%, oklch(84% 0.04 90) 75%, oklch(78% 0.045 85) 100%)',
    blurb: 'A single sculpted lotus floating in pale honey-pear jelly. Subtle, quiet, ceremonial.',
  },
  {
    id: 'cherry-moon',
    name: 'Cherry Moon',
    tagline: 'Sakura cluster, cherry blossom jelly',
    price: 88,
    size: '6" · serves 8',
    flavor: 'Sakura · Cherry · Almond',
    palette: ['#f8d4dc', '#f4b9c4', '#fce8ed', '#e89cb0'],
    bg: 'radial-gradient(ellipse at 50% 40%, oklch(92% 0.06 10) 0%, oklch(86% 0.08 12) 40%, oklch(80% 0.09 15) 80%, oklch(74% 0.1 18) 100%)',
    blurb: 'Eight sakura blossoms drifting through pale pink jelly. Our spring-season favorite.',
  },
  {
    id: 'honey-daisy',
    name: 'Honey Daisy',
    tagline: 'Yellow carnation, chamomile jelly',
    price: 72,
    size: '5" · serves 6',
    flavor: 'Chamomile · Honey · Lemon',
    palette: ['#f4e7b5', '#ece3c0', '#f9f4e2', '#dcd39a'],
    bg: 'radial-gradient(ellipse at 40% 40%, oklch(93% 0.06 95) 0%, oklch(88% 0.075 95) 40%, oklch(82% 0.07 100) 80%, oklch(76% 0.06 105) 100%)',
    blurb: 'A single cheerful chamomile-honey jelly with three yellow carnations. The smallest in our catalog.',
  },
  {
    id: 'jade-orchid',
    name: 'Jade Orchid',
    tagline: 'White orchid in pandan-coconut',
    price: 94,
    size: '7" · serves 10',
    flavor: 'Pandan · Coconut · Lime',
    palette: ['#d8ead8', '#f1f6ec', '#f4eadd', '#b8d4b8'],
    bg: 'radial-gradient(ellipse at 55% 45%, oklch(91% 0.04 155) 0%, oklch(85% 0.055 160) 45%, oklch(78% 0.05 165) 80%, oklch(72% 0.045 170) 100%)',
    blurb: 'Our Southeast Asian-inspired cake. Three hand-piped orchids in translucent pandan jelly.',
  },
  {
    id: 'plum-blossom',
    name: 'Plum Blossom',
    tagline: 'Five-petal plum, ume jelly',
    price: 76,
    size: '5" · serves 6',
    flavor: 'Ume · Plum · Sake',
    palette: ['#f0c2c5', '#e8a3ad', '#f5dbdb', '#c78a94'],
    bg: 'radial-gradient(ellipse at 45% 55%, oklch(88% 0.08 18) 0%, oklch(82% 0.09 22) 40%, oklch(76% 0.08 25) 80%, oklch(70% 0.07 28) 100%)',
    blurb: 'Five plum blossoms arranged in the traditional Japanese ume pattern. A touch of sake in the jelly.',
  },
  {
    id: 'dusk-rose',
    name: 'Dusk Rose',
    tagline: 'Single coral rose, raspberry',
    price: 68,
    size: '5" · serves 6',
    flavor: 'Raspberry · Rose · Vanilla',
    palette: ['#f3b4b0', '#edc8c2', '#f9dfd9', '#da8480'],
    bg: 'radial-gradient(ellipse at 50% 50%, oklch(86% 0.09 25) 0%, oklch(80% 0.1 22) 40%, oklch(73% 0.09 20) 80%, oklch(66% 0.08 18) 100%)',
    blurb: 'A minimalist statement. One perfect coral rose centered in deep raspberry jelly.',
  },
]

export const COLLECTIONS: Collection[] = [
  { id: 'all', name: 'All cakes', count: CAKES.length },
  { id: 'signature', name: 'Signature', count: 3 },
  { id: 'petite', name: 'Petite (5")', count: 3 },
  { id: 'seasonal', name: "Spring '26", count: 2 },
]

export const PRESS = [
  { source: 'Kinfolk', line: '\u201CEdible gardens, quietly extraordinary.\u201D' },
  { source: 'Cereal', line: '\u201CConfection as still life.\u201D' },
  { source: 'Monocle', line: '\u201CThe most photogenic dessert in the city.\u201D' },
]

export const useProductsStore = defineStore('products', () => {
  const cakes = CAKES
  const collections = COLLECTIONS
  const press = PRESS

  function getCake(id: string) {
    return cakes.find(c => c.id === id)
  }

  function getFiltered(collectionId: string, sort: string) {
    let items = [...cakes]
    if (collectionId === 'signature') items = items.filter((_, i) => i < 3)
    if (collectionId === 'petite') items = items.filter(c => c.size.startsWith('5"'))
    if (collectionId === 'seasonal') items = items.filter(c => ['cherry-moon', 'garden-bouquet'].includes(c.id))
    if (sort === 'price-asc') items.sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') items.sort((a, b) => b.price - a.price)
    return items
  }

  return { cakes, collections, press, getCake, getFiltered }
})
