<script setup lang="ts">
const props = withDefaults(defineProps<{
  name: 'cart' | 'heart' | 'search' | 'arrow' | 'arrowLeft' | 'close' | 'plus' | 'minus' | 'menu' | 'check' | 'star' | 'user' | 'mail'
  size?: number
  stroke?: number
}>(), {
  size: 16,
  stroke: 1.5,
})

const paths: Record<string, string> = {
  cart: 'M3 3h2l2 12h12l2-8H6 M9 20a1.2 1.2 0 1 0 0-2.4A1.2 1.2 0 0 0 9 20z M18 20a1.2 1.2 0 1 0 0-2.4A1.2 1.2 0 0 0 18 20z',
  heart: 'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z',
  search: 'M11 11m-6 0a6 6 0 1 0 12 0a6 6 0 1 0-12 0 M20 20l-4-4',
  arrow: 'M5 12h14 M13 5l7 7-7 7',
  arrowLeft: 'M19 12H5 M11 5l-7 7 7 7',
  close: 'M6 6l12 12 M18 6l-12 12',
  plus: 'M12 5v14 M5 12h14',
  minus: 'M5 12h14',
  menu: 'M4 7h16 M4 12h16 M4 17h16',
  check: 'M5 12l5 5 9-11',
  star: 'M12 4l2.3 5 5.7.6-4.2 4 1.2 5.6L12 16.5 7 19.2l1.2-5.6L4 9.6 9.7 9z',
  user: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  mail: 'M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z M22 6l-10 7L2 6',
}
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    :stroke-width="stroke"
    stroke-linecap="round"
    stroke-linejoin="round"
  >
    <path v-for="(d, i) in paths[name].split(' M').map((s, idx) => idx === 0 ? s : 'M' + s)" :key="i" :d="d" />
  </svg>
</template>
