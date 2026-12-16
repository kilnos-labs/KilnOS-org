<script setup lang="ts">
// The newest stable release and, if newer, the newest release candidate,
// read from GitHub in the browser. The page is built with a plain link to
// the releases, which stays when GitHub can't be reached.
import { onMounted, ref } from 'vue'

interface Release {
  tag_name: string
  html_url: string
  published_at: string
  prerelease: boolean
  draft: boolean
}

const RELEASES = 'https://github.com/kilnos-labs/kiln-os/releases'
const stable = ref<Release | null>(null)
const candidate = ref<Release | null>(null)

const date = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

onMounted(async () => {
  try {
    const r = await fetch('https://api.github.com/repos/kilnos-labs/kiln-os/releases?per_page=30', {
      headers: { Accept: 'application/vnd.github+json' },
    })
    if (!r.ok) return
    const list = ((await r.json()) as Release[]).filter((x) => !x.draft)
    stable.value = list.find((x) => !x.prerelease) ?? null
    const rc = list.find((x) => x.prerelease)
    if (rc && (!stable.value || rc.published_at > stable.value.published_at)) candidate.value = rc
  } catch {
    /* offline or rate-limited: the link below is enough */
  }
})
</script>

<template>
  <div class="release" aria-live="polite">
    <p v-if="stable">
      Latest release
      <a :href="stable.html_url">{{ stable.tag_name }}</a>,
      {{ date(stable.published_at) }}.
      <template v-if="candidate">
        Testing:
        <a :href="candidate.html_url">{{ candidate.tag_name }}</a>.
      </template>
    </p>
    <p v-else>
      Downloads and release notes are on
      <a :href="RELEASES">GitHub releases</a>.
    </p>
  </div>
</template>

<style scoped>
.release p {
  margin: 0;
  font-size: 0.95rem;
  color: var(--vp-c-text-2);
}
.release a {
  color: var(--vp-c-brand-1);
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 0.18em;
}
</style>
