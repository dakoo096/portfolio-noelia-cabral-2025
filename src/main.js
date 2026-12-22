import { createApp } from 'vue'
import App from './App.vue'

import './assets/animations.css'
import './assets/boxicons.min.css'
import './assets/main.css'

import router from './router'
import { i18n } from './i18n'

const app = createApp(App)

app.use(i18n)
app.use(router)

app.mount('#app')

// Sincronizar lang del documento con el idioma inicial
if (typeof document !== 'undefined') {
  document.documentElement.lang = i18n.global.locale.value || 'es'
}
