<template>
  <transition name="fade-btn">
    <div v-show="visible" class="boton-back-to-top">
      <button @click="scrollTop" id="myBtn" title="Volver arriba" aria-label="Volver arriba">
        <i class="bx bx-up-arrow-alt"></i>
      </button>
    </div>
  </transition>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const visible = ref(false)

const toggleVisibility = () => {
  visible.value = window.scrollY > 360
}

const scrollTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  window.addEventListener('scroll', toggleVisibility, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', toggleVisibility)
})
</script>

<style scoped>
.boton-back-to-top {
  position: fixed;
  bottom: 1.75rem;
  right: 1.75rem;
  z-index: 900;
}

.boton-back-to-top button {
  width: 46px;
  height: 46px;
  border-radius: 12px;
  border: 1px solid var(--border-strong);
  background: var(--bg-glass);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  color: var(--text-primary);
  font-size: 1.45rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: var(--shadow-md);
  transition: transform 0.2s ease, border-color 0.2s ease, color 0.2s ease, background-color 0.2s ease;
}

.boton-back-to-top button:hover {
  transform: translateY(-3px);
  border-color: var(--accent-primary);
  color: var(--accent-primary);
  background: var(--bg-surface);
}

.fade-btn-enter-active,
.fade-btn-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.fade-btn-enter-from,
.fade-btn-leave-to {
  opacity: 0;
  transform: translateY(8px);
}

@media (max-width: 576px) {
  .boton-back-to-top {
    right: 1rem;
    bottom: 1rem;
  }
}
</style>
