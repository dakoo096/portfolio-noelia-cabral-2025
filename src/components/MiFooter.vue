<template>
  <footer class="footer">
    <div class="footer-inner">
      <p class="footer-copy">{{ $t('footer.texto', { year: currentYear }) }}</p>
      <div class="footer-links">
        <a href="https://github.com/dakoo096" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
          <i class="bx bxl-github"></i>
        </a>
        <a
          href="https://www.linkedin.com/in/noelia-cabral-381723140"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <i class="bx bxl-linkedin"></i>
        </a>
        <a href="mailto:araceli.c.cjm@gmail.com" aria-label="Email">
          <i class="bx bx-envelope"></i>
        </a>
      </div>
    </div>
  </footer>
</template>

<script setup>
const currentYear = new Date().getFullYear()
</script>

<style scoped>
.footer {
  width: 100%;
  margin-top: 2rem;
  border-top: 1px solid var(--border-subtle);
  background: var(--bg-surface);
}

.footer-inner {
  width: 100%;
  max-width: var(--container-max);
  margin: 0 auto;
  padding: 1.75rem 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
}

.footer-copy {
  font-size: 0.88rem;
  font-weight: 500;
  color: var(--text-muted);
  margin: 0;
}

.footer-links {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.footer-links a {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-surface-soft);
  border: 1px solid var(--border-subtle);
  color: var(--text-secondary);
  font-size: 1.15rem;
  text-decoration: none;
  transition: all 0.2s ease;
}

.footer-links a:hover {
  color: var(--accent-primary);
  border-color: var(--accent-primary);
  background: var(--accent-soft);
  transform: translateY(-2px);
}

@media (max-width: 600px) {
  .footer-inner {
    flex-direction: column;
    text-align: center;
  }
}
</style>
