<template>
  <header class="hero-wrapper">
    <NavbarComponent />

    <div class="hero-section">
      <div class="hero-grid">
        <!-- Columna izquierda: Posicionamiento y CTAs -->
        <div class="hero-content">
          <div class="hero-badge">
            <span class="pulse-dot"></span>
            <span>{{ $t('header.badge') }}</span>
          </div>

          <p class="hero-greeting">{{ $t('header.saludo') }}</p>
          <h1 class="hero-name">{{ $t('header.nombre') }}</h1>
          <h2 class="hero-role">{{ $t('header.rol') }}</h2>

          <p class="hero-stack-line">
            <i class="bx bx-code-alt"></i>
            <span>{{ $t('header.especialidad') }}</span>
          </p>

          <p class="hero-summary">{{ $t('header.resumen') }}</p>

          <div class="hero-actions">
            <a href="#mis-proyectos" class="btn-accent" @click.prevent="scrollTo('#mis-proyectos')">
              <span>{{ $t('header.cta_proyectos') }}</span>
              <i class="bx bx-right-arrow-alt"></i>
            </a>

            <a
              href="./img/cv/Cv_Cabral_Noelia_2026.pdf"
              download
              class="btn-outline-clean"
              aria-label="Descargar Curriculum Vitae de Noelia Cabral"
            >
              <i class="bx bx-download"></i>
              <span>{{ $t('header.cta_cv') }}</span>
            </a>
          </div>

          <div class="hero-socials">
            <a
              href="https://github.com/dakoo096"
              target="_blank"
              rel="noopener noreferrer"
              class="hero-social-link"
              aria-label="GitHub de Noelia Cabral"
            >
              <i class="bx bxl-github"></i>
              <span>GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/noelia-cabral-381723140"
              target="_blank"
              rel="noopener noreferrer"
              class="hero-social-link"
              aria-label="LinkedIn de Noelia Cabral"
            >
              <i class="bx bxl-linkedin"></i>
              <span>LinkedIn</span>
            </a>
            <a
              href="mailto:araceli.c.cjm@gmail.com"
              class="hero-social-link"
              aria-label="Correo electrónico de Noelia Cabral"
            >
              <i class="bx bx-envelope"></i>
              <span>araceli.c.cjm@gmail.com</span>
            </a>
          </div>
        </div>

        <!-- Columna derecha: Caricatura integrada de forma limpia -->
        <div class="hero-visual">
          <div class="avatar-stage">
            <div class="avatar-glow"></div>
            <div class="avatar-ring"></div>
            <img
              src="/img/caricatura-2.webp"
              alt="Ilustración de Noelia Cabral"
              class="hero-caricatura floating-img"
              width="422"
              height="540"
              fetchpriority="high"
              loading="eager"
              decoding="async"
            />

            <div class="floating-chip chip-top">
              <i class="bx bx-server"></i>
              <span>Java 21 · Spring Cloud</span>
            </div>

            <div class="floating-chip chip-bottom">
              <i class="bx bx-data"></i>
              <span>FastAPI · PostgreSQL · Docker</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import NavbarComponent from './MiNavbar.vue'

const scrollTo = (selector) => {
  const el = document.querySelector(selector)
  if (!el) return
  const nav = document.querySelector('.navbar')
  const offset = nav ? nav.offsetHeight + 16 : 80
  const top = el.getBoundingClientRect().top + window.scrollY - offset
  window.scrollTo({ top, behavior: 'smooth' })
}
</script>

<style scoped>
.hero-wrapper {
  position: relative;
  width: 100%;
  padding-top: 5.5rem;
  border-bottom: 1px solid var(--border-subtle);
  background: linear-gradient(180deg, transparent 0%, var(--accent-soft) 100%);
  overflow: hidden;
}

.hero-section {
  width: 100%;
  max-width: var(--container-max);
  margin: 0 auto;
  padding: 3.2rem 1.5rem 4rem;
}

.hero-grid {
  display: grid;
  grid-template-columns: 1.22fr 0.78fr;
  align-items: center;
  gap: 3rem;
}

/* Badge de estado */
.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.4rem 0.9rem;
  border-radius: 999px;
  background: var(--bg-surface);
  border: 1px solid var(--border-strong);
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.76rem;
  font-weight: 500;
  color: var(--text-secondary);
  box-shadow: var(--shadow-xs);
  margin-bottom: 1.5rem;
}

.pulse-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--status-green-dot);
  position: relative;
  flex-shrink: 0;
}

.pulse-dot::after {
  content: '';
  position: absolute;
  inset: -2px;
  border-radius: 50%;
  background: var(--status-green-dot);
  opacity: 0.55;
  animation: pulse-ring 2.2s cubic-bezier(0.24, 0, 0.38, 1) infinite;
}

@keyframes pulse-ring {
  0% {
    transform: scale(1);
    opacity: 0.6;
  }
  70%,
  100% {
    transform: scale(2.4);
    opacity: 0;
  }
}

.hero-greeting {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--accent-primary);
  margin: 0 0 0.35rem 0;
}

.hero-name {
  font-size: clamp(2.6rem, 5.2vw, 4.1rem);
  font-weight: 800;
  line-height: 1.06;
  letter-spacing: -0.035em;
  color: var(--text-primary);
  margin: 0 0 0.65rem 0;
}

.hero-role {
  font-size: clamp(1.2rem, 2.2vw, 1.55rem);
  font-weight: 700;
  color: var(--accent-primary);
  margin: 0 0 1rem 0;
  line-height: 1.3;
}

.hero-stack-line {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.84rem;
  font-weight: 500;
  color: var(--text-secondary);
  background: var(--bg-surface-soft);
  border: 1px solid var(--border-subtle);
  padding: 0.45rem 0.85rem;
  border-radius: 10px;
  margin: 0 0 1.35rem 0;
}

.hero-stack-line i {
  color: var(--accent-primary);
  font-size: 1.05rem;
}

.hero-summary {
  font-size: 1.02rem;
  line-height: 1.7;
  color: var(--text-secondary);
  max-width: 580px;
  margin: 0 0 1.9rem 0;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.85rem;
  margin-bottom: 1.85rem;
}

.hero-socials {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.65rem 1.25rem;
  padding-top: 1.35rem;
  border-top: 1px solid var(--border-subtle);
}

.hero-social-link {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.86rem;
  font-weight: 500;
  color: var(--text-muted);
  text-decoration: none;
  transition: color 0.2s ease, transform 0.2s ease;
}

.hero-social-link i {
  font-size: 1.15rem;
}

.hero-social-link:hover {
  color: var(--accent-primary);
  transform: translateY(-1px);
}

/* Columna visual derecha */
.hero-visual {
  display: flex;
  justify-content: center;
  align-items: center;
}

.avatar-stage {
  position: relative;
  width: 100%;
  max-width: 390px;
  aspect-ratio: 4 / 4.4;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  border-radius: 28px;
  background: linear-gradient(160deg, var(--bg-surface) 0%, var(--bg-surface-soft) 100%);
  border: 1px solid var(--border-subtle);
  box-shadow: var(--shadow-md);
  overflow: visible;
  padding: 1rem 1rem 0;
}

.avatar-glow {
  position: absolute;
  inset: 14% 12% 10%;
  border-radius: 50%;
  background: radial-gradient(circle, var(--hero-glow-1) 0%, transparent 72%);
  filter: blur(22px);
  pointer-events: none;
}

.avatar-ring {
  position: absolute;
  width: 78%;
  aspect-ratio: 1;
  top: 14%;
  border-radius: 50%;
  border: 1px dashed var(--accent-border);
  pointer-events: none;
}

.hero-caricatura {
  position: relative;
  z-index: 2;
  width: auto;
  height: 96%;
  max-width: 92%;
  object-fit: contain;
  object-position: bottom center;
  filter: drop-shadow(0 14px 24px rgba(34, 21, 45, 0.14));
}

.floating-img {
  animation: gentle-float 6s ease-in-out infinite;
}

@keyframes gentle-float {
  0%,
  100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-8px);
  }
}

.floating-chip {
  position: absolute;
  z-index: 3;
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.5rem 0.85rem;
  border-radius: 12px;
  background: var(--bg-glass);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid var(--border-strong);
  box-shadow: var(--shadow-sm);
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--text-primary);
  white-space: nowrap;
}

.floating-chip i {
  color: var(--accent-primary);
  font-size: 0.95rem;
}

.chip-top {
  top: 1.25rem;
  left: -1.4rem;
}

.chip-bottom {
  bottom: 1.4rem;
  right: -1.1rem;
}

/* Responsive */
@media (max-width: 992px) {
  .hero-grid {
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }

  .hero-content {
    order: 1;
  }

  .hero-visual {
    order: 2;
  }

  .avatar-stage {
    max-width: 320px;
  }

  .chip-top {
    left: -0.5rem;
  }

  .chip-bottom {
    right: -0.5rem;
  }
}

@media (max-width: 576px) {
  .hero-section {
    padding: 2rem 1.1rem 3rem;
  }

  .hero-actions {
    flex-direction: column;
    align-items: stretch;
  }

  .hero-actions a {
    width: 100%;
  }

  .floating-chip {
    font-size: 0.68rem;
    padding: 0.4rem 0.7rem;
  }

  .chip-top {
    top: 0.75rem;
    left: 0.5rem;
  }

  .chip-bottom {
    bottom: 0.75rem;
    right: 0.5rem;
  }
}
</style>
