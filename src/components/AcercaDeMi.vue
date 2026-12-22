<template>
  <section
    class="portfolio-section acerca-de-mi"
    id="acerca-de-mi"
    data-aos="fade-up"
    data-aos-duration="500"
  >
    <div class="section-header">
      <span class="section-kicker">{{ $t('acerca_de_mi.kicker') }}</span>
      <h2 class="section-title">{{ $t('acerca_de_mi.titulo') }}</h2>
    </div>

    <div class="acerca-de-mi-grid">
      <!-- Columna izquierda: Biografía + Métricas -->
      <div class="bio-col">
        <div class="bio-paragraphs">
          <p>{{ $t('acerca_de_mi.p1') }}</p>
          <p>{{ $t('acerca_de_mi.p2') }}</p>
          <p>{{ $t('acerca_de_mi.p3') }}</p>
        </div>

        <div class="metrics-row">
          <div class="metric-box">
            <span class="metric-value">{{ $t('acerca_de_mi.metricas.exp_valor') }}</span>
            <span class="metric-label">{{ $t('acerca_de_mi.metricas.exp_label') }}</span>
          </div>
          <div class="metric-box">
            <span class="metric-value">{{ $t('acerca_de_mi.metricas.muni_valor') }}</span>
            <span class="metric-label">{{ $t('acerca_de_mi.metricas.muni_label') }}</span>
          </div>
          <div class="metric-box">
            <span class="metric-value">{{ $t('acerca_de_mi.metricas.prod_valor') }}</span>
            <span class="metric-label">{{ $t('acerca_de_mi.metricas.prod_label') }}</span>
          </div>
        </div>
      </div>

      <!-- Columna derecha: Tarjeta de Perfil Técnico -->
      <div class="status-col">
        <div class="status-card">
          <div class="status-header">
            <span class="status-title">{{ $t('acerca_de_mi.status_card.titulo') }}</span>
            <span class="status-badge">
              <span class="pulse-dot"></span>
              {{ $t('acerca_de_mi.status_card.disponible') }}
            </span>
          </div>

          <div class="status-body">
            <div class="status-item">
              <span class="label">
                <i class="bx bx-briefcase-alt-2"></i>
                {{ $t('acerca_de_mi.status_card.rol_actual') }}
              </span>
              <span class="value">{{ $t('acerca_de_mi.status_card.rol_actual_val') }}</span>
            </div>

            <div class="status-item">
              <span class="label">
                <i class="bx bx-layer"></i>
                {{ $t('acerca_de_mi.status_card.enfoque') }}
              </span>
              <span class="value">{{ $t('acerca_de_mi.status_card.enfoque_val') }}</span>
            </div>

            <div class="status-item">
              <span class="label">
                <i class="bx bx-map"></i>
                {{ $t('acerca_de_mi.status_card.ubicacion') }}
              </span>
              <span class="value">{{ $t('acerca_de_mi.status_card.ubicacion_val') }}</span>
            </div>

            <div class="status-item">
              <span class="label">
                <i class="bx bx-laptop"></i>
                {{ $t('acerca_de_mi.status_card.modalidad') }}
              </span>
              <span class="value">{{ $t('acerca_de_mi.status_card.modalidad_val') }}</span>
            </div>

            <div class="status-item">
              <span class="label">
                <i class="bx bx-globe"></i>
                {{ $t('acerca_de_mi.status_card.idiomas') }}
              </span>
              <span class="value">{{ $t('acerca_de_mi.status_card.idiomas_val') }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
</script>

<style scoped>
.acerca-de-mi-grid {
  display: grid;
  grid-template-columns: 1.25fr 0.85fr;
  gap: 2.5rem;
  align-items: start;
}

.bio-col {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.bio-paragraphs {
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
}

.bio-paragraphs p {
  font-size: 1rem;
  line-height: 1.78;
  color: var(--text-secondary);
  margin: 0;
}

.metrics-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

.metric-box {
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  padding: 1.15rem 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  box-shadow: var(--shadow-xs);
  transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
}

.metric-box:hover {
  transform: translateY(-2px);
  border-color: var(--accent-border);
  box-shadow: var(--shadow-sm);
}

.metric-value {
  font-family: 'Outfit', sans-serif;
  font-size: 1.45rem;
  font-weight: 800;
  color: var(--accent-primary);
  line-height: 1.1;
}

.metric-label {
  font-size: 0.8rem;
  font-weight: 500;
  color: var(--text-muted);
}

/* Tarjeta lateral */
.status-card {
  width: 100%;
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: 1.6rem;
  box-shadow: var(--shadow-sm);
  transition: border-color 0.25s ease, box-shadow 0.25s ease;
}

.status-card:hover {
  border-color: var(--accent-border);
  box-shadow: var(--shadow-md);
}

.status-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.6rem;
  padding-bottom: 1.1rem;
  border-bottom: 1px solid var(--border-subtle);
  margin-bottom: 0.4rem;
}

.status-title {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.74rem;
  font-weight: 600;
  color: var(--text-muted);
  letter-spacing: 0.08em;
}

.status-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--status-green);
  background: var(--status-green-bg);
  padding: 0.3rem 0.7rem;
  border-radius: 999px;
}

.pulse-dot {
  width: 7px;
  height: 7px;
  background-color: var(--status-green-dot);
  border-radius: 50%;
  display: inline-block;
}

.status-body {
  display: flex;
  flex-direction: column;
}

.status-item {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 1rem;
  padding: 0.85rem 0;
  border-bottom: 1px solid var(--border-subtle);
}

.status-item:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.status-item .label {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.84rem;
  font-weight: 500;
  color: var(--text-muted);
  flex-shrink: 0;
}

.status-item .label i {
  color: var(--accent-primary);
  font-size: 1rem;
}

.status-item .value {
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--text-primary);
  text-align: right;
}

@media (max-width: 960px) {
  .acerca-de-mi-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
}

@media (max-width: 576px) {
  .metrics-row {
    grid-template-columns: 1fr;
  }

  .status-item {
    flex-direction: column;
    gap: 0.2rem;
  }

  .status-item .value {
    text-align: left;
  }
}
</style>
