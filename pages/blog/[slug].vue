<!-- pages/blog/[slug].vue -->
<script setup lang="ts">
const route = useRoute()

// Fetch post by URI — WPNuxt maps WP slugs to Nuxt routes
const { data: post } = await usePostByUri({ uri: `/blog/${route.params.slug}` })

// 404 if post not found
if (!post.value) {
  throw createError({ statusCode: 404, message: 'Post not found' })
}

// SEO — uses Yoast/RankMath data if WPGraphQL SEO plugin is installed
useHead({
  title: `${post.value?.title} — MyBlog`,
  meta: [
    { name: 'description', content: post.value?.excerpt?.replace(/<[^>]*>/g, '').slice(0, 160) },
    { property: 'og:title', content: post.value?.title },
    { property: 'og:image', content: post.value?.featuredImage?.node?.sourceUrl },
  ],
})

function formatDate(dateString?: string) {
  if (!dateString) return ''
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  }).format(new Date(dateString))
}
</script>

<template>
  <article class="single-post">
    <div class="container">
      <!-- ── Header ──────────────────────────────────────── -->
      <header class="single-post__header">
        <!-- Categories -->
        <div v-if="post?.categories?.nodes?.length" class="single-post__cats">
          <span
            v-for="cat in post.categories.nodes"
            :key="cat.slug"
            class="cat-badge"
          >{{ cat.name }}</span>
        </div>

        <h1 class="single-post__title">{{ post?.title }}</h1>

        <div class="single-post__meta">
          <time v-if="post?.date" :datetime="post.date">
            {{ formatDate(post.date) }}
          </time>
          <span v-if="post?.author?.node?.name">
            by {{ post.author.node.name }}
          </span>
        </div>
      </header>

      <!-- ── Featured Image ──────────────────────────────── -->
      <div v-if="post?.featuredImage?.node" class="single-post__hero-img">
        <NuxtImg
          :src="post.featuredImage.node.sourceUrl"
          :alt="post.featuredImage.node.altText || post.title"
          width="1200"
          height="630"
          class="hero-img"
          priority
        />
      </div>

      <!-- ── Content ─────────────────────────────────────── -->
      <div class="single-post__content prose">
        <!--
          WPContent auto-detects @wpnuxt/blocks.
          If installed → renders Gutenberg blocks as Vue components.
          Otherwise    → renders safe sanitized HTML.
        -->
        <WPContent v-if="post" :node="post" />
      </div>

      <!-- ── Footer / Back link ─────────────────────────── -->
      <footer class="single-post__footer">
        <NuxtLink to="/blog" class="back-link">← Back to Blog</NuxtLink>
      </footer>
    </div>
  </article>
</template>

<style scoped>
.single-post { padding-block: clamp(2rem, 6vw, 5rem); }

/* Header */
.single-post__header { max-width: 72ch; margin-bottom: 2.5rem; }

.single-post__cats {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin-bottom: 1.25rem;
}
.cat-badge {
  font-size: 0.7rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--clr-accent);
  background: color-mix(in srgb, var(--clr-accent) 10%, transparent);
  padding: 0.2em 0.6em;
  border-radius: 2px;
}

.single-post__title {
  font-size: clamp(2rem, 4.5vw, 3.5rem);
  margin-bottom: 1rem;
  line-height: 1.1;
}

.single-post__meta {
  display: flex;
  gap: 1rem;
  font-size: 0.875rem;
  color: var(--clr-muted);
}

/* Hero image */
.single-post__hero-img {
  margin-block: 2.5rem;
  border-radius: calc(var(--radius) * 2);
  overflow: hidden;
  aspect-ratio: 16/7;
}
.hero-img { width: 100%; height: 100%; object-fit: cover; }

/* Content */
.single-post__content {
  max-width: 72ch;
}

/* Footer */
.single-post__footer {
  margin-top: 4rem;
  padding-top: 2rem;
  border-top: 1px solid var(--clr-border);
}
.back-link { font-size: 0.9rem; font-weight: 500; color: var(--clr-accent); }
</style>
