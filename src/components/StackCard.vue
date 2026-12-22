<template>
  <div class="skill-badge">
    <img
      v-if="icono"
      :src="icono"
      :alt="nombre"
      class="skill-icon"
      loading="lazy"
      decoding="async"
      width="20"
      height="20"
    />
    <i v-else-if="bxIcon" :class="['bx', bxIcon, 'skill-bx-icon']" aria-hidden="true"></i>
    <span class="skill-label">{{ nombre }}</span>
  </div>
</template>

<script setup>
defineProps({
  icono: String,
  bxIcon: String,
  nombre: String,
})
</script>

<style scoped>
.skill-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.45rem 0.85rem;
  background: var(--bg-surface-soft);
  border: 1px solid var(--border-subtle);
  border-radius: 10px;
  cursor: default;
  transition: transform 0.2s ease, border-color 0.2s ease, background-color 0.2s ease;
}

.skill-badge:hover {
  transform: translateY(-2px);
  background: var(--bg-surface);
  border-color: var(--accent-border);
}

.skill-icon {
  width: 20px;
  height: 20px;
  object-fit: contain;
  flex-shrink: 0;
}

.skill-bx-icon {
  font-size: 1.05rem;
  color: var(--accent-primary);
  flex-shrink: 0;
}

.skill-label {
  font-family: 'Inter', sans-serif;
  font-size: 0.84rem;
  font-weight: 500;
  color: var(--text-primary);
  white-space: nowrap;
}

@media (max-width: 576px) {
  .skill-badge {
    padding: 0.38rem 0.7rem;
  }

  .skill-icon {
    width: 17px;
    height: 17px;
  }

  .skill-label {
    font-size: 0.79rem;
  }
}
</style>
