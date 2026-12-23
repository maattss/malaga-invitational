<script setup lang="ts">
// Forenklet kart over kysten fra Sitges til Cap de Creus. Alt plasseres med
// ekte koordinater, så avstandene mellom stedene er i riktig forhold.
type LonLat = [number, number]

const SCALE = 400
const project = ([lon, lat]: LonLat): [number, number] => [
  Math.round((lon - 1.8) * Math.cos((41.75 * Math.PI) / 180) * SCALE),
  Math.round((42.3 - lat) * SCALE),
]

const coast: LonLat[] = [
  [1.76, 41.22],
  [1.81, 41.235],
  [1.97, 41.26],
  [2.07, 41.28],
  [2.16, 41.34],
  [2.19, 41.38],
  [2.25, 41.44],
  [2.45, 41.53],
  [2.55, 41.58],
  [2.66, 41.61],
  [2.79, 41.67],
  [2.85, 41.7],
  [2.93, 41.72],
  [3.03, 41.78],
  [3.13, 41.85],
  [3.2, 41.89],
  [3.23, 41.95],
  [3.2, 42.05],
  [3.13, 42.12],
  [3.12, 42.22],
  [3.18, 42.26],
  [3.24, 42.24],
  [3.32, 42.32],
]
const coastPoints = coast.map((p) => project(p).join(' ')).join('L')

const emporda = project([3.1398, 42.0137])
const camiral = project([2.7662, 41.8584])
const verdi = project([2.098, 41.5557])
const barcelona = project([2.1696, 41.3864])
const airport = project([2.079, 41.2969])

const stays = [
  { at: emporda, label: 'Empordà', dx: -8, dy: -24 },
  { at: camiral, label: 'Camiral', dx: -14, dy: -12 },
  { at: verdi, label: 'Verdi', dx: -18, dy: 7 },
]
const landmarks = [
  { at: barcelona, label: 'Barcelona' },
  { at: airport, label: 'Flyplassen' },
]
const legs = [
  { from: emporda, to: camiral, time: '55 min', dy: -6 },
  { from: camiral, to: verdi, time: '1 t 5 min', dy: -6 },
  { from: verdi, to: barcelona, time: '30 min', dy: 16 },
].map((l) => ({
  ...l,
  x: (l.from[0] + l.to[0]) / 2 - 10,
  y: (l.from[1] + l.to[1]) / 2 + l.dy,
}))
</script>

<template>
  <figure>
    <svg
      viewBox="-10 0 470 440"
      role="img"
      aria-label="Kart: Empordà ligger lengst nord ved kysten, Camiral sør for Girona og Verdi like nord for Barcelona. Kjøretid Empordà til Camiral 55 minutter, Camiral til Verdi 1 time og 5 minutter, Verdi til Barcelona 30 minutter."
    >
      <path :d="`M${coastPoints}L480 -10L480 450L-20 450Z`" class="sea" />
      <path :d="`M${coastPoints}`" class="coast" />
      <g v-for="l in legs" :key="l.time">
        <path :d="`M${l.from.join(' ')}L${l.to.join(' ')}`" class="leg" />
        <text :x="l.x" :y="l.y" text-anchor="end" class="time">{{ l.time }}</text>
      </g>
      <g v-for="p in landmarks" :key="p.label">
        <circle :cx="p.at[0]" :cy="p.at[1]" r="6" class="dot" />
        <text :x="p.at[0] + 14" :y="p.at[1] + 7">{{ p.label }}</text>
      </g>
      <g v-for="s in stays" :key="s.label">
        <path
          d="M-7-12H7L12-7V7L7 12H-7L-12 7V-7Z"
          :transform="`translate(${s.at[0]} ${s.at[1]})`"
          class="stay"
        />
        <text :x="s.at[0] + s.dx" :y="s.at[1] + s.dy" text-anchor="end" class="name">
          {{ s.label }}
        </text>
      </g>
    </svg>
    <figcaption>
      Omtrentlig kjøretid uten kø. Beregnet med OSRM,
      <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer"
        >© OpenStreetMap</a
      >.
    </figcaption>
  </figure>
</template>

<style scoped>
svg {
  display: block;
  width: 100%;
  height: auto;
  color: #0a3323;
}
.sea {
  fill: #f0ae00;
}
.coast,
.leg {
  fill: none;
  stroke: currentcolor;
}
.coast {
  stroke-width: 1.5;
  stroke-linejoin: round;
}
.leg {
  stroke-width: 3;
}
.stay {
  fill: #ee3a2c;
  stroke: currentcolor;
  stroke-width: 3;
}
.dot {
  fill: #fff;
  stroke: currentcolor;
  stroke-width: 3;
}
text {
  font-size: 21px;
  font-weight: 500;
  fill: currentcolor;
}
.name {
  font-weight: 750;
}
.time {
  font-variant-numeric: tabular-nums;
}
figcaption {
  margin-top: 0.75rem;
  font-size: 0.875rem;
}
figcaption a {
  white-space: nowrap;
  text-decoration: underline;
  text-underline-offset: 0.2em;
}
@media (min-width: 800px) {
  text {
    font-size: 16px;
  }
}
</style>
