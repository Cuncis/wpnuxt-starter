<!-- pages/index.vue -->
<script setup lang="ts">
// Fetch latest 6 posts
const { data: posts } = await usePosts({ first: 6 })

// SEO
useHead({
  title: 'Home — MyBlog',
  meta: [
    { name: 'description', content: 'A beautiful headless WordPress blog powered by Nuxt.' },
  ],
})
</script>

<template>
  <div>
    <!-- ── Hero ───────────────────────────────────────────── -->
    <section class="hero">
      <div class="container hero__inner">
        <span class="hero__label">Welcome</span>
        <h1 class="hero__title">
          Stories worth<br>
          <em>reading.</em>
        </h1>
        <p class="hero__sub">
          A curated space for ideas, tutorials, and thoughtful writing.
        </p>
        <NuxtLink to="/blog" class="btn btn--primary">Browse all posts →</NuxtLink>
      </div>
    </section>

    <!-- ── Latest Posts ───────────────────────────────────── -->
    <section class="latest-posts">
      <div class="container">
        <header class="section-header">
          <h2 class="section-header__title">Latest Posts</h2>
          <NuxtLink to="/blog" class="section-header__link">View all →</NuxtLink>
        </header>

        <div v-if="posts?.length" class="post-grid">
          <UiPostCard
            v-for="post in posts"
            :key="post.id"
            :post="post"
          />
        </div>

        <p v-else class="empty-state">
          No posts yet — publish something in WordPress!
        </p>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* ── Hero ──────────────────────────────────────────────── */
.hero {
  padding-block: clamp(4rem, 12vw, 9rem);
  border-bottom: 1px solid var(--clr-border);
  background:
    radial-gradient(ellipse 80% 60% at 60% 0%, color-mix(in srgb, var(--clr-accent) 6%, transparent), transparent);
}

.hero__inner { max-width: 60ch; }

.hero__label {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--clr-accent);
  margin-bottom: 1.25rem;
}

.hero__title {
  margin-bottom: 1.25rem;
  font-size: clamp(2.8rem, 6vw, 5rem);
}
.hero__title em {
  font-style: italic;
  color: var(--clr-accent);
}

.hero__sub {
  font-size: 1.125rem;
  color: var(--clr-muted);
  max-width: 48ch;
  margin-bottom: 2rem;
}

/* ── Button ─────────────────────────────────────────────── */
.btn {
  display: inline-flex;
  align-items: center;
  padding: 0.75rem 1.75rem;
  border-radius: var(--radius);
  font-size: 0.9rem;
  font-weight: 500;
  transition: all 0.2s;
}
.btn--primary {
  background: var(--clr-ink);
  color: var(--clr-bg);
}
.btn--primary:hover {
  background: var(--clr-accent);
  opacity: 1;
  color: #fff;
}

/* ── Section Header ─────────────────────────────────────── */
.latest-posts { padding-block: clamp(3rem, 8vw, 6rem); }

.section-header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 2.5rem;
}
.section-header__title { font-size: clamp(1.4rem, 2.5vw, 2rem); }
.section-header__link {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--clr-accent);
}

/* ── Grid ────────────────────────────────────────────────── */
.post-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 22rem), 1fr));
  gap: 1.75rem;
}

.empty-state {
  color: var(--clr-muted);
  font-style: italic;
  padding: 3rem 0;
  text-align: center;
}
</style>
