<script setup lang="ts">
import type { BlockTone } from '@/data/teaser'

// Et kvartal fra Eixample: firkant med avskårne hjørner og grønn bakgård.
// Tegnes rundt (0,0) så det kan plasseres både i kartet og alene.
defineProps<{ tone: BlockTone; upright?: number }>()

const OUTER = 'M-25-41H25L41-25V25L25 41H-25L-41 25V-25Z'
</script>

<template>
  <g :class="['city-block', tone]">
    <path :d="OUTER" class="roof" />
    <path :d="OUTER" transform="scale(.62)" class="yard" />
    <g :transform="`rotate(${upright ?? 0})`">
      <ellipse cx="0" cy="13" rx="8" ry="2.6" class="hole" />
      <path d="M0 13V-17" class="pole" />
      <path d="M0-17L15-11.500L0-6Z" class="pennant" />
    </g>
  </g>
</template>

<style scoped>
.yellow {
  --tone: #ffc629;
}
.red {
  --tone: #ee3a2c;
}
.white {
  --tone: #ffffff;
}
.mint {
  --tone: #8edbab;
}
.roof,
.pennant {
  fill: var(--tone);
}
.yard {
  fill: #0f7a48;
}
.hole {
  fill: #0a3323;
}
.pole {
  stroke: #fff;
  stroke-width: 2;
  stroke-linecap: round;
}
</style>
