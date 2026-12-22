import { createApp } from 'vue'
import App from './App.vue'

import './assets/animations.css'
import './assets/boxicons.min.css'
import './assets/main.css'

import router from './router'
import { i18n } from './i18n'
import AOS from 'aos'
import 'aos/dist/aos.css'

const app = createApp(App)

app.use(i18n)
app.use(router)

app.mount('#app')

// Sincronizar lang del documento con el idioma inicial
if (typeof document !== 'undefined') {
  document.documentElement.lang = i18n.global.locale.value || 'es'
}

// Inicialización diferida de AOS para no competir con el First Contentful Paint
const initAOS = () => {
  AOS.init({
    duration: 500,
    easing: 'ease-out-cubic',
    once: true,
    offset: 80,
    mirror: false,
  })
}

if (typeof window !== 'undefined') {
  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(initAOS, { timeout: 1500 })
  } else {
    setTimeout(initAOS, 500)
  }
}
