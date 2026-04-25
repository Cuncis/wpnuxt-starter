<!-- components/layout/Footer.vue -->
<script setup lang="ts">
const year = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer">
    <div class="container site-footer__inner">
      <p class="site-footer__copy">
        © {{ year }} MyBlog. Powered by
        <a href="https://wordpress.org" target="_blank" rel="noopener">WordPress</a>
        &amp;
        <a href="https://nuxt.com" target="_blank" rel="noopener">Nuxt</a>.
      </p>
      <nav class="site-footer__nav" aria-label="Footer navigation">
        <NuxtLink to="/blog">Blog</NuxtLink>
        <NuxtLink to="/about">About</NuxtLink>
      </nav>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  border-top: 1px solid var(--clr-border);
  margin-top: 6rem;
  padding-block: 2.5rem;
}
.site-footer__inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}
.site-footer__copy {
  font-size: 0.875rem;
  color: var(--clr-muted);
}
.site-footer__copy a { color: var(--clr-muted); }
.site-footer__copy a:hover { color: var(--clr-ink); opacity: 1; }

.site-footer__nav {
  display: flex;
  gap: 1.5rem;
  font-size: 0.875rem;
}
.site-footer__nav a { color: var(--clr-muted); }
.site-footer__nav a:hover { color: var(--clr-ink); opacity: 1; }
</style>
