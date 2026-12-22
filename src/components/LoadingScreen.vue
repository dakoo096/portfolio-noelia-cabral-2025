<template>
  <transition name="fade-loading">
    <div v-if="visible" class="loading-screen" role="status" aria-live="polite">
      <div class="loading-content">
        <div class="brand-mark">NC</div>
        <div class="progress-track">
          <div class="progress-fill" :style="{ width: progress + '%' }"></div>
        </div>
        <span class="loading-percent">{{ progress }}%</span>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { watch, onBeforeUnmount } from 'vue'

const props = defineProps({
  visible: Boolean,
  progress: { type: Number, default: 0 },
})

onBeforeUnmount(() => {
  document.body.classList.remove('loading-lock')
})

watch(
  () => props.visible,
  (isVisible) => {
    document.body.classList.toggle('loading-lock', isVisible)
  },
  { immediate: true },
)
</script>

<style scoped>
.loading-screen {
  position: fixed;
  inset: 0;
  z-index: 100000;
  background: var(--bg-page);
  display: flex;
  align-items: center;
  justify-content: center;
}

.loading-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.15rem;
}

.brand-mark {
  width: 56px;
  height: 56px;
  border-radius: 16px;
  background: var(--accent-gradient);
  color: #ffffff;
  font-family: 'Outfit', sans-serif;
  font-size: 1.4rem;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: var(--shadow-accent);
}

.progress-track {
  width: 180px;
  height: 4px;
  background: var(--border-subtle);
  border-radius: 999px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: var(--accent-gradient);
  border-radius: 999px;
  transition: width 0.25s ease-out;
}

.loading-percent {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.78rem;
  font-weight: 500;
  color: var(--text-muted);
}

.fade-loading-enter-active,
.fade-loading-leave-active {
  transition: opacity 0.35s ease;
}

.fade-loading-enter-from,
.fade-loading-leave-to {
  opacity: 0;
}
</style>
