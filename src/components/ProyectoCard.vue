<template>
  <article class="proyecto-card" ref="cardElement">
    <div class="carousel-container" @click="abrirModal">
      <span v-if="badgeEstado" class="card-status-badge" :class="{ 'is-live': esEnProduccion }">
        <span v-if="esEnProduccion" class="live-dot"></span>
        {{ badgeEstado }}
      </span>

      <img
        :src="imagenes[indiceActual]"
        :alt="titulo"
        class="proyecto-imagen"
        loading="lazy"
        decoding="async"
        width="640"
        height="360"
      />

      <button
        v-if="imagenes && imagenes.length > 1"
        class="flecha flecha-izq"
        @click.stop="imagenAnterior"
        aria-label="Imagen anterior"
      >
        ‹
      </button>
      <button
        v-if="imagenes && imagenes.length > 1"
        class="flecha flecha-der"
        @click.stop="imagenSiguiente"
        aria-label="Imagen siguiente"
      >
        ›
      </button>

      <div v-if="imagenes && imagenes.length > 1" class="indicadores">
        <button
          v-for="(img, i) in imagenes"
          :key="i"
          type="button"
          class="punto"
          :class="{ activo: i === indiceActual }"
          @click.stop="irAImagen(i)"
          :aria-label="'Ir a imagen ' + (i + 1) + ' de ' + titulo"
        ></button>
      </div>
    </div>

    <div class="proyecto-info">
      <h3 class="proyecto-titulo">{{ titulo }}</h3>
      <p v-if="subtitulo" class="proyecto-subtitulo">{{ subtitulo }}</p>
      <p class="proyecto-descripcion">{{ descripcion }}</p>

      <div v-if="highlights && highlights.length" class="card-highlights">
        <span v-for="(item, idx) in highlights" :key="idx" class="card-highlight-pill">
          {{ item }}
        </span>
      </div>

      <div v-if="tecnologias && tecnologias.length" class="proyecto-tecnologias">
        <div class="tecnologias-iconos">
          <div v-for="(tech, idx) in tecnologias" :key="idx" class="tech-icono-wrapper">
            <img
              :src="tech.icono"
              :alt="tech.nombre"
              class="tech-icono"
              loading="lazy"
              decoding="async"
              width="20"
              height="20"
            />
            <span class="tech-tooltip">{{ tech.nombre }}</span>
          </div>
        </div>
      </div>

      <div class="proyecto-buttons">
        <a
          v-if="esDemoValido"
          class="btn-accent btn-card"
          :href="demo"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="$t('proyectos.botones.demo') + ' - ' + titulo"
        >
          <i class="bx bx-link-external"></i>
          <span>{{ $t('proyectos.botones.demo') }}</span>
        </a>
        <a
          v-if="esGithubValido"
          class="btn-outline-clean btn-card"
          :href="github"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="$t('proyectos.botones.codigo') + ' - ' + titulo"
        >
          <i class="bx bxl-github"></i>
          <span>{{ $t('proyectos.botones.codigo') }}</span>
        </a>
        <a
          v-if="!esDemoValido && !esGithubValido && esLinkValido"
          class="btn-outline-clean btn-card"
          :href="link"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="$t('proyectos.botones.ver') + ' - ' + titulo"
        >
          <i class="bx bx-link-external"></i>
          <span>{{ $t('proyectos.botones.ver') }}</span>
        </a>
      </div>
    </div>

    <teleport to="body">
      <div v-if="modalAbierto" class="modal-overlay" @click.self="cerrarModal">
        <div class="modal-content">
          <button class="modal-cerrar" @click="cerrarModal" aria-label="Cerrar modal">×</button>

          <div class="modal-carrusel">
            <button
              v-if="imagenes && imagenes.length > 1"
              class="modal-flecha izquierda"
              @click="modalAnterior"
              aria-label="Imagen anterior"
            >
              ‹
            </button>

            <img
              :src="imagenes[modalIndice]"
              :alt="'Vista ampliada de ' + titulo"
              class="modal-imagen-grande"
            />

            <button
              v-if="imagenes && imagenes.length > 1"
              class="modal-flecha derecha"
              @click="modalSiguiente"
              aria-label="Imagen siguiente"
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </teleport>
  </article>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, computed } from 'vue'

const props = defineProps({
  titulo: String,
  subtitulo: String,
  descripcion: String,
  imagenes: Array,
  link: String,
  demo: String,
  github: String,
  tecnologias: Array,
  highlights: Array,
  badgeEstado: String,
  esEnProduccion: { type: Boolean, default: false },
})

const esLinkValido = computed(() => props.link && props.link.startsWith('http'))
const esDemoValido = computed(() => props.demo && props.demo.startsWith('http'))
const esGithubValido = computed(() => props.github && props.github.startsWith('http'))

const cardElement = ref(null)
const indiceActual = ref(0)
let intervalo = null
let observer = null

const imagenSiguiente = () => {
  if (!props.imagenes || !props.imagenes.length) return
  indiceActual.value = (indiceActual.value + 1) % props.imagenes.length
}

const imagenAnterior = () => {
  if (!props.imagenes || !props.imagenes.length) return
  indiceActual.value = (indiceActual.value - 1 + props.imagenes.length) % props.imagenes.length
}

const irAImagen = (i) => {
  indiceActual.value = i
}

const iniciarIntervalo = () => {
  if (intervalo || !props.imagenes || props.imagenes.length <= 1) return
  intervalo = setInterval(imagenSiguiente, 3800)
}

const detenerIntervalo = () => {
  if (intervalo) {
    clearInterval(intervalo)
    intervalo = null
  }
}

onMounted(() => {
  if ('IntersectionObserver' in window && cardElement.value) {
    observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) iniciarIntervalo()
        else detenerIntervalo()
      },
      { threshold: 0.1 },
    )
    observer.observe(cardElement.value)
  } else {
    iniciarIntervalo()
  }
})

onBeforeUnmount(() => {
  detenerIntervalo()
  if (observer) observer.disconnect()
  window.removeEventListener('keydown', handleKeydown)
})

const modalAbierto = ref(false)
const modalIndice = ref(0)

const handleKeydown = (e) => {
  if (!modalAbierto.value) return
  if (e.key === 'Escape') cerrarModal()
  else if (e.key === 'ArrowRight') modalSiguiente()
  else if (e.key === 'ArrowLeft') modalAnterior()
}

const abrirModal = () => {
  modalIndice.value = indiceActual.value
  modalAbierto.value = true
  window.addEventListener('keydown', handleKeydown)
}

const cerrarModal = () => {
  modalAbierto.value = false
  window.removeEventListener('keydown', handleKeydown)
}

const modalSiguiente = () => {
  if (!props.imagenes || !props.imagenes.length) return
  modalIndice.value = (modalIndice.value + 1) % props.imagenes.length
}

const modalAnterior = () => {
  if (!props.imagenes || !props.imagenes.length) return
  modalIndice.value = (modalIndice.value - 1 + props.imagenes.length) % props.imagenes.length
}
</script>

<style scoped>
.proyecto-card {
  background: var(--bg-surface);
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-subtle);
  box-shadow: var(--shadow-sm);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
}

.proyecto-card:hover {
  transform: translateY(-4px);
  border-color: var(--accent-border);
  box-shadow: var(--shadow-md);
}

.carousel-container {
  position: relative;
  width: 100%;
  cursor: zoom-in;
  overflow: hidden;
  background: var(--bg-surface-soft);
}

.card-status-badge {
  position: absolute;
  top: 12px;
  left: 12px;
  z-index: 4;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.28rem 0.65rem;
  border-radius: 8px;
  background: rgba(18, 14, 26, 0.8);
  backdrop-filter: blur(6px);
  color: #f4f1f8;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.68rem;
  font-weight: 600;
  border: 1px solid rgba(255, 255, 255, 0.14);
}

.live-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #4ade80;
}

.proyecto-imagen {
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  object-position: top center;
  border-bottom: 1px solid var(--border-subtle);
  display: block;
  transition: transform 0.45s ease;
}

.proyecto-card:hover .proyecto-imagen {
  transform: scale(1.04);
}

.flecha {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(20, 16, 28, 0.55);
  color: #fff;
  border: none;
  font-size: 1.4rem;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  opacity: 0;
  transition: opacity 0.2s ease, background-color 0.2s ease;
}

.carousel-container:hover .flecha {
  opacity: 1;
}

.flecha:hover {
  background: rgba(20, 16, 28, 0.85);
}

.flecha-izq {
  left: 10px;
}

.flecha-der {
  right: 10px;
}

.indicadores {
  position: absolute;
  bottom: 10px;
  width: 100%;
  display: flex;
  justify-content: center;
  gap: 5px;
}

.punto {
  width: 7px;
  height: 7px;
  background: rgba(255, 255, 255, 0.65);
  border: none;
  padding: 0;
  border-radius: 50%;
  cursor: pointer;
  transition: all 0.2s ease;
}

.punto.activo {
  background: var(--accent-primary);
  width: 16px;
  border-radius: 999px;
}

.proyecto-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 1.45rem;
  text-align: left;
}

.proyecto-titulo {
  font-family: 'Outfit', sans-serif;
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0 0 0.25rem 0;
  line-height: 1.3;
}

.proyecto-subtitulo {
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--accent-primary);
  margin: 0 0 0.7rem 0;
}

.proyecto-descripcion {
  font-size: 0.9rem;
  line-height: 1.62;
  color: var(--text-secondary);
  margin: 0 0 1rem 0;
}

.card-highlights {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-bottom: 1.1rem;
}

.card-highlight-pill {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.7rem;
  font-weight: 500;
  color: var(--text-secondary);
  background: var(--bg-surface-soft);
  border: 1px solid var(--border-subtle);
  padding: 0.22rem 0.55rem;
  border-radius: 6px;
}

.proyecto-tecnologias {
  margin-top: auto;
  margin-bottom: 1.15rem;
}

.tecnologias-iconos {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  align-items: center;
}

.tech-icono-wrapper {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.28rem;
  border-radius: 7px;
  background: var(--bg-surface-soft);
  border: 1px solid var(--border-subtle);
  transition: transform 0.2s ease, border-color 0.2s ease;
}

.tech-icono-wrapper:hover {
  transform: translateY(-2px);
  border-color: var(--accent-border);
}

.tech-icono {
  width: 20px;
  height: 20px;
  object-fit: contain;
}

.tech-tooltip {
  position: absolute;
  bottom: 100%;
  left: 50%;
  transform: translateX(-50%) translateY(0) scale(0.9);
  background: #1a1523;
  color: #fff;
  padding: 4px 8px;
  border-radius: 6px;
  font-size: 0.7rem;
  font-weight: 600;
  white-space: nowrap;
  pointer-events: none;
  opacity: 0;
  transition: all 0.18s ease;
  z-index: 20;
}

.tech-icono-wrapper:hover .tech-tooltip {
  opacity: 1;
  transform: translateX(-50%) translateY(-6px) scale(1);
}

.proyecto-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}

.btn-card {
  padding: 0.58rem 1.05rem;
  font-size: 0.84rem;
}

/* Modal */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(10, 8, 16, 0.86);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  z-index: 99999;
}

.modal-content {
  position: relative;
  width: min(92vw, 1100px);
  height: 84vh;
  background: var(--bg-surface);
  border: 1px solid var(--border-strong);
  border-radius: 18px;
  padding: 1rem;
  overflow: hidden;
}

.modal-cerrar {
  position: absolute;
  top: 14px;
  right: 14px;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  font-size: 1.7rem;
  line-height: 1;
  background: rgba(20, 16, 28, 0.72);
  color: #fff;
  border: none;
  cursor: pointer;
  z-index: 10;
}

.modal-carrusel {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal-imagen-grande {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  border-radius: 10px;
}

.modal-flecha {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: none;
  background: rgba(20, 16, 28, 0.65);
  color: #fff;
  font-size: 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.modal-flecha.izquierda {
  left: 12px;
}

.modal-flecha.derecha {
  right: 12px;
}
</style>
