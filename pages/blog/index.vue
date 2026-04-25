<!-- pages/blog/index.vue -->
<script setup lang="ts">
// Cursor-based pagination built into WPNuxt
const { data: posts, loadMore, pageInfo, pending } = await usePosts({ first: 9 })

useHead({
  title: 'Blog — MyBlog',
  meta: [{ name: 'description', content: 'All articles and posts.' }],
})
</script>

<template>
  <div class="blog-page">
    <div class="container">
      <!-- Page header -->
      <header class="page-header">
        <span class="page-header__label">Writing</span>
        <h1 class="page-header__title">All Posts</h1>
      </header>

      <!-- Grid -->
      <div v-if="posts?.length" class="post-grid">
        <UiPostCard
          v-for="post in posts"
          :key="post.id"
          :post="post"
        />
      </div>

      <p v-else-if="!pending" class="empty-state">
        No posts yet. Head to WordPress admin and publish one!
      </p>

      <div v-if="pending" class="loading">Loading…</div>

      <!-- Load more -->
      <div v-if="pageInfo?.hasNextPage" class="load-more">
        <button class="btn btn--outline" :disabled="pending" @click="loadMore()">
          {{ pending ? 'Loading…' : 'Load more posts' }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.blog-page { padding-block: clamp(2rem, 6vw, 5rem); }

.page-header { margin-bottom: 3rem; }
.page-header__label {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--clr-accent);
  margin-bottom: 0.75rem;
}
.page-header__title { font-size: clamp(2rem, 4vw, 3.5rem); }

.post-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 22rem), 1fr));
  gap: 1.75rem;
  margin-bottom: 3rem;
}

.load-more { text-align: center; padding-top: 1rem; }
.btn--outline {
  display: inline-flex;
  align-items: center;
  padding: 0.75rem 2rem;
  border-radius: var(--radius);
  font-size: 0.9rem;
  font-weight: 500;
  border: 1.5px solid var(--clr-ink);
  color: var(--clr-ink);
  background: transparent;
  cursor: pointer;
  transition: all 0.2s;
}
.btn--outline:hover:not(:disabled) {
  background: var(--clr-ink);
  color: var(--clr-bg);
}
.btn--outline:disabled { opacity: 0.5; cursor: not-allowed; }

.loading, .empty-state {
  text-align: center;
  padding: 4rem;
  color: var(--clr-muted);
  font-style: italic;
}
</style>
