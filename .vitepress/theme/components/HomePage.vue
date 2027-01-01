<script setup lang="ts">
import { withBase } from 'vitepress'
import KilnRing from './KilnRing.vue'
import ReleaseStatus from './ReleaseStatus.vue'

const GITHUB = 'https://github.com/kilnos-labs/kiln-os'
// the released docs of the pages that aren't on this site
const DOCS = `${GITHUB}/blob/main/docs`

// Order: official first, then experimental, by maker and name. A printer goes
// in here when its port is in the kiln-os repository (README, "Printers");
// what each text says is in its guide and in the release notes.
const printers = [
  {
    name: 'Flashforge Adventurer 5X',
    status: 'Official',
    text: 'Stable releases, updates and a way back to stock.',
    link: { href: withBase('/docs/install'), label: 'Install guide' },
  },
  {
    name: 'Flashforge Creator 5 and 5 Pro',
    status: 'Experimental',
    text: 'Prints with all four tools on a test 5 Pro. Nobody has tried the release’s install files on a printer yet.',
    link: { href: `${DOCS}/creator5/first-install.md`, label: 'Install guide' },
  },
  {
    name: 'Flashforge Adventurer 5M and 5M Pro',
    status: 'Experimental',
    text: 'Runs beside Flashforge’s system. Prints on a test 5M; not tried on a 5M Pro yet.',
    link: { href: `${DOCS}/ad5m/README.md`, label: 'Install guide' },
  },
  {
    name: 'FLSUN T1 Pro and V400',
    status: 'Experimental',
    text: 'Runs from a microSD card, and FLSUN’s system stays on the printer. Not for the regular T1.',
    link: { href: `${DOCS}/flsun/install.md`, label: 'Install guide' },
  },
  {
    name: 'Snapmaker U1',
    status: 'Experimental',
    text: 'Keeps Snapmaker’s system in the other slot. Not for the newer main board with a GD32H757 chip.',
    link: { href: `${DOCS}/snapmakeru1/install.md`, label: 'Install guide' },
  },
  {
    name: 'Elegoo Neptune 4 Max',
    status: 'Experimental',
    text: 'Runs on a test printer. Releases have its update file, but no first-install file yet.',
    link: { href: `${DOCS}/neptune4max/README.md`, label: 'Port notes' },
  },
]
const changes = [
  {
    title: 'Open Klipper, top to bottom',
    text: 'Standard Klipper with Kiln patches on both boards, which Kiln OS flashes for you. The host is a Rust version of Klipper’s by default, and standard Klipper with Kiln patches takes over when your setup needs it.',
  },
  {
    title: 'Updates in a click',
    text: 'New releases install from Fluidd or the touch screen in a few minutes.',
  },
  {
    title: 'A spare system on board',
    text: 'A recovery system installs updates and takes over if a start fails. Your stock firmware is saved for the day you want it back.',
  },
  {
    title: 'Guided setup',
    text: 'The touch screen walks you through calibration and a first-layer test.',
  },
  {
    title: 'Color changes, your way',
    text: 'Tune swaps, measure the flush you really need and purge less filament. Stock behavior stays the default.',
  },
  {
    title: 'Coming from zMod?',
    text: 'Your zMod and Bambufy slicer profiles keep printing as they are.',
  },
]
const layers = [
  { name: 'Touch screen and web interface', state: 'HelixScreen, Fluidd and Moonraker', open: true },
  { name: 'Klipper', state: 'Standard Klipper with Kiln patches; the host is a Rust version by default', open: true },
  { name: 'Linux kernel', state: 'Kiln’s own, built from source', open: true },
  { name: 'Recovery system and updater', state: 'Kiln’s own', open: true },
  { name: 'Boot loader', state: 'Flashforge’s by default, and its kernel hands over to Kiln’s; Kiln’s mainline U-Boot is opt-in', open: false },
  { name: 'IFS firmware', state: 'Flashforge’s by default; Klipper firmware is opt-in', open: false },
]
const steps = [
  { title: 'Save your configs', text: 'Download your config folder from Fluidd or Mainsail if you want to keep it.' },
  { title: 'Prepare a USB stick', text: 'Unzip the install file onto a FAT32 stick.' },
  { title: 'Power on with the stick in', text: 'The installer runs by itself. Leave the printer on.' },
  { title: 'Say hello to Kiln OS', text: 'At “Done, restarting”, take the stick out. The setup wizard takes it from there.' },
]
</script>

<template>
  <main id="main" class="home">
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-text">
        <h1 id="hero-title">A whole open system for your 3D printer</h1>
        <p class="lede">
          Kiln OS is an open operating system that puts Klipper, Fluidd and the HelixScreen touch
          interface on your printer. It started on one Flashforge, and printer owners are bringing it to more.
        </p>
        <div class="actions">
          <a class="btn primary" :href="withBase('/docs/install')">Install on an AD5X</a>
          <a class="btn secondary" href="/sim/" target="_self">Try it in your browser</a>
          <a class="btn secondary" href="#printers-title">See all printers</a>
        </div>
        <ReleaseStatus />
        <p class="independent">
          An independent community project, not affiliated with or endorsed by any printer maker.
        </p>
      </div>
      <KilnRing class="hero-ring" />
    </section>

    <section class="band alt" aria-labelledby="printers-title">
      <div class="wrap">
        <h2 id="printers-title">Printers</h2>
        <ul class="printers">
          <li v-for="p in printers" :key="p.name">
            <h3>{{ p.name }}</h3>
            <p class="status">{{ p.status }}</p>
            <p>{{ p.text }}</p>
            <a class="more" :href="p.link.href">{{ p.link.label }}<span class="sr-only"> for the {{ p.name }}</span></a>
          </li>
        </ul>
        <p>
          Each experimental port was tested on one printer so far. Don’t use one on a printer you rely on.
          Read the whole guide first: it says what was tried and how to go back. Own a printer that isn’t here?
          <a class="more" :href="withBase('/docs/devices')">Bring Kiln OS to it with us</a>.
        </p>
      </div>
    </section>

    <section class="band" aria-labelledby="changes-title">
      <div class="wrap">
        <h2 id="changes-title">What you get on the AD5X</h2>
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

    <section class="band alt" aria-labelledby="plugins-title">
      <div class="wrap two">
        <div>
          <h2 id="plugins-title">Built for plugins</h2>
          <p>
            Notifications, timelapse, Spoolman, Happy Hare and more install from the touch screen.
            Some are made for one printer, others work on several. What the plugin API offers stays
            through every 1.x release, and updates keep your plugins, settings and prints.
          </p>
        </div>
        <ul class="kept">
          <li><a :href="withBase('/docs/plugins')">Browse the plugins</a></li>
          <li><a :href="withBase('/docs/plugin-first')">Write your first plugin</a></li>
        </ul>
      </div>
    </section>

    <section class="band" aria-labelledby="open-title">
      <div class="wrap two top">
        <div>
          <h2 id="open-title">Open, top to bottom</h2>
          <p>
            Everything Kiln OS ships is open source, so you can see what your printer does and
            change it. How much of the maker’s own software stays differs by printer. On the AD5X,
            Flashforge’s software still starts the printer and runs the IFS by default, and you can already
            opt in to open replacements.
          </p>
        </div>
        <ul class="layers" aria-label="What runs on the AD5X, and whether it is open source">
          <li v-for="l in layers" :key="l.name" :class="{ pending: !l.open }">
            <span class="badge">{{ l.open ? 'Open' : 'Opt-in' }}</span>
            <strong>{{ l.name }}</strong>
            <span class="state">{{ l.state }}</span>
          </li>
        </ul>
      </div>
    </section>

    <section class="band alt install" aria-labelledby="install-title">
      <div class="wrap">
        <h2 id="install-title">Install on an AD5X</h2>
        <p class="sub">From a USB stick, on stock firmware with or without zMod. No tools, no SSH. These steps and files are for the AD5X only.</p>
        <p class="risk">
          Kiln OS replaces your printer’s firmware and will likely void its warranty. It comes as is,
          without any warranty: use it at your own risk. First read
          <a :href="withBase('/docs/deviations-from-stock')">what changes and how to go back</a>.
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

    <section class="band" aria-labelledby="join-title">
      <div class="wrap two">
        <div>
          <h2 id="join-title">Join in</h2>
          <p>
            Kiln OS is made by printer owners in their spare time. Questions, ideas and bug reports
            are all welcome, and so are newcomers.
          </p>
        </div>
        <ul class="kept">
          <li><a href="https://discord.gg/nyAj7VY9Eh">Say hi on Discord</a></li>
          <li><a :href="GITHUB">Follow the code on GitHub</a></li>
          <li><a :href="withBase('/docs/plugin-first')">Write a plugin</a></li>
          <li><a :href="withBase('/docs/devices')">Port your printer</a></li>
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
.band.alt {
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

/* Printers: the official one across the top, the ports in two columns, a rule
   above each; the status is a word */
.printers {
  list-style: none;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: clamp(32px, 5vw, 72px);
  row-gap: 8px;
  margin: 32px 0 24px;
  padding: 0;
}
.printers li {
  padding: 20px 0 12px;
  border-top: 2px solid var(--vp-c-divider);
}
.printers li:first-child {
  grid-column: 1 / -1;
  border-top-color: var(--vp-c-brand-1);
}
.printers h3 {
  margin: 0;
  font-family: var(--kiln-font-display);
  font-weight: 700;
  font-size: 1.4rem;
  line-height: 1.2;
  color: var(--vp-c-text-1);
}
.band .printers p {
  margin: 6px 0 10px;
}
.band .printers p.status {
  font-weight: 600;
  font-size: 0.95rem;
  color: var(--vp-c-text-1);
}
.printers .more {
  display: inline-block;
  padding: 4px 0;
}
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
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
  .printers,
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
