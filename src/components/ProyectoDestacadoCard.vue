<template>
  <article class="proyecto-card-destacado" ref="cardElement">
    <!-- Carrusel izquierda -->
    <div class="destacado-carousel" @click="abrirModal">
      <img
        v-if="!imagenError[indiceActual]"
        :src="imagenes[indiceActual]"
        :alt="titulo + ' - Vista ' + (indiceActual + 1)"
        class="destacado-imagen"
        loading="lazy"
        decoding="async"
        width="640"
        height="400"
        @error="onImageError(indiceActual)"
      />

      <button
        v-if="imagenes.length > 1"
        class="flecha flecha-izq"
        @click.stop="imagenAnterior"
        aria-label="Imagen anterior"
      >
        ‹
      </button>
      <button
        v-if="imagenes.length > 1"
        class="flecha flecha-der"
        @click.stop="imagenSiguiente"
        aria-label="Imagen siguiente"
      >
        ›
      </button>

      <div v-if="imagenes.length > 1" class="indicadores">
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

    <!-- Contenido derecha -->
    <div class="destacado-info">
      <div class="destacado-badges">
        <span class="badge-destacado-principal">
          <i class="bx bxs-star"></i>
          {{ badgeText }}
        </span>
        <span v-if="badgeEstado" class="badge-estado" :class="{ 'badge-live': esEnProduccion }">
          <span v-if="esEnProduccion" class="live-dot"></span>
          {{ badgeEstado }}
        </span>
      </div>

      <h3 class="destacado-titulo">{{ titulo }}</h3>
      <p v-if="subtitulo" class="destacado-subtitulo">{{ subtitulo }}</p>
      <p class="destacado-descripcion">{{ descripcion }}</p>

      <div v-if="highlights && highlights.length" class="destacado-highlights">
        <span v-for="(item, idx) in highlights" :key="idx" class="highlight-pill">
          <i class="bx bx-check"></i>
          {{ item }}
        </span>
      </div>

      <div v-if="tecnologias && tecnologias.length" class="destacado-tecnologias">
        <span class="tecnologias-leyenda">{{ $t('proyectos.tecnologias') }}</span>
        <div class="tecnologias-iconos">
          <div v-for="(tech, idx) in tecnologias" :key="idx" class="tech-icono-wrapper">
            <img
              :src="tech.icono"
              :alt="tech.nombre"
              class="tech-icono"
              loading="lazy"
              decoding="async"
              width="24"
              height="24"
            />
            <span class="tech-tooltip">{{ tech.nombre }}</span>
          </div>
        </div>
      </div>

      <div class="destacado-buttons">
        <a
          v-if="esDemoValido"
          class="btn-accent btn-sm-card"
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
          class="btn-outline-clean btn-sm-card"
          :href="github"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="$t('proyectos.botones.codigo') + ' - ' + titulo"
        >
          <i class="bx bxl-github"></i>
          <span>{{ $t('proyectos.botones.codigo') }}</span>
        </a>
      </div>
    </div>

    <!-- Modal ampliado -->
    <teleport to="body">
      <div v-if="modalAbierto" class="modal-overlay" @click.self="cerrarModal">
        <div class="modal-content">
          <button class="modal-cerrar" @click="cerrarModal" aria-label="Cerrar modal">×</button>

          <div class="modal-carrusel">
            <button
              v-if="imagenes.length > 1"
              class="modal-flecha izquierda"
              @click="modalAnterior"
              aria-label="Anterior"
            >
              ‹
            </button>

            <img
              :src="imagenes[modalIndice]"
              :alt="titulo + ' ampliado'"
              class="modal-imagen-grande"
            />

            <button
              v-if="imagenes.length > 1"
              class="modal-flecha derecha"
              @click="modalSiguiente"
              aria-label="Siguiente"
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
import { ref, reactive, computed, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({
  titulo: { type: String, required: true },
  subtitulo: { type: String, default: '' },
  descripcion: { type: String, required: true },
  imagenes: { type: Array, default: () => [] },
  demo: { type: String, default: '' },
  github: { type: String, default: '' },
  tecnologias: { type: Array, default: () => [] },
  highlights: { type: Array, default: () => [] },
  badgeText: { type: String, default: '' },
  badgeEstado: { type: String, default: '' },
  esEnProduccion: { type: Boolean, default: false },
})

const esDemoValido = computed(() => props.demo && props.demo.startsWith('http'))
const esGithubValido = computed(() => props.github && props.github.startsWith('http'))

const imagenError = reactive({})
const onImageError = (index) => {
  imagenError[index] = true
}

const cardElement = ref(null)
const indiceActual = ref(0)
let intervalo = null
let observer = null

const imagenSiguiente = () => {
  if (!props.imagenes.length) return
  indiceActual.value = (indiceActual.value + 1) % props.imagenes.length
}

const imagenAnterior = () => {
  if (!props.imagenes.length) return
  indiceActual.value = (indiceActual.value - 1 + props.imagenes.length) % props.imagenes.length
}

const irAImagen = (i) => {
  indiceActual.value = i
}

const iniciarIntervalo = () => {
  if (intervalo || props.imagenes.length <= 1) return
  intervalo = setInterval(imagenSiguiente, 4500)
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
  if (!props.imagenes.length) return
  modalIndice.value = (modalIndice.value + 1) % props.imagenes.length
}

const modalAnterior = () => {
  if (!props.imagenes.length) return
  modalIndice.value = (modalIndice.value - 1 + props.imagenes.length) % props.imagenes.length
}
</script>

<style scoped>
.proyecto-card-destacado {
  width: 100%;
  margin-bottom: 2rem;
  background: var(--bg-surface);
  border-radius: var(--radius-lg);
  border: 1px solid var(--accent-border);
  box-shadow: var(--shadow-md);
  display: grid;
  grid-template-columns: 1.02fr 0.98fr;
  overflow: hidden;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.proyecto-card-destacado:hover {
  transform: translateY(-3px);
}

.destacado-carousel {
  position: relative;
  min-height: 390px;
  background: var(--bg-surface-soft);
  border-right: 1px solid var(--border-subtle);
  overflow: hidden;
  cursor: zoom-in;
}

.destacado-imagen {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top center;
  transition: transform 0.45s ease;
}

.proyecto-card-destacado:hover .destacado-imagen {
  transform: scale(1.03);
}

.destacado-info {
  padding: 2rem 2.2rem;
  display: flex;
  flex-direction: column;
  text-align: left;
}

.destacado-badges {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.9rem;
}

.badge-destacado-principal {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.28rem 0.7rem;
  border-radius: 8px;
  background: var(--accent-soft);
  border: 1px solid var(--accent-border);
  color: var(--accent-primary);
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.04em;
}

.badge-estado {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.7rem;
  font-weight: 500;
  color: var(--text-muted);
  background: var(--bg-surface-soft);
  border: 1px solid var(--border-subtle);
  padding: 0.28rem 0.65rem;
  border-radius: 8px;
}

.badge-estado.badge-live {
  color: var(--status-green);
  background: var(--status-green-bg);
  border-color: transparent;
  font-weight: 600;
}

.live-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--status-green-dot);
}

.destacado-titulo {
  font-family: 'Outfit', sans-serif;
  font-size: 1.6rem;
  font-weight: 800;
  color: var(--text-primary);
  margin: 0 0 0.3rem 0;
  line-height: 1.22;
}

.destacado-subtitulo {
  font-size: 0.94rem;
  font-weight: 600;
  color: var(--accent-primary);
  margin: 0 0 0.9rem 0;
}

.destacado-descripcion {
  font-size: 0.93rem;
  line-height: 1.65;
  color: var(--text-secondary);
  margin: 0 0 1.15rem 0;
}

.destacado-highlights {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-bottom: 1.25rem;
}

.highlight-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  font-weight: 500;
  color: var(--text-primary);
  background: var(--bg-surface-soft);
  border: 1px solid var(--border-subtle);
  padding: 0.26rem 0.65rem;
  border-radius: 8px;
}

.highlight-pill i {
  color: var(--accent-primary);
  font-size: 0.9rem;
}

.destacado-tecnologias {
  margin-top: auto;
  margin-bottom: 1.35rem;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.tecnologias-leyenda {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.72rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--text-muted);
}

.tecnologias-iconos {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  align-items: center;
}

.tech-icono-wrapper {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.3rem;
  border-radius: 8px;
  background: var(--bg-surface-soft);
  border: 1px solid var(--border-subtle);
  transition: transform 0.2s ease, border-color 0.2s ease;
}

.tech-icono-wrapper:hover {
  transform: translateY(-2px);
  border-color: var(--accent-border);
}

.tech-icono {
  width: 22px;
  height: 22px;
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

.destacado-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 0.7rem;
}

.btn-sm-card {
  padding: 0.62rem 1.2rem;
  font-size: 0.86rem;
}

/* Flechas e indicadores */
.flecha {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(20, 16, 28, 0.55);
  color: #fff;
  border: none;
  font-size: 1.5rem;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  opacity: 0;
  transition: opacity 0.25s ease, background-color 0.25s ease;
  z-index: 4;
}

.destacado-carousel:hover .flecha {
  opacity: 1;
}

.flecha:hover {
  background: rgba(20, 16, 28, 0.85);
}

.flecha-izq {
  left: 12px;
}

.flecha-der {
  right: 12px;
}

.indicadores {
  position: absolute;
  bottom: 12px;
  width: 100%;
  display: flex;
  justify-content: center;
  gap: 6px;
  z-index: 4;
}

.punto {
  width: 8px;
  height: 8px;
  background: rgba(255, 255, 255, 0.65);
  border: none;
  padding: 0;
  border-radius: 50%;
  cursor: pointer;
  transition: all 0.2s ease;
}

.punto.activo {
  background: var(--accent-primary);
  width: 20px;
  border-radius: 999px;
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

@media (max-width: 960px) {
  .proyecto-card-destacado {
    grid-template-columns: 1fr;
  }

  .destacado-carousel {
    min-height: 260px;
    border-right: none;
    border-bottom: 1px solid var(--border-subtle);
  }

  .destacado-info {
    padding: 1.5rem;
  }
}
</style>
