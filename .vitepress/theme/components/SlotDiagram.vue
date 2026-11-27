<script setup lang="ts">
// The printer's two eMMC system slots as Kiln OS uses them. A figure with
// a real caption; the slots are text, so nothing is told by colour alone.
</script>

<template>
  <figure class="slots">
    <div class="board" role="list" aria-label="The printer's two system slots">
      <div class="slot recovery" role="listitem">
        <span class="name">Slot A</span>
        <strong>Recovery system</strong>
        <span class="what">Installs updates, makes and restores backups, starts from USB</span>
      </div>
      <div class="slot main" role="listitem">
        <span class="name">Slot B</span>
        <strong>Kiln OS</strong>
        <span class="what">Klipper, Moonraker, Fluidd and the touch screen</span>
      </div>
      <div class="data" role="listitem">
        <span class="name">Data</span>
        <strong>Your configs, plugins and prints</strong>
        <span class="what">Kept across every update</span>
      </div>
    </div>
    <figcaption>
      Two systems, one printer. Each one updates the other, never itself, and your data stays where it is.
    </figcaption>
  </figure>
</template>

<style scoped>
.slots {
  margin: 0;
}
.board {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2px;
  border: 2px solid var(--vp-c-border);
  border-radius: 14px;
  overflow: hidden;
  background: var(--vp-c-border);
}
.slot,
.data {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 18px 20px 20px;
  background: var(--vp-c-bg-elv);
}
.data {
  grid-column: 1 / span 2;
  background: var(--vp-c-bg-soft);
}
.main {
  box-shadow: inset 0 6px 0 var(--vp-c-brand-1);
}
.recovery {
  box-shadow: inset 0 6px 0 var(--vp-c-text-3);
}
.name {
  font-size: 0.85rem;
  color: var(--vp-c-text-2);
}
strong {
  font-family: var(--kiln-font-display);
  font-size: 1.35rem;
  font-weight: 700;
  line-height: 1.2;
  color: var(--vp-c-text-1);
}
.what {
  font-size: 0.95rem;
  line-height: 1.45;
  color: var(--vp-c-text-2);
}
figcaption {
  margin-top: 12px;
  font-size: 0.92rem;
  color: var(--vp-c-text-2);
  max-width: 60ch;
}
@media (max-width: 480px) {
  .board { grid-template-columns: 1fr; }
  .data { grid-column: 1; }
}
</style>
