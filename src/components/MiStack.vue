<template>
  <section
    class="portfolio-section mi-stack"
    id="mi-stack"
    data-aos="fade-up"
    data-aos-duration="500"
  >
    <div class="section-header">
      <span class="section-kicker">{{ $t('stack.kicker') }}</span>
      <h2 class="section-title">{{ $t('stack.titulo') }}</h2>
      <p class="section-subtitle">{{ $t('stack.subtitulo') }}</p>
    </div>

    <!-- Tarjeta principal: Backend & Arquitectura -->
    <div class="categoria-stack categoria-destacada">
      <div class="categoria-header">
        <div class="categoria-title-wrap">
          <i class="bx bx-server categoria-icon"></i>
          <h3>{{ $t('stack.categorias.backend_arquitectura') }}</h3>
        </div>
      </div>

      <div class="categoria-cards">
        <StackCard
          v-for="(skill, idx) in backendSkills"
          :key="'be-' + idx"
          :icono="skill.icono"
          :nombre="skill.nombre"
        />
      </div>

      <div class="sub-divider">
        <span>{{ $t('stack.categorias.arquitectura') }}</span>
      </div>

      <div class="categoria-cards">
        <StackCard
          v-for="(concepto, idx) in arquitecturaConceptos"
          :key="'arch-' + idx"
          :nombre="concepto"
          variant="concept"
        />
      </div>
    </div>

    <!-- 3 columnas equilibradas: Datos, DevOps & Testing, Frontend -->
    <div class="stack-grid-3">
      <div v-for="(categoria, index) in categoriasSecundarias" :key="index" class="categoria-stack">
        <div class="categoria-header">
          <div class="categoria-title-wrap">
            <i :class="['bx', categoria.icono, 'categoria-icon']"></i>
            <h3>{{ categoria.titulo }}</h3>
          </div>
        </div>

        <div class="categoria-cards">
          <StackCard
            v-for="(skill, idx) in categoria.skills"
            :key="idx"
            :icono="skill.icono"
            :bxIcon="skill.bxIcon"
            :nombre="skill.nombre"
            :variant="skill.variant"
            :invertDark="skill.invertDark"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import StackCard from './StackCard.vue'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const backendSkills = [
  { icono: './img/logos/java.png', nombre: 'Java 17/21' },
  { icono: './img/logos/springboot.png', nombre: 'Spring Boot' },
  { icono: './img/logos/springcloud.png', nombre: 'Spring Cloud' },
  { icono: './img/logos/springsecurity.png', nombre: 'Spring Security' },
  { icono: './img/logos/hibernate.svg', nombre: 'JPA / Hibernate' },
  { icono: './img/logos/logopython.png', nombre: 'Python' },
  { icono: './img/logos/logofastapi.svg', nombre: 'FastAPI' },
]

const arquitecturaConceptos = computed(() => [
  t('stack.items.microservicios'),
  'API Gateway',
  'Eureka / Service Discovery',
  'OpenFeign',
  'APIs REST',
  t('stack.items.refactoring_legacy'),
])

const categoriasSecundarias = computed(() => [
  {
    titulo: t('stack.categorias.datos'),
    icono: 'bx-data',
    skills: [
      { icono: './img/logos/postgresql.png', nombre: 'PostgreSQL' },
      { icono: './img/logos/mysql.png', nombre: 'MySQL' },
      { icono: './img/logos/sqlalchemy.svg', nombre: 'SQLAlchemy' },
      { icono: './img/logos/flyway.svg', nombre: 'Flyway' },
      { icono: './img/logos/alembic.svg', nombre: 'Alembic' },
      { nombre: 'Stored Procedures', variant: 'concept' },
      { nombre: 'Database per Service', variant: 'concept' },
    ],
  },
  {
    titulo: t('stack.categorias.devops'),
    icono: 'bx-terminal',
    skills: [
      { icono: './img/logos/docker.png', nombre: 'Docker' },
      { icono: './img/logos/git.png', nombre: 'Git / GitHub' },
      { icono: './img/logos/pytest.svg', nombre: 'Pytest' },
      { icono: './img/logos/cypress.png', nombre: 'Cypress', invertDark: true },
      { nombre: 'CI/CD', variant: 'concept' },
    ],
  },
  {
    titulo: t('stack.categorias.frontend'),
    icono: 'bx-layout',
    skills: [
      { icono: './img/logos/vue.png', nombre: 'Vue 3' },
      { icono: './img/logos/typescript.svg', nombre: 'TypeScript' },
      { icono: './img/logos/quasar.png', nombre: 'Quasar' },
      { icono: './img/logos/ionic_logo.png', nombre: 'Ionic' },
      { icono: './img/logos/pinia.png', nombre: 'Pinia' },
    ],
  },
])
</script>

<style scoped>
.categoria-stack {
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: 1.5rem;
  box-shadow: var(--shadow-sm);
  transition: border-color 0.25s ease, box-shadow 0.25s ease;
}

.categoria-stack:hover {
  border-color: var(--accent-border);
  box-shadow: var(--shadow-md);
}

.categoria-destacada {
  margin-bottom: 1.35rem;
  background: linear-gradient(135deg, var(--bg-surface) 0%, var(--bg-surface-soft) 100%);
  border-color: var(--accent-border);
}

.categoria-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 0.9rem;
  margin-bottom: 1.1rem;
  border-bottom: 1px solid var(--border-subtle);
}

.categoria-title-wrap {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.categoria-icon {
  font-size: 1.15rem;
  color: var(--accent-primary);
  background: var(--accent-soft);
  padding: 0.4rem;
  border-radius: 9px;
}

.categoria-stack h3 {
  font-family: 'Outfit', sans-serif;
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0;
}

.sub-divider {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin: 1.25rem 0 0.85rem;
}

.sub-divider span {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--text-muted);
  white-space: nowrap;
}

.sub-divider::after {
  content: '';
  flex: 1;
  height: 1px;
  background: var(--border-subtle);
}

.categoria-cards {
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
}

.stack-grid-3 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.35rem;
}

@media (max-width: 1024px) {
  .stack-grid-3 {
    grid-template-columns: repeat(2, 1fr);
  }

  .stack-grid-3 .categoria-stack:last-child {
    grid-column: 1 / -1;
  }
}

@media (max-width: 680px) {
  .stack-grid-3 {
    grid-template-columns: 1fr;
  }

  .stack-grid-3 .categoria-stack:last-child {
    grid-column: auto;
  }

  .categoria-stack {
    padding: 1.2rem;
  }
}
</style>
