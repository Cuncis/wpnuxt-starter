<!-- pages/[...uri].vue -->
<!--
  Catch-all route that maps any WordPress page URI to a Nuxt page.
  e.g. /about, /contact, /services/web-design → all handled here.
-->
<script setup lang="ts">
const route = useRoute()
const uri = '/' + (Array.isArray(route.params.uri) ? route.params.uri.join('/') : route.params.uri)

const { data: page } = await usePageByUri({ uri })

if (!page.value) {
  throw createError({ statusCode: 404, message: 'Page not found' })
}

useHead({
  title: `${page.value?.title} — MyBlog`,
  meta: [
    { name: 'description', content: page.value?.excerpt?.replace(/<[^>]*>/g, '').slice(0, 160) || '' },
  ],
})
</script>

<template>
  <div class="wp-page">
    <div class="container">
      <header class="wp-page__header">
        <h1 class="wp-page__title">{{ page?.title }}</h1>
      </header>

      <div class="wp-page__content prose">
        <WPContent v-if="page" :node="page" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.wp-page { padding-block: clamp(2rem, 6vw, 5rem); }

.wp-page__header { margin-bottom: 2.5rem; }
.wp-page__title  { font-size: clamp(2rem, 4vw, 3.5rem); }

.wp-page__content { max-width: 72ch; }
</style>
