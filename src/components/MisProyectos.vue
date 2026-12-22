<template>
  <section
    class="portfolio-section mis-proyectos"
    id="mis-proyectos"
    data-aos="fade-up"
    data-aos-duration="500"
  >
    <div class="section-header">
      <span class="section-kicker">{{ $t('proyectos.kicker') }}</span>
      <h2 class="section-title">{{ $t('proyectos.titulo') }}</h2>
      <p class="section-subtitle">{{ $t('proyectos.subtitulo') }}</p>
    </div>

    <!-- Proyecto destacado principal: NOMIDA Automations (SaaS Multi-tenant) -->
    <ProyectoDestacadoCard
      :titulo="proyectoNomida.titulo"
      :subtitulo="proyectoNomida.subtitulo"
      :descripcion="proyectoNomida.descripcion"
      :badgeText="proyectoNomida.badgeText"
      :badgeEstado="proyectoNomida.badgeEstado"
      :esEnProduccion="true"
      :demo="proyectoNomida.demo"
      :imagenes="proyectoNomida.imagenes"
      :highlights="proyectoNomida.highlights"
      :tecnologias="proyectoNomida.tecnologias"
    />

    <!-- Proyectos principales del CV: E-Commerce Microservicios, DevBloom, Clínica Veterinaria -->
    <div class="proyectos-grid">
      <ProyectoCard
        v-for="(proyecto, index) in proyectosPrincipales"
        :key="'principal-' + index"
        :titulo="proyecto.titulo"
        :subtitulo="proyecto.subtitulo"
        :descripcion="proyecto.descripcion"
        :imagenes="proyecto.imagenes"
        :demo="proyecto.demo"
        :github="proyecto.github"
        :highlights="proyecto.highlights"
        :badgeEstado="proyecto.badgeEstado"
        :esEnProduccion="proyecto.esEnProduccion"
        :tecnologias="proyecto.tecnologias"
      />
    </div>

    <!-- Bloque colapsable: Proyectos anteriores -->
    <div class="otros-wrapper">
      <button
        type="button"
        class="btn-outline-clean toggle-otros-btn"
        @click="mostrarOtros = !mostrarOtros"
        :aria-expanded="mostrarOtros"
      >
        <span>
          {{
            mostrarOtros
              ? $t('proyectos.otros_toggle_ocultar')
              : $t('proyectos.otros_toggle_ver') + ` (${otrosProyectos.length})`
          }}
        </span>
        <i :class="['bx', mostrarOtros ? 'bx-chevron-up' : 'bx-chevron-down']"></i>
      </button>

      <transition name="expand-otros">
        <div v-if="mostrarOtros" class="otros-grid">
          <ProyectoCard
            v-for="(proyecto, index) in otrosProyectos"
            :key="'otro-' + index"
            :titulo="proyecto.titulo"
            :descripcion="proyecto.descripcion"
            :imagenes="proyecto.imagenes"
            :github="proyecto.github"
            :tecnologias="proyecto.tecnologias"
          />
        </div>
      </transition>
    </div>
  </section>
</template>

<script setup>
import ProyectoCard from './ProyectoCard.vue'
import ProyectoDestacadoCard from './ProyectoDestacadoCard.vue'
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t, tm, rt } = useI18n()
const mostrarOtros = ref(false)

const toTextList = (key) => {
  const raw = tm(key) || []
  return Array.isArray(raw) ? raw.map((item) => (typeof item === 'string' ? item : rt(item))) : []
}

const proyectoNomida = computed(() => ({
  titulo: t('proyectos.nomida.titulo'),
  subtitulo: t('proyectos.nomida.subtitulo'),
  descripcion: t('proyectos.nomida.desc'),
  badgeText: t('proyectos.nomida.badge_destacado'),
  badgeEstado: t('proyectos.nomida.badge_estado'),
  demo: 'https://nomida.com.ar/',
  imagenes: [
    './img/nomida/dashboard.webp',
    './img/nomida/consultas.webp',
    './img/nomida/configuracion.webp',
    './img/nomida/flujo-whatsapp.webp',
  ],
  highlights: [
    t('proyectos.nomida.features.multitenant'),
    t('proyectos.nomida.features.whatsapp'),
    t('proyectos.nomida.features.webhooks'),
    t('proyectos.nomida.features.realtime'),
    t('proyectos.nomida.features.rbac'),
    t('proyectos.nomida.features.docker'),
  ],
  tecnologias: [
    { icono: './img/logos/logopython.png', nombre: 'Python' },
    { icono: './img/logos/logofastapi.svg', nombre: 'FastAPI' },
    { icono: './img/logos/sqlalchemy.svg', nombre: 'SQLAlchemy' },
    { icono: './img/logos/postgresql.png', nombre: 'PostgreSQL' },
    { icono: './img/logos/alembic.svg', nombre: 'Alembic' },
    { icono: './img/logos/docker.png', nombre: 'Docker' },
    { icono: './img/logos/vue.png', nombre: 'Vue 3' },
    { icono: './img/logos/quasar.png', nombre: 'Quasar' },
    { icono: './img/logos/typescript.svg', nombre: 'TypeScript' },
    { icono: './img/logos/whatsapp.svg', nombre: 'WhatsApp Cloud API' },
  ],
}))

const proyectosPrincipales = computed(() => [
  {
    titulo: t('proyectos.ecommerce.titulo'),
    subtitulo: t('proyectos.ecommerce.subtitulo'),
    descripcion: t('proyectos.ecommerce.desc'),
    badgeEstado: t('proyectos.ecommerce.badge_estado'),
    esEnProduccion: false,
    highlights: toTextList('proyectos.ecommerce.highlights'),
    imagenes: [
      './img/proyecto8/ecommerce5.webp',
      './img/proyecto8/ecommerce6.webp',
      './img/proyecto8/ecommerce1.webp',
      './img/proyecto8/ecommerce2.webp',
      './img/proyecto8/ecommerce3.webp',
      './img/proyecto8/ecommerce4.webp',
    ],
    github: 'https://github.com/dakoo096/repo-microservicios-tienda',
    tecnologias: [
      { icono: './img/logos/java.png', nombre: 'Java' },
      { icono: './img/logos/springboot.png', nombre: 'Spring Boot' },
      { icono: './img/logos/springcloud.png', nombre: 'Spring Cloud' },
      { icono: './img/logos/springsecurity.png', nombre: 'Spring Security' },
      { icono: './img/logos/hibernate.svg', nombre: 'JPA / Hibernate' },
      { icono: './img/logos/mysql.png', nombre: 'MySQL' },
      { icono: './img/logos/vue.png', nombre: 'Vue 3' },
      { icono: './img/logos/typescript.svg', nombre: 'TypeScript' },
    ],
  },
  {
    titulo: t('proyectos.devbloom.titulo'),
    subtitulo: t('proyectos.devbloom.subtitulo'),
    descripcion: t('proyectos.devbloom.desc'),
    badgeEstado: t('proyectos.devbloom.badge_estado'),
    esEnProduccion: true,
    highlights: toTextList('proyectos.devbloom.highlights'),
    imagenes: [
      './img/proyecto9/devbloom 0.webp',
      './img/proyecto9/devbloom 1.webp',
      './img/proyecto9/devbloom 2.webp',
      './img/proyecto9/devbloom 3.webp',
      './img/proyecto9/devbloom 4.webp',
      './img/proyecto9/devbloom 5.webp',
    ],
    demo: 'https://devbloom-f2981.web.app/',
    tecnologias: [
      { icono: './img/logos/java.png', nombre: 'Java 21' },
      { icono: './img/logos/springboot.png', nombre: 'Spring Boot' },
      { icono: './img/logos/springsecurity.png', nombre: 'Spring Security' },
      { icono: './img/logos/hibernate.svg', nombre: 'JPA / Hibernate' },
      { icono: './img/logos/postgresql.png', nombre: 'PostgreSQL' },
      { icono: './img/logos/flyway.svg', nombre: 'Flyway' },
      { icono: './img/logos/docker.png', nombre: 'Docker' },
      { icono: './img/logos/vue.png', nombre: 'Vue 3' },
      { icono: './img/logos/ionic_logo.png', nombre: 'Ionic' },
      { icono: './img/logos/typescript.svg', nombre: 'TypeScript' },
    ],
  },
  {
    titulo: t('proyectos.veterinaria.titulo'),
    subtitulo: t('proyectos.veterinaria.subtitulo'),
    descripcion: t('proyectos.veterinaria.desc'),
    badgeEstado: t('proyectos.veterinaria.badge_estado'),
    esEnProduccion: false,
    highlights: toTextList('proyectos.veterinaria.highlights'),
    imagenes: [
      './img/proyecto1/clinica 1.webp',
      './img/proyecto1/clinica 2.webp',
      './img/proyecto1/clinica 3.webp',
      './img/proyecto1/clinica 4.webp',
      './img/proyecto1/clinica 5.webp',
      './img/proyecto1/clinica 6.webp',
    ],
    github: 'https://github.com/dakoo096/clinicaVeterinariaV2',
    tecnologias: [
      { icono: './img/logos/java.png', nombre: 'Java 17' },
      { icono: './img/logos/springboot.png', nombre: 'Spring Boot' },
      { icono: './img/logos/springsecurity.png', nombre: 'Spring Security' },
      { icono: './img/logos/hibernate.svg', nombre: 'JPA' },
      { icono: './img/logos/mysql.png', nombre: 'MySQL' },
      { icono: './img/logos/vue.png', nombre: 'Vue 3' },
    ],
  },
])

const otrosProyectos = computed(() => [
  {
    titulo: t('proyectos.blog.titulo'),
    descripcion: t('proyectos.blog.desc'),
    imagenes: [
      './img/proyecto2/blog personal 1.webp',
      './img/proyecto2/blog personal 2.webp',
      './img/proyecto2/blog personal 3.webp',
      './img/proyecto2/blog personal 4.webp',
    ],
    github: 'https://github.com/dakoo096/mi-blog-personal.git',
    tecnologias: [
      { icono: './img/logos/java.png', nombre: 'Java' },
      { icono: './img/logos/springboot.png', nombre: 'Spring Boot' },
      { icono: './img/logos/springsecurity.png', nombre: 'Spring Security' },
      { icono: './img/logos/mysql.png', nombre: 'MySQL' },
      { icono: './img/logos/vue.png', nombre: 'Vue 3' },
    ],
  },
  {
    titulo: t('proyectos.biblioteca.titulo'),
    descripcion: t('proyectos.biblioteca.desc'),
    imagenes: [
      './img/proyecto3/biblioteca 1.webp',
      './img/proyecto3/biblioteca 2.webp',
      './img/proyecto3/biblioteca 3.webp',
      './img/proyecto3/biblioteca 4.webp',
    ],
    github: 'https://github.com/dakoo096/Biblioteca.git',
    tecnologias: [
      { icono: './img/logos/java.png', nombre: 'Java' },
      { icono: './img/logos/springboot.png', nombre: 'Spring Boot' },
      { icono: './img/logos/springsecurity.png', nombre: 'Spring Security' },
      { icono: './img/logos/mysql.png', nombre: 'MySQL' },
      { icono: './img/logos/thymeleaf logo.png', nombre: 'Thymeleaf' },
    ],
  },
])
</script>

<style scoped>
.proyectos-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.otros-wrapper {
  margin-top: 2.25rem;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.toggle-otros-btn {
  padding: 0.65rem 1.35rem;
  font-size: 0.88rem;
}

.otros-grid {
  width: 100%;
  margin-top: 1.75rem;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
}

.expand-otros-enter-active,
.expand-otros-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.expand-otros-enter-from,
.expand-otros-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

@media (max-width: 1080px) {
  .proyectos-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .proyectos-grid,
  .otros-grid {
    grid-template-columns: 1fr;
  }
}
</style>
