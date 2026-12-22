<template>
  <nav class="navbar" :class="{ scrolled: scrolled }" aria-label="Navegación principal">
    <div class="nav-inner">
      <!-- Logo Brand -->
      <a
        class="navbar-brand"
        href="#"
        @click.prevent="handleNavClick('inicio')"
        aria-label="Noelia Cabral - Inicio"
      >
        <span class="logo-initials">NC</span>
        <span class="logo-name">Noelia Cabral</span>
      </a>

      <!-- Botón hamburguesa (solo mobile) -->
      <button
        class="navbar-toggler"
        type="button"
        @click="toggleMenu"
        aria-controls="navbarNav"
        :aria-expanded="isMenuOpen"
        :aria-label="
          isMenuOpen
            ? currentLang === 'es'
              ? 'Cerrar menú de navegación'
              : 'Close navigation menu'
            : currentLang === 'es'
              ? 'Abrir menú de navegación'
              : 'Open navigation menu'
        "
      >
        <i :class="['bx', isMenuOpen ? 'bx-x' : 'bx-menu']"></i>
      </button>

      <!-- Links -->
      <div class="nav-menu" :class="{ open: isMenuOpen }" id="navbarNav">
        <ul class="navbar-nav">
          <li class="nav-item">
            <a
              class="nav-link"
              :class="{ active: activeSection === 'inicio' }"
              href="#"
              @click.prevent="handleNavClick('inicio')"
            >
              {{ $t('navbar.inicio') }}
            </a>
          </li>
          <li class="nav-item">
            <a
              class="nav-link"
              :class="{ active: activeSection === 'acerca-de-mi' }"
              href="#acerca-de-mi"
              @click.prevent="handleNavClick('acerca-de-mi')"
            >
              {{ $t('navbar.acerca_de_mi') }}
            </a>
          </li>
          <li class="nav-item">
            <a
              class="nav-link"
              :class="{ active: activeSection === 'experiencia' }"
              href="#experiencia"
              @click.prevent="handleNavClick('experiencia')"
            >
              {{ $t('navbar.experiencia') }}
            </a>
          </li>
          <li class="nav-item">
            <a
              class="nav-link"
              :class="{ active: activeSection === 'mi-stack' }"
              href="#mi-stack"
              @click.prevent="handleNavClick('mi-stack')"
            >
              {{ $t('navbar.mis_habilidades') }}
            </a>
          </li>
          <li class="nav-item">
            <a
              class="nav-link"
              :class="{ active: activeSection === 'mis-proyectos' }"
              href="#mis-proyectos"
              @click.prevent="handleNavClick('mis-proyectos')"
            >
              {{ $t('navbar.mis_proyectos') }}
            </a>
          </li>
          <li class="nav-item">
            <a
              class="nav-link"
              :class="{ active: activeSection === 'contacto' }"
              href="#contacto"
              @click.prevent="handleNavClick('contacto')"
            >
              {{ $t('navbar.contacto') }}
            </a>
          </li>

          <li class="nav-controls">
            <button
              class="lang-btn"
              type="button"
              @click="toggleLanguage"
              :aria-label="currentLang === 'es' ? 'Cambiar idioma a Inglés' : 'Switch language to Spanish'"
            >
              {{ currentLang === 'es' ? 'EN' : 'ES' }}
            </button>

            <button
              class="dark-mode-btn"
              type="button"
              @click="toggleDarkMode"
              :aria-label="isDark ? 'Activar modo claro' : 'Activar modo oscuro'"
            >
              <i :class="['bx', isDark ? 'bx-sun' : 'bx-moon']"></i>
            </button>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { locale } = useI18n()
const isDark = ref(false)
const scrolled = ref(false)
const isMenuOpen = ref(false)
const activeSection = ref('inicio')

const sectionIds = ['acerca-de-mi', 'experiencia', 'mi-stack', 'mis-proyectos', 'contacto']
const currentLang = computed(() => locale.value)

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}

const closeMenu = () => {
  isMenuOpen.value = false
}

const handleNavClick = (sectionId) => {
  closeMenu()
  activeSection.value = sectionId
  if (sectionId === 'inicio') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }
  const target = document.getElementById(sectionId)
  if (!target) return

  const navbarEl = document.querySelector('.navbar')
  const navbarHeight = navbarEl ? navbarEl.offsetHeight + 16 : 80
  const targetPosition = target.getBoundingClientRect().top + window.scrollY - navbarHeight
  window.scrollTo({ top: targetPosition, behavior: 'smooth' })
}

const handleClickOutside = (event) => {
  const navbar = document.querySelector('.navbar')
  if (isMenuOpen.value && navbar && !navbar.contains(event.target)) {
    closeMenu()
  }
}

const handleResize = () => {
  if (window.innerWidth >= 992 && isMenuOpen.value) {
    closeMenu()
  }
}

const toggleLanguage = () => {
  locale.value = locale.value === 'es' ? 'en' : 'es'
  localStorage.setItem('language', locale.value)
  document.documentElement.lang = locale.value
}

const toggleDarkMode = () => {
  isDark.value = !isDark.value
  document.body.classList.toggle('dark-mode', isDark.value)
  localStorage.setItem('darkMode', isDark.value)
}

const updateActiveSection = () => {
  const scrollPos = window.scrollY
  if (scrollPos < 180) {
    activeSection.value = 'inicio'
    return
  }

  // Si llegamos al final de la página, marcar Contacto
  if (window.innerHeight + scrollPos >= document.documentElement.scrollHeight - 40) {
    activeSection.value = 'contacto'
    return
  }

  const probe = scrollPos + 160
  let current = 'inicio'
  for (const id of sectionIds) {
    const el = document.getElementById(id)
    if (el && el.offsetTop <= probe) {
      current = id
    }
  }
  activeSection.value = current
}

let ticking = false
const handleScroll = () => {
  if (!ticking) {
    window.requestAnimationFrame(() => {
      scrolled.value = window.scrollY > 24
      updateActiveSection()
      ticking = false
    })
    ticking = true
  }
}

onMounted(() => {
  const saved = localStorage.getItem('darkMode') === 'true'
  isDark.value = saved
  document.body.classList.toggle('dark-mode', saved)

  window.addEventListener('scroll', handleScroll, { passive: true })
  document.addEventListener('click', handleClickOutside)
  window.addEventListener('resize', handleResize)
  handleScroll()
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll)
  document.removeEventListener('click', handleClickOutside)
  window.removeEventListener('resize', handleResize)
})
</script>

<style scoped>
.navbar {
  background-color: var(--bg-nav);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  padding: 0.85rem 1.5rem;
  border-bottom: 1px solid var(--border-subtle);
  position: fixed;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 100%;
  z-index: 9990;
  transition:
    top 0.35s cubic-bezier(0.16, 1, 0.3, 1),
    width 0.35s cubic-bezier(0.16, 1, 0.3, 1),
    max-width 0.35s cubic-bezier(0.16, 1, 0.3, 1),
    border-radius 0.35s cubic-bezier(0.16, 1, 0.3, 1),
    padding 0.35s cubic-bezier(0.16, 1, 0.3, 1),
    background-color 0.35s ease,
    border-color 0.35s ease,
    box-shadow 0.35s ease;
}

.navbar.scrolled {
  top: 0.9rem;
  width: calc(100% - 2rem);
  max-width: 1120px;
  border-radius: 16px;
  border: 1px solid var(--border-strong);
  box-shadow: var(--shadow-md);
  background-color: var(--bg-nav-scrolled);
  padding: 0.55rem 1.25rem;
}

.nav-inner {
  width: 100%;
  max-width: var(--container-max);
  margin: 0 auto;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
}

.navbar-brand {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  text-decoration: none;
  padding: 0;
  margin: 0;
}

.logo-initials {
  background: var(--accent-gradient);
  color: #ffffff;
  font-family: 'Outfit', sans-serif;
  font-weight: 800;
  font-size: 0.92rem;
  width: 34px;
  height: 34px;
  border-radius: 10px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  letter-spacing: -0.02em;
  box-shadow: 0 4px 12px rgba(125, 62, 106, 0.25);
}

.logo-name {
  font-family: 'Outfit', sans-serif;
  font-weight: 700;
  font-size: 1.05rem;
  color: var(--text-primary);
  letter-spacing: -0.02em;
}

.nav-menu {
  display: flex;
  align-items: center;
}

.navbar-nav {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 0.2rem;
}

.nav-item {
  display: flex;
  align-items: center;
}

.nav-link {
  position: relative;
  display: inline-block;
  padding: 0.45rem 0.85rem;
  font-family: 'Inter', sans-serif;
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--text-secondary);
  border-radius: 9px;
  transition: color 0.2s ease, background-color 0.2s ease;
  text-decoration: none;
}

.nav-link:hover {
  color: var(--accent-primary);
  background-color: var(--accent-soft);
}

.nav-link.active {
  color: var(--accent-primary);
  background-color: var(--accent-soft);
  font-weight: 600;
}

.nav-link.active::after {
  content: '';
  position: absolute;
  bottom: 4px;
  left: 50%;
  transform: translateX(-50%);
  width: 18px;
  height: 2px;
  border-radius: 2px;
  background: var(--accent-primary);
}

.nav-controls {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  margin-left: 0.75rem;
  padding-left: 0.75rem;
  border-left: 1px solid var(--border-subtle);
}

.lang-btn {
  background: var(--bg-surface);
  color: var(--text-primary);
  border: 1px solid var(--border-strong);
  border-radius: 9px;
  padding: 0.42rem 0.65rem;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.76rem;
  font-weight: 600;
  line-height: 1;
  cursor: pointer;
  transition: all 0.2s ease;
}

.lang-btn:hover {
  border-color: var(--accent-primary);
  color: var(--accent-primary);
  background: var(--accent-soft);
}

.dark-mode-btn {
  background: var(--bg-surface);
  border: 1px solid var(--border-strong);
  color: var(--text-secondary);
  border-radius: 9px;
  width: 34px;
  height: 34px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
  cursor: pointer;
  transition: all 0.2s ease;
}

.dark-mode-btn:hover {
  color: var(--accent-primary);
  border-color: var(--accent-primary);
  background: var(--accent-soft);
}

.navbar-toggler {
  border: 1px solid var(--border-strong);
  border-radius: 10px;
  padding: 0.35rem 0.55rem;
  color: var(--text-primary);
  background: var(--bg-surface);
  font-size: 1.4rem;
  line-height: 1;
  display: none;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.navbar-toggler:focus {
  outline: none;
  box-shadow: 0 0 0 3px var(--accent-soft-strong);
}

@media (max-width: 991px) {
  .navbar-toggler {
    display: inline-flex;
  }

  .navbar.scrolled {
    width: calc(100% - 1rem);
    border-radius: 14px;
    padding: 0.55rem 1rem;
  }

  .nav-menu {
    display: none;
    width: 100%;
    margin-top: 0.85rem;
    padding: 0.9rem;
    border-radius: 14px;
    background: var(--bg-surface);
    border: 1px solid var(--border-subtle);
    box-shadow: var(--shadow-md);
  }

  .nav-menu.open {
    display: block;
  }

  .navbar-nav {
    flex-direction: column;
    align-items: stretch;
    gap: 0.25rem;
  }

  .nav-item {
    width: 100%;
  }

  .nav-link {
    width: 100%;
    padding: 0.65rem 0.85rem;
    text-align: left;
  }

  .nav-link.active::after {
    display: none;
  }

  .nav-controls {
    margin-left: 0;
    margin-top: 0.65rem;
    padding-left: 0;
    padding-top: 0.75rem;
    border-left: none;
    border-top: 1px solid var(--border-subtle);
    width: 100%;
    justify-content: flex-start;
  }

  .lang-btn {
    padding: 0.5rem 0.9rem;
  }

  .dark-mode-btn {
    width: 38px;
    height: 38px;
  }
}
</style>
