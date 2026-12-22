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

    <div class="stack-bento">
      <div
        v-for="(categoria, index) in categorias"
        :key="index"
        class="categoria-stack"
        :class="{ 'categoria-destacada': categoria.destacada }"
      >
        <div class="categoria-header">
          <div class="categoria-title-wrap">
            <i :class="['bx', categoria.icono, 'categoria-icon']"></i>
            <h3>{{ categoria.titulo }}</h3>
          </div>
          <span class="categoria-count">{{ categoria.skills.length }}</span>
        </div>

        <div class="categoria-cards">
          <StackCard
            v-for="(skill, idx) in categoria.skills"
            :key="idx"
            :icono="skill.icono"
            :bxIcon="skill.bxIcon"
            :nombre="skill.nombre"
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

const categorias = computed(() => [
  {
    titulo: t('stack.categorias.backend'),
    icono: 'bx-server',
    destacada: true,
    skills: [
      { icono: './img/logos/java.png', nombre: 'Java 17 / 21' },
      { icono: './img/logos/springboot.png', nombre: 'Spring Boot' },
      { icono: './img/logos/springcloud.png', nombre: 'Spring Cloud' },
      { icono: './img/logos/springsecurity.png', nombre: 'Spring Security' },
      { icono: './img/logos/hibernate.svg', nombre: 'Spring Data JPA / Hibernate' },
      { icono: './img/logos/logopython.png', nombre: 'Python' },
      { icono: './img/logos/logofastapi.svg', nombre: 'FastAPI' },
      { icono: './img/logos/php.png', nombre: 'PHP' },
    ],
  },
  {
    titulo: t('stack.categorias.arquitectura'),
    icono: 'bx-network-chart',
    skills: [
      { bxIcon: 'bx-grid-alt', nombre: t('stack.items.microservicios') },
      { bxIcon: 'bx-transfer-alt', nombre: 'API Gateway' },
      { bxIcon: 'bx-radar', nombre: 'Eureka / Service Discovery' },
      { bxIcon: 'bx-link', nombre: 'OpenFeign' },
      { bxIcon: 'bx-code-curly', nombre: 'APIs REST' },
      { bxIcon: 'bx-cube-alt', nombre: t('stack.items.arquitectura_modular') },
      { bxIcon: 'bx-wrench', nombre: t('stack.items.refactoring_legacy') },
    ],
  },
  {
    titulo: t('stack.categorias.datos'),
    icono: 'bx-data',
    skills: [
      { icono: './img/logos/postgresql.png', nombre: 'PostgreSQL' },
      { icono: './img/logos/mysql.png', nombre: 'MySQL' },
      { bxIcon: 'bx-table', nombre: t('stack.items.sql_modelado') },
      { bxIcon: 'bx-cog', nombre: 'Stored Procedures' },
      { icono: './img/logos/sqlalchemy.svg', nombre: 'SQLAlchemy' },
      { icono: './img/logos/flyway.svg', nombre: 'Flyway' },
      { icono: './img/logos/alembic.svg', nombre: 'Alembic' },
      { bxIcon: 'bx-layer', nombre: 'Database per Service' },
    ],
  },
  {
    titulo: t('stack.categorias.devops'),
    icono: 'bx-terminal',
    skills: [
      { icono: './img/logos/docker.png', nombre: 'Docker' },
      { icono: './img/logos/git.png', nombre: 'Git' },
      { icono: './img/logos/github.png', nombre: 'GitHub' },
      { bxIcon: 'bx-package', nombre: 'Maven' },
      { bxIcon: 'bx-git-branch', nombre: 'CI/CD' },
      { icono: './img/logos/postman.png', nombre: 'Postman' },
      { icono: './img/logos/pytest.svg', nombre: 'Pytest' },
      { icono: './img/logos/cypress.png', nombre: 'Cypress' },
    ],
  },
  {
    titulo: t('stack.categorias.frontend'),
    icono: 'bx-layout',
    skills: [
      { icono: './img/logos/vue.png', nombre: 'Vue 3' },
      { icono: './img/logos/quasar.png', nombre: 'Quasar' },
      { icono: './img/logos/typescript.svg', nombre: 'TypeScript' },
      { icono: './img/logos/javascript.png', nombre: 'JavaScript' },
      { icono: './img/logos/ionic_logo.png', nombre: 'Ionic' },
      { icono: './img/logos/pinia.png', nombre: 'Pinia' },
      { bxIcon: 'bx-cloud-download', nombre: 'Axios' },
      { icono: './img/logos/vite.png', nombre: 'Vite' },
      { icono: './img/logos/tailwindcss.svg', nombre: 'Tailwind CSS' },
    ],
  },
])
</script>

<style scoped>
.stack-bento {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.35rem;
}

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
  grid-column: 1 / -1;
  background: linear-gradient(135deg, var(--bg-surface) 0%, var(--bg-surface-soft) 100%);
  border-color: var(--accent-border);
}

.categoria-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-bottom: 1rem;
  margin-bottom: 1.15rem;
  border-bottom: 1px solid var(--border-subtle);
}

.categoria-title-wrap {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.categoria-icon {
  font-size: 1.2rem;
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

.categoria-count {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--accent-primary);
  background: var(--accent-soft);
  padding: 0.2rem 0.55rem;
  border-radius: 999px;
}

.categoria-cards {
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
}

@media (max-width: 820px) {
  .stack-bento {
    grid-template-columns: 1fr;
  }

  .categoria-destacada {
    grid-column: auto;
  }
}

@media (max-width: 576px) {
  .categoria-stack {
    padding: 1.2rem;
  }
}
</style>
