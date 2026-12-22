<template>
  <section
    class="portfolio-section contacto-section"
    id="contacto"
    data-aos="fade-up"
    data-aos-duration="500"
  >
    <div class="section-header">
      <span class="section-kicker">{{ $t('contacto.kicker') }}</span>
      <h2 class="section-title">{{ $t('contacto.titulo') }}</h2>
      <p class="section-subtitle">{{ $t('contacto.subtitulo') }}</p>
    </div>

    <div class="contacto-shell">
      <!-- Panel izquierdo: Caricatura integrada limpiamente + canales rápidos -->
      <div class="contacto-aside">
        <div class="aside-info">
          <p class="aside-text">{{ $t('contacto.texto') }}</p>

          <div class="direct-email-box">
            <span class="direct-email">araceli.c.cjm@gmail.com</span>
            <button
              type="button"
              class="copy-btn"
              @click="copiarEmail"
              :aria-label="$t('contacto.copiar_email')"
            >
              <i :class="['bx', emailCopiado ? 'bx-check' : 'bx-copy']"></i>
              <span>{{ emailCopiado ? $t('contacto.email_copiado') : $t('contacto.copiar_email') }}</span>
            </button>
          </div>
        </div>

        <div class="aside-illustration">
          <div class="aside-glow"></div>
          <img
            src="/img/caricaturacontacto-2.webp"
            alt="Ilustración de Noelia Cabral señalando el formulario de contacto"
            class="contact-caricatura floating-img"
            width="422"
            height="571"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>

      <!-- Panel derecho: Formulario + redes -->
      <div class="contacto-form-col">
        <form id="contact-form" class="contact-form" @submit.prevent="enviarFormulario">
          <div class="form-row">
            <div class="form-group">
              <label for="asunto" class="form-label">{{ $t('contacto.labels.asunto') }}</label>
              <input
                type="text"
                class="form-control"
                id="asunto"
                name="asunto"
                v-model="asunto"
                :placeholder="$t('contacto.placeholders.asunto')"
                required
              />
            </div>

            <div class="form-group">
              <label for="email" class="form-label">{{ $t('contacto.labels.email') }}</label>
              <input
                type="email"
                class="form-control"
                id="email"
                name="email"
                v-model="email"
                :placeholder="$t('contacto.placeholders.email')"
                required
              />
            </div>
          </div>

          <div class="form-group">
            <label for="mensaje" class="form-label">{{ $t('contacto.labels.mensaje') }}</label>
            <textarea
              class="form-control"
              id="mensaje"
              name="mensaje"
              rows="5"
              v-model="mensaje"
              :placeholder="$t('contacto.placeholders.mensaje')"
              required
            ></textarea>
          </div>

          <div class="form-submit-row">
            <button type="submit" class="btn-accent" :disabled="enviando">
              <i class="bx bx-send"></i>
              <span>{{ enviando ? $t('contacto.botones.enviando') : $t('contacto.botones.enviar') }}</span>
            </button>
          </div>
        </form>

        <div class="contacto-divider"></div>

        <div class="contacto-socials-row">
          <span class="socials-label">{{ $t('contacto.o_tambien') }}</span>
          <div class="socials-buttons">
            <a
              href="https://www.linkedin.com/in/noelia-cabral-381723140"
              target="_blank"
              rel="noopener noreferrer"
              class="social-btn"
              aria-label="LinkedIn de Noelia Cabral"
            >
              <i class="bx bxl-linkedin"></i>
              <span>LinkedIn</span>
            </a>
            <a
              href="https://github.com/dakoo096"
              target="_blank"
              rel="noopener noreferrer"
              class="social-btn"
              aria-label="GitHub de Noelia Cabral"
            >
              <i class="bx bxl-github"></i>
              <span>GitHub</span>
            </a>
            <a
              href="./img/cv/Cv_Cabral_Noelia_2026.pdf"
              download
              class="social-btn cv-btn"
              aria-label="Descargar Curriculum Vitae de Noelia Cabral"
            >
              <i class="bx bx-download"></i>
              <span>{{ $t('contacto.descargar_cv') }}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const asunto = ref('')
const email = ref('')
const mensaje = ref('')
const enviando = ref(false)
const emailCopiado = ref(false)

const copiarEmail = async () => {
  try {
    await navigator.clipboard.writeText('araceli.c.cjm@gmail.com')
    emailCopiado.value = true
    setTimeout(() => {
      emailCopiado.value = false
    }, 2200)
  } catch {
    window.location.href = 'mailto:araceli.c.cjm@gmail.com'
  }
}

const enviarFormulario = async () => {
  enviando.value = true

  const templateParams = {
    asunto: asunto.value,
    email: email.value,
    mensaje: mensaje.value,
  }

  try {
    const [{ default: emailjs }, { default: Swal }] = await Promise.all([
      import('@emailjs/browser'),
      import('sweetalert2'),
    ])

    emailjs.init('NMgydeVAgi1o6iWWP')
    await emailjs.send('service_ynvt8os', 'template_bb4i0ml', templateParams)

    const isDark = document.body.classList.contains('dark-mode')

    Swal.fire({
      icon: 'success',
      title: t('contacto.swal.exito_titulo'),
      html: `<p style="margin:0;opacity:0.85;">${t('contacto.swal.exito_texto')}</p>`,
      timer: 3200,
      timerProgressBar: true,
      showConfirmButton: false,
      background: isDark ? '#15121d' : '#ffffff',
      color: isDark ? '#f4f1f8' : '#1a1523',
      iconColor: isDark ? '#df95bd' : '#7d3e6a',
    })

    asunto.value = ''
    email.value = ''
    mensaje.value = ''
  } catch (error) {
    console.error(error)
    const { default: Swal } = await import('sweetalert2')
    const isDark = document.body.classList.contains('dark-mode')

    Swal.fire({
      icon: 'error',
      title: t('contacto.swal.error_titulo'),
      text: t('contacto.swal.error_texto'),
      confirmButtonColor: '#7d3e6a',
      background: isDark ? '#15121d' : '#ffffff',
      color: isDark ? '#f4f1f8' : '#1a1523',
    })
  } finally {
    enviando.value = false
  }
}
</script>

<style scoped>
.contacto-shell {
  display: grid;
  grid-template-columns: 0.88fr 1.12fr;
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
  overflow: hidden;
}

/* Columna izquierda con caricatura */
.contacto-aside {
  background: linear-gradient(165deg, var(--bg-surface-soft) 0%, var(--accent-soft) 100%);
  border-right: 1px solid var(--border-subtle);
  padding: 2rem 2rem 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1.5rem;
}

.aside-text {
  font-size: 0.95rem;
  line-height: 1.65;
  color: var(--text-secondary);
  margin: 0 0 1.25rem 0;
}

.direct-email-box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem;
  flex-wrap: wrap;
  padding: 0.65rem 0.85rem;
  border-radius: 12px;
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
}

.direct-email {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.82rem;
  font-weight: 500;
  color: var(--text-primary);
}

.copy-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.35rem 0.7rem;
  border-radius: 8px;
  border: 1px solid var(--accent-border);
  background: var(--accent-soft);
  color: var(--accent-primary);
  font-size: 0.76rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.copy-btn:hover {
  background: var(--accent-soft-strong);
  transform: translateY(-1px);
}

.aside-illustration {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: flex-end;
  min-height: 280px;
}

.aside-glow {
  position: absolute;
  width: 220px;
  height: 220px;
  bottom: 20px;
  border-radius: 50%;
  background: radial-gradient(circle, var(--hero-glow-1) 0%, transparent 72%);
  filter: blur(22px);
  pointer-events: none;
}

.contact-caricatura {
  position: relative;
  z-index: 2;
  width: auto;
  max-width: 100%;
  height: 310px;
  object-fit: contain;
  object-position: bottom center;
  filter: drop-shadow(0 12px 22px rgba(34, 21, 45, 0.14));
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
    transform: translateY(-7px);
  }
}

/* Columna derecha: Formulario */
.contacto-form-col {
  padding: 2.25rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
}

.form-row {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.form-label {
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--text-secondary);
  margin: 0;
}

.form-control {
  background: var(--bg-surface-soft);
  border: 1px solid var(--border-subtle);
  border-radius: 12px;
  padding: 0.78rem 0.95rem;
  font-family: 'Inter', sans-serif;
  font-size: 0.93rem;
  color: var(--text-primary);
  width: 100%;
  transition: border-color 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
}

.form-control::placeholder {
  color: var(--text-muted);
}

.form-control:focus {
  outline: none;
  background: var(--bg-surface);
  border-color: var(--accent-primary);
  box-shadow: 0 0 0 3px var(--accent-soft-strong);
  color: var(--text-primary);
}

textarea.form-control {
  resize: vertical;
  min-height: 120px;
}

.form-submit-row {
  display: flex;
  justify-content: flex-end;
  margin-top: 0.35rem;
}

.form-submit-row button:disabled {
  opacity: 0.65;
  cursor: wait;
}

.contacto-divider {
  height: 1px;
  background: var(--border-subtle);
  margin: 1.75rem 0 1.25rem;
}

.contacto-socials-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.85rem;
}

.socials-label {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.74rem;
  font-weight: 600;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.socials-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
}

.social-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.48rem 0.9rem;
  border-radius: 10px;
  background: var(--bg-surface-soft);
  border: 1px solid var(--border-subtle);
  color: var(--text-primary);
  font-size: 0.84rem;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.2s ease;
}

.social-btn:hover {
  transform: translateY(-2px);
  border-color: var(--accent-primary);
  color: var(--accent-primary);
  background: var(--accent-soft);
}

.cv-btn {
  border-color: var(--accent-border);
  background: var(--accent-soft);
  color: var(--accent-primary);
}

@media (max-width: 920px) {
  .contacto-shell {
    grid-template-columns: 1fr;
  }

  .contacto-aside {
    border-right: none;
    border-bottom: 1px solid var(--border-subtle);
    padding: 1.75rem 1.75rem 0;
  }

  .contact-caricatura {
    height: 240px;
  }

  .aside-illustration {
    min-height: 220px;
  }
}

@media (max-width: 600px) {
  .contacto-form-col {
    padding: 1.45rem;
  }

  .form-row {
    grid-template-columns: 1fr;
  }

  .form-submit-row button {
    width: 100%;
  }

  .socials-buttons {
    width: 100%;
  }

  .social-btn {
    flex: 1;
    justify-content: center;
  }
}
</style>
