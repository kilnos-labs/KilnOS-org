import { defineConfig } from 'vitepress'
import sidebar from './sidebar.json' with { type: 'json' }

const GITHUB = 'https://github.com/kilnos-labs/kiln-os'

// A few token colours of the two code themes are below 4.5:1 on the code
// background (WCAG 1.4.3). Swap just those for darker (light theme) or
// lighter (dark theme) versions of the same hue.
const SWAP: Record<string, string> = {
  '--shiki-light:#D73A49': '--shiki-light:#B31D28',
  '--shiki-light:#E36209': '--shiki-light:#A63C00',
  '--shiki-light:#6A737D': '--shiki-light:#57606A',
  '--shiki-dark:#616E88': '--shiki-dark:#A8B1C4',
}
const contrast = {
  name: 'kiln-contrast',
  span(node: { properties: Record<string, unknown> }) {
    const style = node.properties.style
    if (typeof style !== 'string') return
    node.properties.style = style.replace(/--shiki-(light|dark):#[0-9A-Fa-f]{6}/g, (m) => SWAP[m.replace(/#\w+$/, (h) => h.toUpperCase())] ?? m)
  },
}
const description =
  'Kiln OS is an open operating system for 3D printers: Klipper, Fluidd and a modern touch screen. Released for the Flashforge Adventurer 5X, with experimental ports for more Flashforge, FLSUN, Snapmaker and Elegoo printers. An independent community project, not affiliated with any printer maker.'

export default defineConfig({
  lang: 'en-US',
  title: 'Kiln OS',
  titleTemplate: ':title | Kiln OS',
  description,
  cleanUrls: true,
  lastUpdated: false,
  srcExclude: ['README.md', 'scripts/**', 'kiln-os/**', 'kiln-sim/**', 'kiln-sim-next/**'],
  sitemap: { hostname: 'https://kilnos.org' },
  // the local search index is the one large chunk; it loads only when
  // search is opened
  vite: { build: { chunkSizeWarningLimit: 700 } },

  head: [
    ['link', { rel: 'icon', href: '/favicon.ico', sizes: '48x48' }],
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/kiln-mark.svg' }],
    ['link', { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }],
    ['meta', { name: 'theme-color', content: '#2E3440' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'Kiln OS' }],
    ['meta', { property: 'og:title', content: 'Kiln OS: a whole open system for your 3D printer' }],
    ['meta', { property: 'og:description', content: description }],
    ['meta', { property: 'og:url', content: 'https://kilnos.org/' }],
  ],

  markdown: {
    theme: { light: 'github-light', dark: 'nord' },
    codeTransformers: [contrast],
  },

  themeConfig: {
    logo: { src: '/kiln-mark.svg', alt: '' },
    siteTitle: 'Kiln OS',

    nav: [
      { text: 'Install (AD5X)', link: '/docs/install', activeMatch: '^/docs/install' },
      { text: 'Docs', link: '/docs/', activeMatch: '^/docs/(?!install)' },
      { text: 'Plugins', link: '/docs/plugins', activeMatch: '^/docs/plugin' },
      // the simulator is its own page (built from kilnos-labs/kiln-sim into
      // /sim/), loaded only when opened; target keeps the site's router off it
      { text: 'Try it', link: '/sim/', target: '_self' },
      { text: 'Releases', link: `${GITHUB}/releases` },
    ],

    sidebar: { '/docs/': sidebar },

    socialLinks: [
      { icon: 'github', link: GITHUB, ariaLabel: 'Kiln OS on GitHub' },
      { icon: 'discord', link: 'https://discord.gg/nyAj7VY9Eh', ariaLabel: 'Kiln OS on Discord' },
    ],

    search: { provider: 'local' },

    editLink: {
      // serialized into the client bundle: no outside variables
      pattern: ({ filePath }) =>
        'https://github.com/kilnos-labs/kiln-os/blob/main/' +
        (filePath === 'docs/index.md' ? 'docs/README.md' : filePath),
      text: 'View this page on GitHub',
    },

    outline: { level: [2, 3], label: 'On this page' },
    docFooter: { prev: 'Previous page', next: 'Next page' },
    returnToTopLabel: 'Back to top',
    sidebarMenuLabel: 'Pages',
    darkModeSwitchLabel: 'Dark mode',
    externalLinkIcon: true,

    footer: {
      message:
        'Kiln OS is an independent community project. It is not affiliated with, endorsed by or sponsored by Flashforge, Elegoo, FLSUN, Snapmaker or any other printer maker. Their names and their printers’ names are trademarks of their owners, used here only to name the printers Kiln OS runs on. Free software under the GNU GPL v3, provided as is, without warranty: use at your own risk.',
      copyright: 'Kiln OS contributors',
    },
  },
})
