<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import CityBlock from './CityBlock.vue'
import EixampleMap from './EixampleMap.vue'
import StayMap from './StayMap.vue'
import { courses, flights, hotels, teaser } from '@/data/teaser'

const now = ref(new Date())
let timer: number | undefined
onMounted(() => (timer = window.setInterval(() => (now.value = new Date()), 60_000)))
onUnmounted(() => window.clearInterval(timer))

// Safari på iPhone fyller feltet over siden, bak statuslinjen, og overscroll i begge ender
// med bakgrunnen på body. Den er grønn så lenge toppbildet vises, deretter lys som avslutningen.
const hero = ref<HTMLElement>()
let observer: IntersectionObserver | undefined
onMounted(() => {
  observer = new IntersectionObserver(([entry]) =>
    document.documentElement.classList.toggle('past-hero', !entry.isIntersecting),
  )
  if (hero.value) observer.observe(hero.value)
})
onUnmounted(() => {
  observer?.disconnect()
  document.documentElement.classList.remove('past-hero')
})

const countdown = computed(() => {
  const n = now.value
  const today = new Date(n.getFullYear(), n.getMonth(), n.getDate())
  // Avrunding tar høyde for overgangen til sommertid.
  const days = Math.round((teaser.start.getTime() - today.getTime()) / 86_400_000)
  if (days > 1) return `${days} dager igjen`
  if (days === 1) return 'Vi reiser i morgen'
  return today <= teaser.end ? 'Vi er i gang' : 'Takk for turen'
})

const totalRounds = courses.reduce((sum, c) => sum + c.rounds, 0)
</script>

<template>
  <main class="teaser font-display">
    <section ref="hero" class="hero">
      <EixampleMap class="map" />
      <div class="wrap hero-text">
        <h1>
          <span class="event">Málaga Invitational</span>
          <span class="city-name">Barcelona</span>
        </h1>
        <p class="dates">25. juni – 2. juli 2027</p>
        <p class="countdown">{{ countdown }}</p>
      </div>
    </section>

    <section class="wrap rounds" aria-labelledby="runder">
      <h2 id="runder">{{ totalRounds }} runder på seks dager</h2>
      <ul>
        <li v-for="c in courses" :key="c.name" v-reveal>
          <div class="tiles" aria-hidden="true">
            <svg v-for="n in c.rounds" :key="n" viewBox="-42 -42 84 84">
              <CityBlock :tone="c.tone" />
            </svg>
          </div>
          <div>
            <h3>{{ c.name }}</h3>
            <p>{{ c.claim }}</p>
            <a
              v-if="c.url"
              :href="c.url"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="`Se banen: ${c.name} (åpnes i ny fane)`"
            >
              Se banen
            </a>
          </div>
          <p class="count">{{ c.rounds }} runder</p>
        </li>
      </ul>
    </section>

    <section class="flights" aria-labelledby="fly">
      <div class="wrap">
        <h2 id="fly">Direkte fra Stavanger</h2>
        <p class="lead">Vi flyr med Norwegian begge veier.</p>
        <ul>
          <li v-for="f in flights" :key="f.label">
            <p class="leg">{{ f.label }}, {{ f.date.toLowerCase() }}</p>
            <div class="route">
              <p>
                <time>{{ f.departs }}</time>
                {{ f.from }}
              </p>
              <span class="line" aria-hidden="true" />
              <p>
                <time>{{ f.arrives }}</time>
                {{ f.to }}
              </p>
            </div>
          </li>
        </ul>
      </div>
    </section>

    <section class="hotel" aria-labelledby="hotell">
      <div class="wrap hotel-grid">
        <div class="hotel-intro">
          <h2 id="hotell">Tre steder å bo</h2>
          <p class="lead">Dette er planen så langt. Rekkefølgen kommer senere.</p>
        </div>
        <ul>
          <li v-for="h in hotels" :key="h.name">
            <h3>{{ h.name }}</h3>
            <p>{{ h.place }}</p>
          </li>
        </ul>
        <StayMap class="hotel-map" />
      </div>
    </section>

    <footer class="more">
      <div class="wrap">
        <h2>Mer info kommer</h2>
        <p>Tee-times og resten av programmet legges ut her når det er klart.</p>
      </div>
    </footer>
  </main>
</template>

<style scoped>
.teaser {
  --ink: #0a3323;
  --street: #0c3d29;
  --paper: #edf2ee;
  background: var(--paper);
  color: var(--ink);
  line-height: 1.5;
}
.wrap {
  width: 100%;
  max-width: 1200px;
  margin-inline: auto;
  padding-inline: max(1.5rem, env(safe-area-inset-left));
}
h1,
h2,
h3 {
  text-wrap: balance;
}
h2 {
  font-size: clamp(2.125rem, 5vw, 3.5rem);
  font-weight: 750;
  font-stretch: 80%;
  line-height: 1.02;
  letter-spacing: -0.02em;
}

/* Hero */
.hero {
  position: relative;
  display: flex;
  flex-direction: column;
  /* Fyller også bak verktøylinjen i Safari, mens teksten holder seg over den. */
  --below-lvh: 0px;
  min-height: calc(100lvh + var(--below-lvh));
  padding-bottom: calc(100lvh - 100svh + var(--below-lvh));
  overflow: hidden;
  background: #0c3d29;
  color: #fff;
}
/* I stående format viser Safari på iPhone 58 px av siden nedenfor 100lvh (målt i iOS 27.3).
   Uten tillegget blir det en lys stripe bak verktøylinjen. */
@supports (-webkit-touch-callout: none) {
  @media (orientation: portrait) {
    .hero {
      --below-lvh: 64px;
    }
  }
}
.map {
  flex: 1 1 0;
  width: 100%;
  min-height: 15rem;
}
.hero-text {
  position: relative;
  padding-block: 1.75rem calc(2rem + env(safe-area-inset-bottom));
}
.city-name,
.event {
  display: block;
  font-stretch: 75%;
}
.city-name {
  margin-left: -0.04em;
  font-size: clamp(4rem, 23vw, 7rem);
  font-weight: 800;
  line-height: 0.85;
  letter-spacing: -0.015em;
}
.event {
  margin-bottom: 0.35em;
  font-size: clamp(1.75rem, 8.5vw, 3rem);
  font-weight: 600;
  line-height: 1;
  color: #ffc629;
}
.dates {
  margin-top: 1.5rem;
  font-size: clamp(1.25rem, 2vw, 1.625rem);
  font-weight: 600;
}
.countdown {
  font-size: clamp(1.125rem, 1.6vw, 1.25rem);
  color: #c4e3d0;
  font-variant-numeric: tabular-nums;
}
@media (min-width: 1000px), (min-width: 640px) and (orientation: landscape) {
  .hero {
    justify-content: center;
  }
  .map {
    position: absolute;
    inset: 0 0 0 auto;
    width: 56%;
    height: 100%;
    /* Bygrunnen fortsetter bak teksten; .hero klipper den. */
    overflow: visible;
  }
  .city-name {
    font-size: clamp(6rem, 15.5vw, 13rem);
  }
}

/* Runder */
.rounds {
  padding-block: clamp(4rem, 10vw, 8rem);
}
.rounds ul {
  margin-top: clamp(2rem, 5vw, 4rem);
}
.rounds li {
  display: grid;
  gap: 1rem;
  padding-block: 1.75rem;
  border-top: 2px solid var(--ink);
}
.tiles {
  display: flex;
  gap: 0.375rem;
}
.tiles svg {
  width: 3.75rem;
  height: 3.75rem;
}
h3 {
  font-size: clamp(1.5rem, 3vw, 2.125rem);
  font-weight: 700;
  font-stretch: 85%;
  line-height: 1.1;
}
.rounds li p {
  margin-top: 0.375rem;
  max-width: 34rem;
  font-size: 1.125rem;
  color: #2f5544;
}
.rounds li a {
  display: inline-block;
  padding-block: 0.625rem;
  font-size: 1.125rem;
  font-weight: 650;
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 0.25em;
}
.rounds li a:hover {
  text-decoration-color: #ee3a2c;
}
.rounds li a:focus-visible {
  outline: 3px solid var(--ink);
  outline-offset: 2px;
}
.rounds li .count {
  margin-top: 0;
  font-weight: 700;
  color: var(--ink);
}
@media (min-width: 800px) {
  .rounds li {
    grid-template-columns: 17rem 1fr auto;
    align-items: center;
    gap: 2rem;
  }
  .tiles svg {
    width: 5rem;
    height: 5rem;
  }
}

/* Fly */
.flights {
  padding-block: clamp(3.5rem, 8vw, 6rem);
  background: #0c3d29;
  color: #fff;
}
.lead {
  margin-top: 1rem;
}
.flights ul {
  display: grid;
  gap: 2.5rem;
  margin-top: clamp(2rem, 5vw, 3.5rem);
}
.leg {
  font-size: 1.125rem;
  font-weight: 600;
  color: #ffc629;
}
.route {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-top: 0.5rem;
  font-size: 1.125rem;
}
.route time {
  display: block;
  font-size: clamp(2.75rem, 6vw, 4.5rem);
  font-weight: 750;
  font-stretch: 75%;
  line-height: 1;
  font-variant-numeric: tabular-nums;
}
.line {
  flex: 1;
  max-width: 8rem;
  height: 2px;
  background: #8edbab;
}

/* Hotell */
.hotel {
  background: #ffc629;
}
.hotel-grid {
  display: grid;
  gap: 1.25rem;
  padding-block: clamp(3.5rem, 8vw, 6rem);
}
.lead,
.more p {
  max-width: 32rem;
  font-size: clamp(1.125rem, 2vw, 1.375rem);
}
@media (min-width: 800px) {
  .hotel-grid {
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
  }
  .flights ul {
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
  }
}

.hotel-map {
  order: 1;
}
.hotel ul {
  order: 2;
}
@media (min-width: 800px) {
  .hotel-grid {
    grid-template-rows: auto 1fr;
    gap: 2.5rem 4rem;
  }
  .hotel-map {
    grid-area: 1 / 2 / 3 / 3;
  }
}
.hotel li {
  padding-block: 1.25rem;
  border-top: 2px solid var(--ink);
}
.hotel li p {
  margin-top: 0.25rem;
  font-size: 1.125rem;
}

/* Avslutning */
.more {
  padding-block: clamp(4rem, 9vw, 7rem) calc(clamp(4rem, 9vw, 7rem) + env(safe-area-inset-bottom));
}
.more p {
  margin-top: 1rem;
}
</style>
