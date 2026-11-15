# kilnos.org

The website of [Kiln OS](https://github.com/djvalic/kiln-os), open firmware
for the Flashforge Adventurer 5X: a VitePress site (Vue) with a home page of
its own and the Kiln OS documentation.

The documentation is not kept here. It is Kiln OS's `docs/`, copied in at
build time by `scripts/sync-docs.mjs`: links to files outside `docs/` go to
GitHub, and the sidebar follows `docs/README.md`. Fix the docs in
djvalic/kiln-os.

```
git clone --depth 1 https://github.com/djvalic/kiln-os kiln-os
npm ci
npm run dev       # http://localhost:5173, live reload
npm run build     # .vitepress/dist
npm run preview
```

`KILN_OS_DIR` points the build at another Kiln OS checkout.

`.github/workflows/pages.yml` builds and publishes the site with GitHub
Pages on each push and daily (for docs changes). `public/CNAME` holds the
domain.

The home page is in `.vitepress/theme/components/`. Design: the Kiln OS
brand's colours (polar night, frost and snow) and the Fira family,
self-hosted. No trackers and no third-party requests, except the release
status, which asks GitHub's API in the browser. Every text colour meets WCAG
2.2 AA (4.5:1) in both themes; code-theme colours below that are swapped at
build time (`config.mts`, `SWAP`).

Not affiliated with or endorsed by Flashforge. "Flashforge" and
"Adventurer 5X" are their trademarks.
