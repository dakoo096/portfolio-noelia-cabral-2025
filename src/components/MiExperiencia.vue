<template>
  <section
    class="portfolio-section mi-experiencia"
    id="experiencia"
    data-aos="fade-up"
    data-aos-duration="500"
  >
    <div class="section-header">
      <span class="section-kicker">{{ $t('experiencia.kicker') }}</span>
      <h2 class="section-title">{{ $t('experiencia.titulo') }}</h2>
      <p class="section-subtitle">{{ $t('experiencia.subtitulo') }}</p>
    </div>

    <!-- EXPERIENCIA PROFESIONAL -->
    <div class="exp-block">
      <div class="block-heading">
        <i class="bx bx-briefcase-alt-2"></i>
        <h3>{{ $t('experiencia.tab_experiencia') }}</h3>
      </div>

      <div class="timeline">
        <!-- Rol principal: Municipalidad de Córdoba -->
        <article class="timeline-card featured-role">
          <div class="timeline-dot active-dot"></div>

          <div class="role-header">
            <div class="role-title-group">
              <div class="role-badges">
                <span class="badge-current">
                  <span class="mini-dot"></span>
                  {{ $t('experiencia.badge_actual') }}
                </span>
                <span class="role-period">{{ $t('experiencia.muni.periodo') }}</span>
              </div>
              <h4 class="role-company">{{ $t('experiencia.muni.empresa') }}</h4>
              <p class="role-position">{{ $t('experiencia.muni.puesto') }}</p>
            </div>
          </div>

          <p class="role-summary">{{ $t('experiencia.muni.resumen') }}</p>

          <!-- Grid de las 5 iniciativas municipales -->
          <div class="initiatives-grid">
            <div
              v-for="item in iniciativasMuni"
              :key="item.key"
              class="initiative-card"
            >
              <div class="initiative-top">
                <span class="initiative-status" :class="item.statusClass">
                  {{ item.estado }}
                </span>
                <a
                  v-if="item.url"
                  :href="item.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="initiative-link"
                  :aria-label="item.nombre"
                >
                  <span>{{ $t('experiencia.ver_sistema') }}</span>
                  <i class="bx bx-link-external"></i>
                </a>
              </div>

              <h5 class="initiative-name">{{ item.nombre }}</h5>
              <p class="initiative-desc">{{ item.desc }}</p>

              <div class="initiative-tags">
                <span v-for="(tag, idx) in item.tags" :key="idx" class="mini-tag">
                  {{ tag }}
                </span>
              </div>
            </div>
          </div>
        </article>

        <!-- Experiencia previa: Clínica Jesús María -->
        <article class="timeline-card prior-role">
          <div class="timeline-dot"></div>

          <div class="prior-row">
            <div>
              <span class="role-period">{{ $t('experiencia.clinica.periodo') }}</span>
              <h4 class="role-company-sm">{{ $t('experiencia.clinica.empresa') }}</h4>
              <p class="role-position-sm">{{ $t('experiencia.clinica.puesto') }}</p>
            </div>
            <p class="prior-desc">{{ $t('experiencia.clinica.desc') }}</p>
          </div>
        </article>
      </div>
    </div>

    <!-- EDUCACIÓN Y FORMACIÓN -->
    <div class="edu-grid">
      <!-- Educación Académica -->
      <div class="edu-panel">
        <div class="block-heading">
          <i class="bx bxs-graduation"></i>
          <h3>{{ $t('experiencia.educacion_titulo') }}</h3>
        </div>

        <div class="edu-list">
          <div v-for="(edu, idx) in educacionLista" :key="idx" class="edu-item">
            <div class="edu-item-top">
              <span class="edu-period">{{ edu.periodo }}</span>
              <span class="edu-status" :class="edu.estadoClass">{{ edu.estado }}</span>
            </div>
            <h4 class="edu-title">{{ edu.titulo }}</h4>
            <p class="edu-inst">{{ edu.institucion }}</p>
          </div>
        </div>
      </div>

      <!-- Formación Complementaria e Idiomas -->
      <div class="edu-panel">
        <div class="block-heading">
          <i class="bx bx-award"></i>
          <h3>{{ $t('experiencia.complementaria_titulo') }}</h3>
        </div>

        <div class="edu-list">
          <div v-for="(item, idx) in complementariaLista" :key="idx" class="edu-item">
            <div class="edu-item-top">
              <span class="edu-period">{{ item.periodo }}</span>
            </div>
            <h4 class="edu-title">{{ item.curso }}</h4>
            <p class="edu-inst">{{ item.entidad }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t, tm, rt } = useI18n()

const toText = (val) => (typeof val === 'string' ? val : rt(val))
const toTextList = (key) => {
  const raw = tm(key) || []
  return Array.isArray(raw) ? raw.map(toText) : []
}

const iniciativasMuni = computed(() => [
  {
    key: 'mbta',
    nombre: t('experiencia.muni.proyectos.mbta.nombre'),
    estado: t('experiencia.muni.proyectos.mbta.estado'),
    desc: t('experiencia.muni.proyectos.mbta.desc'),
    statusClass: 'status-prod',
    tags: ['PHP → FastAPI', 'PostgreSQL', 'Stored Procedures', 'Vue 3', 'Quasar'],
  },
  {
    key: 'geoportal',
    nombre: t('experiencia.muni.proyectos.geoportal.nombre'),
    estado: t('experiencia.muni.proyectos.geoportal.estado'),
    desc: t('experiencia.muni.proyectos.geoportal.desc'),
    statusClass: 'status-prod',
    url: 'https://geoportal.cordoba.gob.ar/',
    tags: ['FastAPI', 'PostgreSQL', 'GeoServer WMS/WFS', 'Leaflet', 'Docker'],
  },
  {
    key: 'soluciones_gis',
    nombre: t('experiencia.muni.proyectos.soluciones_gis.nombre'),
    estado: t('experiencia.muni.proyectos.soluciones_gis.estado'),
    desc: t('experiencia.muni.proyectos.soluciones_gis.desc'),
    statusClass: 'status-prod',
    tags: toTextList('experiencia.muni.proyectos.soluciones_gis.tags'),
  },
  {
    key: 'panol',
    nombre: t('experiencia.muni.proyectos.panol.nombre'),
    estado: t('experiencia.muni.proyectos.panol.estado'),
    desc: t('experiencia.muni.proyectos.panol.desc'),
    statusClass: 'status-dev',
    tags: toTextList('experiencia.muni.proyectos.panol.tags'),
  },
  {
    key: 'boletin',
    nombre: t('experiencia.muni.proyectos.boletin.nombre'),
    estado: t('experiencia.muni.proyectos.boletin.estado'),
    desc: t('experiencia.muni.proyectos.boletin.desc'),
    statusClass: 'status-init',
    tags: toTextList('experiencia.muni.proyectos.boletin.tags'),
  },
])

const educacionLista = computed(() => {
  const raw = tm('experiencia.educacion') || []
  return raw.map((item, idx) => ({
    institucion: toText(item.institucion),
    titulo: toText(item.titulo),
    periodo: toText(item.periodo),
    estado: toText(item.estado),
    estadoClass: idx === 1 ? 'edu-done' : idx === 0 ? 'edu-active' : 'edu-soon',
  }))
})

const complementariaLista = computed(() => {
  const raw = tm('experiencia.complementaria') || []
  return raw.map((item) => ({
    entidad: toText(item.entidad),
    curso: toText(item.curso),
    periodo: toText(item.periodo),
  }))
})
</script>

<style scoped>
.exp-block {
  margin-bottom: 3rem;
}

.block-heading {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  margin-bottom: 1.5rem;
}

.block-heading i {
  font-size: 1.35rem;
  color: var(--accent-primary);
  background: var(--accent-soft);
  padding: 0.45rem;
  border-radius: 10px;
}

.block-heading h3 {
  font-size: 1.25rem;
  font-weight: 700;
  margin: 0;
  color: var(--text-primary);
}

/* Timeline */
.timeline {
  position: relative;
  padding-left: 1.75rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.timeline::before {
  content: '';
  position: absolute;
  top: 0.75rem;
  bottom: 0.75rem;
  left: 6px;
  width: 2px;
  background: linear-gradient(180deg, var(--accent-primary) 0%, var(--border-subtle) 100%);
  border-radius: 2px;
}

.timeline-card {
  position: relative;
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: 1.85rem;
  box-shadow: var(--shadow-sm);
  transition: border-color 0.25s ease, box-shadow 0.25s ease;
}

.timeline-card:hover {
  border-color: var(--accent-border);
}

.timeline-dot {
  position: absolute;
  left: -1.75rem;
  top: 2rem;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: var(--bg-surface);
  border: 2.5px solid var(--border-strong);
}

.timeline-dot.active-dot {
  background: var(--accent-primary);
  border-color: var(--bg-page);
  box-shadow: 0 0 0 4px var(--accent-soft-strong);
}

.role-badges {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.65rem;
  margin-bottom: 0.55rem;
}

.badge-current {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--status-green);
  background: var(--status-green-bg);
  padding: 0.25rem 0.65rem;
  border-radius: 999px;
}

.mini-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--status-green-dot);
}

.role-period {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.78rem;
  font-weight: 500;
  color: var(--text-muted);
}

.role-company {
  font-size: 1.4rem;
  font-weight: 800;
  margin: 0 0 0.2rem 0;
  color: var(--text-primary);
}

.role-position {
  font-size: 1rem;
  font-weight: 600;
  color: var(--accent-primary);
  margin: 0 0 1rem 0;
}

.role-summary {
  font-size: 0.96rem;
  line-height: 1.68;
  color: var(--text-secondary);
  margin: 0 0 1.6rem 0;
  max-width: 860px;
}

/* Iniciativas dentro de la Municipalidad */
.initiatives-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.1rem;
}

.initiative-card {
  background: var(--bg-surface-soft);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  transition: transform 0.22s ease, border-color 0.22s ease, background-color 0.22s ease;
}

.initiative-card:hover {
  transform: translateY(-2px);
  border-color: var(--accent-border);
  background: var(--bg-surface-hover);
}

.initiative-card:last-child:nth-child(odd) {
  grid-column: 1 / -1;
}

.initiative-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.initiative-status {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.7rem;
  font-weight: 600;
  padding: 0.2rem 0.55rem;
  border-radius: 6px;
}

.status-prod {
  color: var(--status-green);
  background: var(--status-green-bg);
}

.status-dev {
  color: var(--accent-primary);
  background: var(--accent-soft);
}

.status-init {
  color: var(--status-amber);
  background: var(--status-amber-bg);
}

.initiative-link {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--accent-primary);
  text-decoration: none;
  transition: opacity 0.2s ease;
}

.initiative-link:hover {
  opacity: 0.8;
  text-decoration: underline;
}

.initiative-name {
  font-family: 'Outfit', sans-serif;
  font-size: 1.02rem;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0.1rem 0 0 0;
  line-height: 1.3;
}

.initiative-desc {
  font-size: 0.88rem;
  line-height: 1.6;
  color: var(--text-secondary);
  margin: 0;
  flex: 1;
}

.initiative-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-top: 0.45rem;
}

.mini-tag {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.71rem;
  font-weight: 500;
  color: var(--text-secondary);
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  padding: 0.2rem 0.55rem;
  border-radius: 6px;
}

/* Rol previo compacto */
.prior-role {
  padding: 1.4rem 1.85rem;
}

.prior-row {
  display: grid;
  grid-template-columns: 0.9fr 1.4fr;
  gap: 1.5rem;
  align-items: center;
}

.role-company-sm {
  font-size: 1.12rem;
  font-weight: 700;
  margin: 0.25rem 0 0.15rem 0;
  color: var(--text-primary);
}

.role-position-sm {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--accent-primary);
  margin: 0;
}

.prior-desc {
  font-size: 0.9rem;
  line-height: 1.6;
  color: var(--text-secondary);
  margin: 0;
}

/* Educación y Formación */
.edu-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
}

.edu-panel {
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: 1.65rem;
  box-shadow: var(--shadow-sm);
}

.edu-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.edu-item {
  padding: 1rem 1.1rem;
  border-radius: var(--radius-md);
  background: var(--bg-surface-soft);
  border: 1px solid var(--border-subtle);
  transition: border-color 0.2s ease;
}

.edu-item:hover {
  border-color: var(--accent-border);
}

.edu-item-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.35rem;
}

.edu-period {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.74rem;
  font-weight: 500;
  color: var(--text-muted);
}

.edu-status {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.68rem;
  font-weight: 600;
  padding: 0.18rem 0.55rem;
  border-radius: 999px;
}

.edu-done {
  color: var(--status-green);
  background: var(--status-green-bg);
}

.edu-active {
  color: var(--accent-primary);
  background: var(--accent-soft);
}

.edu-soon {
  color: var(--text-muted);
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
}

.edu-title {
  font-family: 'Outfit', sans-serif;
  font-size: 1rem;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0 0 0.2rem 0;
  line-height: 1.35;
}

.edu-inst {
  font-size: 0.86rem;
  color: var(--text-secondary);
  margin: 0;
}

@media (max-width: 900px) {
  .initiatives-grid,
  .edu-grid,
  .prior-row {
    grid-template-columns: 1fr;
  }

  .initiative-card:last-child:nth-child(odd) {
    grid-column: auto;
  }
}

@media (max-width: 600px) {
  .timeline {
    padding-left: 1.25rem;
  }

  .timeline-card {
    padding: 1.35rem;
  }

  .timeline-dot {
    left: -1.25rem;
  }

  .edu-panel {
    padding: 1.3rem;
  }
}
</style>
