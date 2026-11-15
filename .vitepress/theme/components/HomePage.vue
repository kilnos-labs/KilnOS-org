<script setup lang="ts">
import { withBase } from 'vitepress'
import KilnRing from './KilnRing.vue'
import ReleaseStatus from './ReleaseStatus.vue'
import SlotDiagram from './SlotDiagram.vue'

const changes = [
  {
    title: 'Mainline Klipper everywhere',
    text: 'The host and both printer boards run mainline Klipper instead of a 2024 fork, with mainline’s TMC driver and hotend heating checks on. Kiln OS writes the board firmware itself.',
  },
  {
    title: 'Updates from Fluidd',
    text: 'A Kiln OS entry in Fluidd’s update manager installs each release through the recovery system in about three minutes.',
  },
  {
    title: 'A print start that measures',
    text: 'Every print probes a mesh of its own area and draws a prime line in front of the objects. From a cold bed it waits until the load cells say the plate has settled.',
  },
  {
    title: 'The IFS, tuned',
    text: 'Swap tuning, a measured colour-change flush and a sensor-checked purge that uses much less filament. The stock sequence stays the default.',
  },
  {
    title: 'A setup wizard',
    text: 'At first start the touch screen walks through time zone, self-check, PID, bed mesh, input shaper, IFS tuning and a first-layer Z offset test.',
  },
  {
    title: 'No Flashforge files in the images',
    text: 'Drivers, board tools and the stock kernel are copied from your own printer at install. Going back to stock is built in.',
  },
]

const steps = [
  {
    title: 'Back up your configs',
    text: 'Kiln OS starts with its own Klipper configuration. Download the config folder from Fluidd or Mainsail first if you want to keep it.',
  },
  {
    title: 'Fill a USB stick',
    text: 'Unzip kiln-os-<version>-install.zip into the top folder of a FAT32 stick. 256 MB is enough; with 2 GB the installer also backs up the printer first.',
  },
  {
    title: 'Start the printer with the stick in',
    text: 'The stock firmware runs the installer. The screen counts “Installing, step 1 of 6” and so on. Leave the printer on.',
  },
  {
    title: 'Let it restart into Kiln OS',
    text: 'At “Done, restarting”, take the stick out. The first start updates both boards; if the screen asks, switch off and on. Then the setup wizard opens.',
  },
]
</script>

<template>
  <main id="main" class="home">
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-text">
        <h1 id="hero-title">Open firmware for the Flashforge Adventurer 5X</h1>
        <p class="lede">
          Kiln OS replaces the stock system with mainline Klipper, Fluidd and the HelixScreen touch
          interface, and keeps a separate recovery system beside it that installs updates and makes backups.
        </p>
        <div class="actions">
          <a class="btn primary" :href="withBase('/docs/install')">Install Kiln OS</a>
          <a class="btn secondary" :href="withBase('/docs/')">Read the documentation</a>
        </div>
        <ReleaseStatus />
      </div>
      <KilnRing class="hero-ring" />
    </section>

    <section class="band slots" aria-labelledby="slots-title">
      <div class="wrap two">
        <div>
          <h2 id="slots-title">Two systems on one printer</h2>
          <p>
            Kiln OS uses the printer’s own two system slots: Kiln OS in one, a small recovery system
            in the other. Updates are installed by the recovery system, not over the system that is
            running.
          </p>
          <p>
            A start that doesn’t finish lands in recovery at the next power cycle. The stock system
            is saved when you install, and putting it back is one command.
          </p>
          <p><a class="more" :href="withBase('/docs/recovery-os')">How the recovery system works</a></p>
        </div>
        <SlotDiagram />
      </div>
    </section>

    <section class="band" aria-labelledby="changes-title">
      <div class="wrap">
        <h2 id="changes-title">What changes from stock</h2>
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
        <p class="sub">No tools and no SSH. You need an AD5X on its stock firmware, with or without zMod.</p>
        <p class="risk">
          Kiln OS replaces your printer’s firmware. It is provided as is, without any warranty, and
          you use it at your own risk. Before installing, read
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

    <section class="band stable" aria-labelledby="stable-title">
      <div class="wrap two">
        <div>
          <h2 id="stable-title">A base you can build on</h2>
          <p>
            From version 1.0, the interfaces below stay the same for every 1.x release. Plugins,
            slicer profiles, scripts and forks made for 1.0 keep working. New commands and endpoints
            can still arrive in any release.
          </p>
          <p><a class="more" :href="withBase('/docs/stability')">What stays the same in 1.x</a></p>
        </div>
        <ul class="kept">
          <li><a :href="withBase('/docs/plugin-api')">The plugin API</a></li>
          <li><a :href="withBase('/docs/api')">Kiln’s web API</a></li>
          <li><a :href="withBase('/docs/config-layout')">Your config files</a></li>
          <li><a :href="withBase('/docs/data-layout')">What lives on the data partition</a></li>
          <li><a :href="withBase('/docs/updates')">Updates, recovery and the release channels</a></li>
        </ul>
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
.band.slots,
.band.stable {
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
