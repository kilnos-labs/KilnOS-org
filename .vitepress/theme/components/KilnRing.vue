<script setup lang="ts">
// The logo's ring of four arcs, enlarged: each arc is one part of Kiln OS.
// The drawing is decorative (aria-hidden); the parts are a real list beside
// it. The arcs draw in once on load, unless reduced motion is set.
const parts = [
  { pos: 'tl', title: 'Plugins', text: 'From a tested catalog, or your own' },
  { pos: 'tr', title: 'Mainline Klipper', text: 'On the host and on both boards' },
  { pos: 'bl', title: 'Recovery system', text: 'Installs updates, makes backups' },
  { pos: 'br', title: 'Fluidd and HelixScreen', text: 'In the browser and on the panel' },
]
</script>

<template>
  <div class="kiln-ring">
    <svg class="ring" viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      <g class="arcs" fill="none" stroke-width="7">
        <path class="arc a1" pathLength="1" d="M62.4 14.06 A46 46 0 0 1 105.94 57.6" />
        <path class="arc a2" pathLength="1" d="M105.94 62.4 A46 46 0 0 1 62.4 105.94" />
        <path class="arc a3" pathLength="1" d="M57.6 105.94 A46 46 0 0 1 14.06 62.4" />
        <path class="arc a4" pathLength="1" d="M14.06 57.6 A46 46 0 0 1 57.6 14.06" />
      </g>
      <path
        class="k"
        d="M53.4 88H37.47V32H53.4ZM69.41 56.94 82.53 88H65.39L53.8 58.15 65.95 32H81.32Z"
      />
    </svg>
    <ul class="parts">
      <li v-for="p in parts" :key="p.pos" :class="p.pos">
        <strong>{{ p.title }}</strong>
        <span>{{ p.text }}</span>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.kiln-ring {
  display: grid;
  grid-template-columns: minmax(min-content, 1fr) auto minmax(min-content, 1fr);
  grid-template-rows: auto auto;
  align-items: center;
  column-gap: 20px;
  row-gap: 8px;
}
.ring {
  grid-column: 2;
  grid-row: 1 / span 2;
  width: clamp(170px, 19vw, 280px);
  height: auto;
}
.parts {
  display: contents;
  list-style: none;
  margin: 0;
  padding: 0;
}
.parts li {
  display: flex;
  flex-direction: column;
  gap: 2px;
  max-width: 16ch;
  line-height: 1.35;
}
.parts strong {
  font-family: var(--kiln-font-display);
  font-weight: 700;
  font-size: 1.2rem;
  color: var(--vp-c-text-1);
}
.parts span {
  font-size: 0.92rem;
  color: var(--vp-c-text-2);
}
.tl { grid-column: 1; grid-row: 1; justify-self: end; text-align: right; align-self: start; }
.bl { grid-column: 1; grid-row: 2; justify-self: end; text-align: right; align-self: end; }
.tr { grid-column: 3; grid-row: 1; align-self: start; }
.br { grid-column: 3; grid-row: 2; align-self: end; }

.arc {
  stroke: var(--vp-c-brand-1);
  stroke-dasharray: 1;
  stroke-dashoffset: 0;
  animation: draw 900ms cubic-bezier(0.65, 0, 0.35, 1) both;
}
.a2 { animation-delay: 140ms; }
.a3 { animation-delay: 280ms; }
.a4 { animation-delay: 420ms; }
.k {
  fill: var(--vp-c-text-1);
  animation: appear 500ms ease-out 700ms both;
}
@keyframes draw {
  from { stroke-dashoffset: 1; }
  to { stroke-dashoffset: 0; }
}
@keyframes appear {
  from { opacity: 0; }
  to { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) {
  .arc, .k { animation: none; }
}

/* Narrow screens: the ring on top, the four parts as a two-column list */
@media (max-width: 640px) {
  .kiln-ring {
    grid-template-columns: 1fr 1fr;
    column-gap: 24px;
    row-gap: 16px;
  }
  .ring {
    grid-column: 1 / span 2;
    grid-row: 1;
    width: min(220px, 60vw);
    justify-self: center;
  }
  .parts li { max-width: none; text-align: left; justify-self: start; align-self: start; }
  .tl { grid-column: 1; grid-row: 2; }
  .tr { grid-column: 2; grid-row: 2; }
  .bl { grid-column: 1; grid-row: 3; }
  .br { grid-column: 2; grid-row: 3; }
}
</style>
