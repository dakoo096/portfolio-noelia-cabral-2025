<template>
  <LoadingScreen :visible="isLoading" :progress="progress" />
  <div id="app">
    <HeaderComponent />
    <BackToTop />
    <main id="main-content">
      <AcercaDeMi />
      <MiExperiencia />
      <MiStack />
      <MisProyectos />
      <Contacto />
    </main>
    <FooterComponent />
  </div>
</template>

<script setup>
import { ref, onMounted, nextTick, defineAsyncComponent } from 'vue'
import HeaderComponent from './components/MiHeader.vue'
import BackToTop from './components/BackToTop.vue'
import AcercaDeMi from './components/AcercaDeMi.vue'
import FooterComponent from './components/MiFooter.vue'
import LoadingScreen from './components/LoadingScreen.vue'

// Lazy loading para secciones below-the-fold
const MiExperiencia = defineAsyncComponent(() => import('./components/MiExperiencia.vue'))
const MiStack = defineAsyncComponent(() => import('./components/MiStack.vue'))
const MisProyectos = defineAsyncComponent(() => import('./components/MisProyectos.vue'))
const Contacto = defineAsyncComponent(() => import('./components/MiContacto.vue'))

const isLoading = ref(true)
const progress = ref(0)

const waitForImage = (img) =>
  new Promise((resolve) => {
    if (img.complete) return resolve()
    img.addEventListener('load', resolve, { once: true })
    img.addEventListener('error', resolve, { once: true })
  })

onMounted(async () => {
  await nextTick()

  const heroImg = document.querySelector('.hero-caricatura')
  const assets = [heroImg].filter(Boolean)
  const total = assets.length || 1
  let loaded = 0

  const track = (promise) =>
    promise.then(() => {
      loaded += 1
      progress.value = Math.round((loaded / total) * 100)
    })

  const assetsPromise = Promise.all(assets.map((el) => track(waitForImage(el))))
  const minDelay = new Promise((resolve) => setTimeout(resolve, 350))
  const safetyTimeout = new Promise((resolve) => setTimeout(resolve, 1500))

  await Promise.race([Promise.all([assetsPromise, minDelay]), safetyTimeout])

  progress.value = 100
  isLoading.value = false
})
</script>

<style scoped>
#app {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 100%;
  margin: 0 auto;
}
</style>
