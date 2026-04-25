<!-- error.vue -->
<script setup lang="ts">
const props = defineProps<{ error: { statusCode: number; message: string } }>()

useHead({ title: `${props.error.statusCode} — MyBlog` })
</script>

<template>
  <div class="error-page">
    <LayoutHeader />
    <main class="container error-page__body">
      <span class="error-page__code">{{ error.statusCode }}</span>
      <h1 class="error-page__title">
        {{ error.statusCode === 404 ? 'Page not found.' : 'Something went wrong.' }}
      </h1>
      <p class="error-page__msg">{{ error.message }}</p>
      <NuxtLink to="/" class="btn">← Back to Home</NuxtLink>
    </main>
    <LayoutFooter />
  </div>
</template>

<style scoped>
.error-page__body {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  min-height: 60vh;
  padding-block: 4rem;
}
.error-page__code {
  font-family: var(--font-display);
  font-size: clamp(5rem, 15vw, 12rem);
  line-height: 1;
  color: var(--clr-border);
  display: block;
  margin-bottom: -1rem;
}
.error-page__title {
  font-size: clamp(1.5rem, 3vw, 2.5rem);
  margin-bottom: 1rem;
}
.error-page__msg {
  color: var(--clr-muted);
  margin-bottom: 2rem;
}
.btn {
  display: inline-flex;
  align-items: center;
  padding: 0.75rem 1.75rem;
  border-radius: var(--radius);
  font-size: 0.9rem;
  font-weight: 500;
  background: var(--clr-ink);
  color: var(--clr-bg);
  transition: background 0.2s;
}
.btn:hover { background: var(--clr-accent); opacity: 1; }
</style>
