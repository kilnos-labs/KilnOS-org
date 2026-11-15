import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'

import '@fontsource/fira-sans/latin-400.css'
import '@fontsource/fira-sans/latin-400-italic.css'
import '@fontsource/fira-sans/latin-600.css'
import '@fontsource/fira-sans-extra-condensed/latin-700.css'
import '@fontsource/fira-sans-extra-condensed/latin-800.css'
import '@fontsource/fira-code/latin-400.css'
import './style.css'

import HomePage from './components/HomePage.vue'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('HomePage', HomePage)
  },
} satisfies Theme
