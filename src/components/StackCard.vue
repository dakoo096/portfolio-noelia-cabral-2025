<template>
  <div class="skill-badge" :class="{ 'is-concept': variant === 'concept' }">
    <img
      v-if="icono"
      :src="icono"
      :alt="nombre"
      class="skill-icon"
      :class="{ 'invert-on-dark': invertDark }"
      loading="lazy"
      decoding="async"
      width="19"
      height="19"
    />
    <span v-else-if="variant === 'concept'" class="concept-dot" aria-hidden="true"></span>
    <i v-else-if="bxIcon" :class="['bx', bxIcon, 'skill-bx-icon']" aria-hidden="true"></i>
    <span class="skill-label">{{ nombre }}</span>
  </div>
</template>

<script setup>
defineProps({
  icono: String,
  bxIcon: String,
  nombre: String,
  variant: { type: String, default: 'tech' },
  invertDark: { type: Boolean, default: false },
})
</script>

<style scoped>
.skill-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.48rem;
  padding: 0.44rem 0.82rem;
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

.skill-badge.is-concept {
  background: transparent;
  border-color: var(--border-subtle);
  padding: 0.34rem 0.72rem;
  border-radius: 8px;
}

.skill-badge.is-concept:hover {
  background: var(--accent-soft);
  border-color: var(--accent-border);
}

.skill-icon {
  width: 19px;
  height: 19px;
  object-fit: contain;
  flex-shrink: 0;
}

.concept-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent-primary);
  opacity: 0.85;
  flex-shrink: 0;
}

.skill-bx-icon {
  font-size: 1rem;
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

.skill-badge.is-concept .skill-label {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.76rem;
  color: var(--text-secondary);
}

@media (max-width: 576px) {
  .skill-badge {
    padding: 0.38rem 0.68rem;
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
