<script setup lang="ts">
import type { Cake } from '~/stores/products'

withDefaults(defineProps<{
  cake: Cake
  size?: number
  showLabel?: boolean
  floating?: boolean
}>(), {
  size: 280,
  showLabel: true,
  floating: true,
})
</script>

<template>
  <div
    :style="{ position: 'relative', width: `${size}px`, height: `${size}px`, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }"
    :class="{ 'jelly-float': floating }"
  >
    <!-- soft shadow -->
    <div :style="{
      position: 'absolute', bottom: '4px', left: '12%', right: '12%', height: '14px',
      background: 'radial-gradient(ellipse, oklch(60% 0.02 40 / 0.35), transparent 70%)',
      filter: 'blur(6px)'
    }" />

    <!-- ceramic plate ring -->
    <div :style="{
      position: 'absolute', inset: '6%', borderRadius: '50%',
      background: 'radial-gradient(circle at 50% 45%, oklch(28% 0.04 230) 62%, oklch(22% 0.04 230) 100%)',
      boxShadow: 'inset 0 -8px 20px oklch(15% 0.04 230 / 0.4), 0 8px 24px oklch(20% 0.02 40 / 0.12)'
    }" />

    <!-- jelly dome -->
    <div :style="{
      position: 'absolute', inset: '11%', borderRadius: '50%',
      background: cake.bg,
      boxShadow: 'inset 0 -14px 30px oklch(40% 0.04 180 / 0.25), inset 0 10px 20px oklch(100% 0 0 / 0.25)',
      overflow: 'hidden'
    }">
      <!-- flower blobs -->
      <div
        v-for="(color, i) in cake.palette.slice(0, 4)"
        :key="i"
        :style="{
          position: 'absolute',
          top: [['18%', '44%', '55%', '25%'][i]],
          left: [['30%', '18%', '50%', '60%'][i]],
          width: `${[48, 64, 58, 36][i]}px`,
          height: `${[48, 64, 58, 36][i]}px`,
          borderRadius: '50%',
          background: `radial-gradient(circle at 40% 35%, oklch(98% 0 0 / 0.8), ${color} 40%, ${color} 75%, transparent 100%)`,
          filter: 'blur(2px)',
          mixBlendMode: 'screen',
          opacity: '0.9'
        }"
      />

      <!-- green stems -->
      <div :style="{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at 70% 80%, oklch(78% 0.06 150 / 0.45), transparent 35%), radial-gradient(ellipse at 20% 70%, oklch(80% 0.07 155 / 0.4), transparent 30%)',
        filter: 'blur(4px)'
      }" />

      <!-- top highlight -->
      <div :style="{
        position: 'absolute', top: '8%', left: '20%', width: '40%', height: '18%',
        borderRadius: '50%',
        background: 'radial-gradient(ellipse, oklch(100% 0 0 / 0.55), transparent 70%)',
        filter: 'blur(3px)'
      }" />
    </div>

    <div v-if="showLabel" :style="{
      position: 'absolute', bottom: '-22px', left: 0, right: 0,
      textAlign: 'center', color: 'var(--ink-mute)', fontSize: '9px',
      fontFamily: 'var(--mono)', textTransform: 'uppercase', letterSpacing: '0.02em'
    }">
      photo · {{ cake.id }}
    </div>
  </div>
</template>
