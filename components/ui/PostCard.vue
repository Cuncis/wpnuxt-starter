<!-- components/ui/PostCard.vue -->
<script setup lang="ts">
defineProps<{
  post: {
    id: string
    title: string
    uri: string
    excerpt?: string
    date?: string
    featuredImage?: {
      node?: {
        sourceUrl: string
        altText?: string
      }
    }
    categories?: {
      nodes?: { name: string; slug: string }[]
    }
  }
}>()

function formatDate(dateString?: string) {
  if (!dateString) return ''
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  }).format(new Date(dateString))
}
</script>

<template>
  <article class="post-card">
    <!-- Featured Image -->
    <NuxtLink :to="post.uri" class="post-card__img-wrap" tabindex="-1" aria-hidden="true">
      <NuxtImg
        v-if="post.featuredImage?.node?.sourceUrl"
        :src="post.featuredImage.node.sourceUrl"
        :alt="post.featuredImage.node.altText || post.title"
        width="600"
        height="360"
        class="post-card__img"
        loading="lazy"
      />
      <div v-else class="post-card__img post-card__img--placeholder" />
    </NuxtLink>

    <div class="post-card__body">
      <!-- Categories -->
      <div v-if="post.categories?.nodes?.length" class="post-card__cats">
        <span
          v-for="cat in post.categories.nodes"
          :key="cat.slug"
          class="post-card__cat"
        >
          {{ cat.name }}
        </span>
      </div>

      <!-- Title -->
      <h2 class="post-card__title">
        <NuxtLink :to="post.uri">{{ post.title }}</NuxtLink>
      </h2>

      <!-- Excerpt -->
      <div
        v-if="post.excerpt"
        class="post-card__excerpt"
        v-html="post.excerpt"
      />

      <!-- Meta -->
      <footer class="post-card__meta">
        <time v-if="post.date" :datetime="post.date">{{ formatDate(post.date) }}</time>
        <NuxtLink :to="post.uri" class="post-card__read-more">
          Read more →
        </NuxtLink>
      </footer>
    </div>
  </article>
</template>

<style scoped>
.post-card {
  background: var(--clr-surface);
  border: 1px solid var(--clr-border);
  border-radius: var(--radius);
  overflow: hidden;
  transition: transform 0.25s var(--ease-out-expo),
              box-shadow 0.25s var(--ease-out-expo);
}
.post-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 32px rgba(0,0,0,0.08);
}

.post-card__img-wrap { display: block; overflow: hidden; aspect-ratio: 5/3; }
.post-card__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s var(--ease-out-expo);
}
.post-card:hover .post-card__img { transform: scale(1.04); }
.post-card__img--placeholder {
  background: linear-gradient(135deg, var(--clr-border) 0%, var(--clr-bg) 100%);
}

.post-card__body { padding: 1.5rem; }

.post-card__cats {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin-bottom: 0.75rem;
}
.post-card__cat {
  font-size: 0.7rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--clr-accent);
  background: color-mix(in srgb, var(--clr-accent) 10%, transparent);
  padding: 0.2em 0.6em;
  border-radius: 2px;
}

.post-card__title {
  font-size: clamp(1.1rem, 2vw, 1.35rem);
  margin-bottom: 0.75rem;
}
.post-card__title a { color: var(--clr-ink); }
.post-card__title a:hover { color: var(--clr-accent); opacity: 1; }

.post-card__excerpt {
  font-size: 0.9rem;
  color: var(--clr-muted);
  line-height: 1.6;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin-bottom: 1rem;
}

.post-card__meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.8rem;
  color: var(--clr-muted);
  padding-top: 1rem;
  border-top: 1px solid var(--clr-border);
}
.post-card__read-more {
  font-size: 0.8rem;
  font-weight: 500;
  color: var(--clr-accent);
}
</style>
