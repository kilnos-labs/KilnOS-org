<script setup lang="ts">
import { withBase } from 'vitepress'
import KilnRing from './KilnRing.vue'
import ReleaseStatus from './ReleaseStatus.vue'
import SlotDiagram from './SlotDiagram.vue'

const layers = [
  { name: 'Touch screen and web interface', state: 'HelixScreen, Fluidd and Moonraker', open: true },
  { name: 'Klipper', state: 'Mainline, on the host', open: true },
  { name: 'Printer and toolhead boards', state: 'Mainline Klipper firmware, built from source', open: true },
  { name: 'Linux kernel', state: 'Kiln’s own, built from source', open: true },
  { name: 'Recovery system and updater', state: 'Kiln’s own', open: true },
  { name: 'Boot loader', state: 'Flashforge’s starts the printer by default. Kiln’s mainline U-Boot is an opt-in', open: false },
  { name: 'IFS firmware', state: 'Flashforge’s today. Open Klipper firmware is in the works', open: false },
]
const changes = [
  {
    title: 'Mainline Klipper, top to bottom',
    text: 'The printer and both of its boards run current mainline Klipper, not a 2024 fork. Kiln OS flashes the boards for you and runs its own Linux kernel, built from source.',
  },
  {
    title: 'Updates in a click',
    text: 'New releases show up in Fluidd’s update manager. Click update, and a few minutes later you’re on the new version. Klipper and Moonraker get tested updates between releases too.',
  },
  {
    title: 'Print starts that fit the print',
    text: 'Each print meshes only the area it uses and lays a prime line right in front of your parts. From a cold bed it waits for the plate to settle, for a soak time you can measure on your own printer.',
  },
  {
    title: 'Colour changes, your way',
    text: 'Tune swaps for your filaments, measure how much flush a colour change really needs, and turn on a sensor-checked purge that uses far less filament. Prefer stock behaviour? It’s the default.',
  },
  {
    title: 'Guided setup',
    text: 'On first start the touch screen walks you through it all: touch calibration, nozzle, PID, bed mesh, input shaper, your IFS spools, the purge box and a first-layer test.',
  },
  {
    title: 'Cameras and sound',
    text: 'Stream up to two USB cameras to Fluidd. The speaker plays chimes on print events, M300 tones and your own MIDI files.',
  },
  {
    title: 'Coming from zMod?',
    text: 'Your zMod and Bambufy slicer profiles keep printing as they are, and Kiln OS picks up your zMod plugin settings on its first start.',
  },
  {
    title: 'Nothing of Flashforge’s inside',
    text: 'Kiln OS ships no Flashforge files. What it needs from stock is copied from your own printer during install, and your stock firmware is kept for the day you want it back.',
  },
]
const steps = [
  {
    title: 'Save your configs',
    text: 'Kiln OS starts with a fresh Klipper configuration. To keep yours, download the config folder from Fluidd or Mainsail first.',
  },
  {
    title: 'Prepare a USB stick',
    text: 'Unzip kiln-os-<version>-install.zip onto a FAT32 stick. 256 MB is enough; give it 2 GB and the installer backs up your printer too.',
  },
  {
    title: 'Power on with the stick in',
    text: 'The stock firmware finds the installer and runs it. The screen counts through six steps. Leave the printer on.',
  },
  {
    title: 'Say hello to Kiln OS',
    text: 'At “Done, restarting”, take the stick out. If the screen asks, switch the printer off and on. The setup wizard takes it from there.',
  },
]
</script>

<template>
  <main id="main" class="home">
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-text">
        <h1 id="hero-title">A whole open system for the Adventurer 5X</h1>
        <p class="lede">
          Kiln OS isn’t a mod on top of Flashforge’s software. It replaces all of it, from the
          kernel to the touch screen, so community plugins have solid ground to build on.
        </p>
        <div class="actions">
          <a class="btn primary" :href="withBase('/docs/install')">Install Kiln OS</a>
          <a class="btn secondary" :href="withBase('/docs/')">Read the documentation</a>
        </div>
        <ReleaseStatus />
        <p class="independent">
          An independent community project. Not made by, affiliated with or endorsed by Flashforge.
          Installing this OS will likely void your warranty. Use at your own risk.
        </p>
      </div>
      <KilnRing class="hero-ring" />
    </section>

    <section class="band platform" aria-labelledby="platform-title">
      <div class="wrap">
        <div class="two top">
          <div>
            <h2 id="platform-title">Why it’s not a mod</h2>
            <p>
              A mod adds to the firmware your printer came with, and has to work around whatever
              is underneath. Kiln OS starts from an empty page: the kernel, the board firmware,
              Klipper, the screen, the updater and the recovery system are all built together, in
              the open.
            </p>
            <p>
              That full creative control is the point. Plugins can go deep, even replacing how the
              IFS is driven, and still fit cleanly into the rest of the system.
            </p>
          </div>
          <dl class="pillars">
            <div>
              <dt>A plugin API that holds still</dt>
              <dd>Plugins say which API they were written for. Every 1.x release keeps it, so a plugin made for 1.0 keeps loading.</dd>
            </div>
            <div>
              <dt>Plugins that know about each other</dt>
              <dd>A plugin can declare what it conflicts with, or that it drives the IFS, and Kiln OS won’t load a clashing pair.</dd>
            </div>
            <div>
              <dt>Updates that leave plugins alone</dt>
              <dd>An update replaces the system image. Your plugins, configs and prints live on their own partition and stay put.</dd>
            </div>
            <div>
              <dt>A tested catalog, and room for yours</dt>
              <dd>Notifications, timelapse and Spoolman install from the touch screen and are tested with each release. A template, offline tests and a checker get your own started.</dd>
            </div>
          </dl>
        </div>
        <ul class="kept links">
          <li><a :href="withBase('/docs/plugins')">Browse the plugins</a></li>
          <li><a :href="withBase('/docs/plugin-first')">Write your first plugin</a></li>
          <li><a :href="withBase('/docs/plugin-api')">The plugin API</a></li>
          <li><a :href="withBase('/docs/stability')">What stays the same in 1.x</a></li>
        </ul>
      </div>
    </section>

    <section class="band open" aria-labelledby="open-title">
      <div class="wrap two top">
        <div>
          <h2 id="open-title">The peace of mind of open source</h2>
          <p>
            Everything Kiln OS ships is open source. You can read what your printer is doing, change
            it, and keep it running long after anyone stops shipping updates. No black boxes to
            trust, no lock-in.
          </p>
          <p>
            Two pieces still come from Flashforge: the boot loader that starts the printer and the
            firmware inside the IFS. Open replacements for both are on their way, and Kiln’s own
            boot loader, built on mainline U-Boot, is already an option.
          </p>
          <p><a class="more" :href="withBase('/docs/own-boot-loader')">About Kiln’s own boot loader</a></p>
        </div>
        <ul class="layers" aria-label="What runs on the printer, and whether it is open source">
          <li v-for="l in layers" :key="l.name" :class="{ pending: !l.open }">
            <span class="badge">{{ l.open ? 'Open' : 'In progress' }}</span>
            <strong>{{ l.name }}</strong>
            <span class="state">{{ l.state }}</span>
          </li>
        </ul>
      </div>
    </section>

    <section class="band slots" aria-labelledby="slots-title">
      <div class="wrap two">
        <div>
          <h2 id="slots-title">A spare system, always on board</h2>
          <p>
            Your AD5X has two system slots. Kiln OS lives in one and a small recovery system in the
            other, so updates are installed from recovery, never over the system you print with.
          </p>
          <p>
            If Kiln OS ever fails to start, the next power cycle brings you to recovery. Your stock
            firmware is saved at install, and Return to Flashforge firmware in the settings puts it
            back.
          </p>
          <p><a class="more" :href="withBase('/docs/recovery-os')">How the recovery system works</a></p>
        </div>
        <SlotDiagram />
      </div>
    </section>

    <section class="band changes-band" aria-labelledby="changes-title">
      <div class="wrap">
        <h2 id="changes-title">What you get</h2>
        <dl class="changes">
          <div v-for="c in changes" :key="c.title">
            <dt>{{ c.title }}</dt>
            <dd>{{ c.text }}</dd>
          </div>
        </dl>
        <p>
          <a class="more" :href="withBase('/docs/deviations-from-stock')">Every difference from stock, and how to go back</a>
        </p>
      </div>
    </section>

    <section class="band install" aria-labelledby="install-title">
      <div class="wrap">
        <h2 id="install-title">Install from a USB stick</h2>
        <p class="sub">No tools, no SSH, no opening the printer. Any AD5X on stock firmware will do, with or without zMod.</p>
        <p class="risk">
          Kiln OS replaces your printer’s firmware. It is an independent community project:
          Flashforge has no part in it and does not endorse it. Installing it will likely void your
          printer’s warranty. It is provided as is, without any warranty, and you use it at your own
          risk. Before installing, read
          <a :href="withBase('/docs/deviations-from-stock')">what changes from stock and how to go back</a>.
        </p>
        <ol class="steps">
          <li v-for="s in steps" :key="s.title">
            <h3>{{ s.title }}</h3>
            <p>{{ s.text }}</p>
          </li>
        </ol>
        <p>
          <a class="btn primary" :href="withBase('/docs/install')">Read the full install guide</a>
        </p>
      </div>
    </section>

  </main>
</template>

<style scoped>
.home {
  --gutter: clamp(20px, 5vw, 64px);
}
.wrap,
.hero {
  max-width: 1180px;
  margin: 0 auto;
  padding-left: var(--gutter);
  padding-right: var(--gutter);
}

/* Hero: the headline is the type moment; the ring is the picture */
.hero {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: clamp(32px, 5vw, 72px);
  align-items: center;
  padding-top: clamp(48px, 9vw, 120px);
  padding-bottom: clamp(56px, 9vw, 120px);
}
h1 {
  margin: 0;
  font-family: var(--kiln-font-display);
  font-weight: 800;
  font-size: clamp(2.6rem, 5.4vw, 4.75rem);
  line-height: 0.98;
  letter-spacing: -0.005em;
  color: var(--vp-c-text-1);
  max-width: 15ch;
  text-wrap: balance;
}
.lede {
  margin: 28px 0 0;
  font-size: clamp(1.1rem, 1.6vw, 1.3rem);
  line-height: 1.6;
  color: var(--vp-c-text-2);
  max-width: 46ch;
}
.independent {
  margin: 10px 0 0;
  font-size: 0.95rem;
  line-height: 1.5;
  color: var(--vp-c-text-2);
}
.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin: 32px 0 20px;
}
.btn {
  display: inline-flex;
  align-items: center;
  min-height: 48px;
  padding: 0 22px;
  border-radius: 10px;
  font-weight: 600;
  font-size: 1rem;
  text-decoration: none;
  border: 2px solid transparent;
  transition: background-color 0.2s, border-color 0.2s, color 0.2s;
}
.btn.primary {
  background: var(--vp-button-brand-bg);
  color: var(--vp-button-brand-text);
}
.btn.primary:hover {
  background: var(--vp-button-brand-hover-bg);
  color: var(--vp-button-brand-hover-text);
}
.btn.secondary {
  border-color: var(--vp-c-border);
  color: var(--vp-c-text-1);
}
.btn.secondary:hover {
  border-color: var(--vp-c-brand-1);
}

/* Bands: one background step per section, no card grid */
.band {
  padding: clamp(56px, 8vw, 104px) 0;
  border-top: 1px solid var(--vp-c-divider);
}
.band.platform,
.band.slots,
.band.install {
  background: var(--vp-c-bg-alt);
}
h2 {
  margin: 0 0 20px;
  font-family: var(--kiln-font-display);
  font-weight: 800;
  font-size: clamp(2rem, 3.6vw, 3rem);
  line-height: 1.05;
  color: var(--vp-c-text-1);
}
.band p {
  margin: 0 0 16px;
  font-size: 1.06rem;
  line-height: 1.7;
  color: var(--vp-c-text-2);
  max-width: 62ch;
}
.two.top {
  align-items: start;
}
.pillars {
  margin: 0;
}
.pillars div {
  padding: 16px 0 14px;
  border-top: 2px solid var(--vp-c-divider);
}
.pillars dt {
  font-family: var(--kiln-font-display);
  font-weight: 700;
  font-size: 1.25rem;
  line-height: 1.2;
  color: var(--vp-c-text-1);
}
.pillars dd {
  margin: 6px 0 0;
  font-size: 1rem;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}
.kept.links {
  margin-top: 40px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  column-gap: 32px;
  border-top: none;
}
.kept.links a {
  font-size: 1.15rem;
}
.layers {
  list-style: none;
  margin: 0;
  padding: 0;
}
.layers li {
  display: grid;
  grid-template-columns: 6.5rem minmax(0, 1fr);
  column-gap: 16px;
  padding: 12px 0;
  border-top: 2px solid var(--vp-c-divider);
}
.layers .badge {
  grid-row: span 2;
  align-self: start;
  justify-self: start;
  padding: 2px 10px;
  border-radius: 999px;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--vp-c-bg);
  background: var(--vp-c-brand-1);
}
.layers li.pending .badge {
  color: var(--vp-c-text-1);
  background: transparent;
  border: 1.5px dashed var(--vp-c-text-2);
}
.layers strong {
  font-family: var(--kiln-font-display);
  font-weight: 700;
  font-size: 1.1rem;
  color: var(--vp-c-text-1);
}
.layers .state {
  font-size: 0.95rem;
  line-height: 1.5;
  color: var(--vp-c-text-2);
}
.two {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: clamp(32px, 5vw, 72px);
  align-items: center;
}
.more {
  color: var(--vp-c-brand-1);
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 0.2em;
}

/* What changes: a definition list in two columns, rule above each term */
.changes {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: clamp(32px, 5vw, 72px);
  row-gap: 8px;
  margin: 36px 0 28px;
}
.changes div {
  padding: 20px 0 16px;
  border-top: 2px solid var(--vp-c-divider);
}
.changes dt {
  font-family: var(--kiln-font-display);
  font-weight: 700;
  font-size: 1.4rem;
  line-height: 1.2;
  color: var(--vp-c-text-1);
}
.changes dd {
  margin: 8px 0 0;
  font-size: 1.02rem;
  line-height: 1.65;
  color: var(--vp-c-text-2);
  max-width: 54ch;
}

/* The risk notice: a ruled block, readable without colour */
.band p.risk {
  margin: 20px 0 0;
  padding: 14px 18px;
  border-left: 4px solid var(--vp-c-text-2);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  max-width: 70ch;
}
.risk a {
  color: var(--vp-c-brand-1);
  text-decoration: underline;
  text-underline-offset: 0.18em;
}

/* Install: a real sequence, so it is numbered */
.sub {
  margin-top: -4px;
}
.steps {
  list-style: none;
  counter-reset: step;
  margin: 36px 0 36px;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: clamp(20px, 3vw, 36px);
}
.steps li {
  counter-increment: step;
  position: relative;
  padding-top: 64px;
}
.steps li::before {
  content: counter(step);
  position: absolute;
  top: 0;
  left: 0;
  font-family: var(--kiln-font-display);
  font-weight: 800;
  font-size: 3.2rem;
  line-height: 1;
  color: var(--vp-c-brand-1);
}
.steps h3 {
  margin: 0 0 8px;
  font-family: var(--kiln-font-display);
  font-weight: 700;
  font-size: 1.3rem;
  line-height: 1.2;
  color: var(--vp-c-text-1);
}
.steps p {
  font-size: 1rem;
  line-height: 1.6;
  margin: 0;
}

/* Stable interfaces */
.kept {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 2px solid var(--vp-c-divider);
}
.kept li {
  border-bottom: 2px solid var(--vp-c-divider);
}
.kept a {
  display: block;
  padding: 16px 4px;
  font-family: var(--kiln-font-display);
  font-weight: 700;
  font-size: 1.35rem;
  color: var(--vp-c-text-1);
  text-decoration: none;
}
.kept a:hover {
  color: var(--vp-c-brand-1);
  text-decoration: underline;
  text-underline-offset: 0.18em;
}

@media (max-width: 960px) {
  .hero,
  .two {
    grid-template-columns: minmax(0, 1fr);
  }
  .hero-ring {
    max-width: 640px;
  }
  .steps {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 640px) {
  .changes,
  .steps {
    grid-template-columns: minmax(0, 1fr);
  }
  .steps li {
    padding-top: 0;
    padding-left: 56px;
  }
  .steps li::before {
    font-size: 2.4rem;
  }
}
</style>
