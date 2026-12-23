<script setup lang="ts">
import CityBlock from './CityBlock.vue'
import type { BlockTone } from '@/data/teaser'

const PITCH = 100
const at = (n: number) => (n + 0.5) * PITCH

// Ett opplyst kvartal per runde: 3 + 3 + 2 + 2.
const lit: [number, number, BlockTone][] = [
  [-2, -1, 'yellow'],
  [0, -1, 'yellow'],
  [1, 0, 'yellow'],
  [-1, 0, 'red'],
  [1, -1, 'red'],
  [0, 2, 'red'],
  [-1, -2, 'white'],
  [0, 1, 'white'],
  [-2, -2, 'mint'],
  [1, 1, 'mint'],
]
const isLit = (i: number, j: number) => lit.some(([a, b]) => a === i && b === j)

const RANGE = Array.from({ length: 28 }, (_, n) => n - 14)
const blocks = RANGE.flatMap((i) =>
  RANGE.filter((j) => !isLit(i, j)).map((j) => `translate(${at(i)} ${at(j)})`),
)
</script>

<template>
  <svg viewBox="-330 -330 660 660" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <path
        id="eixample-block"
        fill-rule="evenodd"
        d="M-25-41H25L41-25V25L25 41H-25L-41 25V-25ZM-14-23L-23-14V14L-14 23H14L23 14V-14L14-23Z"
      />
    </defs>
    <g transform="rotate(45)">
      <g class="city">
        <use v-for="t in blocks" :key="t" href="#eixample-block" :transform="t" />
      </g>
      <!-- Avinguda Diagonal -->
      <path d="M-1400-800L1400 320" class="avenue" />
      <g
        v-for="([i, j, tone], n) in lit"
        :key="`${i},${j}`"
        :transform="`translate(${at(i)} ${at(j)})`"
      >
        <CityBlock
          :tone="tone"
          :upright="-45"
          class="lit"
          :style="{ '--delay': `${300 + n * 90}ms` }"
        />
      </g>
    </g>
  </svg>
</template>

<style scoped>
.city {
  fill: #17573b;
}
.avenue {
  stroke: #0c3d29;
  stroke-width: 24;
}
/* Kvartalene starter i byens farge og lyses opp ett for ett. */
@media (prefers-reduced-motion: no-preference) {
  .lit :deep(path),
  .lit :deep(ellipse) {
    animation: light-up 0.5s ease-out var(--delay) backwards;
  }
}
@keyframes light-up {
  from {
    fill: #17573b;
    stroke: #17573b;
  }
}
</style>
