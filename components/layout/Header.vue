<!-- components/layout/Header.vue -->
<script setup lang="ts">
// Fetch the primary navigation menu from WordPress
// Menu must be registered in WP Admin → Appearance → Menus
// and assigned to the "primary" location
let menu = ref<{ menuItems?: { nodes?: { id: string; uri: string; label: string }[] } } | null>(null)
try {
  const result = await useMenuByLocation({ location: 'PRIMARY' })
  menu = result.data
} catch {
  // WordPress menu not configured — fallback static links will render
}

const mobileOpen = ref(false)
</script>

<template>
  <header class="site-header">
    <div class="container site-header__inner">
      <!-- Logo / Site Name -->
      <NuxtLink to="/" class="site-header__logo">
        <!-- Replace with your <img> logo if needed -->
        MyBlog
      </NuxtLink>

      <!-- Desktop Nav -->
      <nav class="site-header__nav" aria-label="Primary navigation">
        <template v-if="menu?.menuItems?.nodes?.length">
          <NuxtLink v-for="item in menu.menuItems.nodes" :key="item.id" :to="item.uri" class="site-header__link">
            {{ item.label }}
          </NuxtLink>
        </template>
        <!-- Fallback static links -->
        <template v-else>
          <NuxtLink to="/" class="site-header__link">Home</NuxtLink>
          <NuxtLink to="/blog" class="site-header__link">Blog</NuxtLink>
          <NuxtLink to="/about" class="site-header__link">About</NuxtLink>
        </template>
      </nav>

      <!-- Mobile toggle -->
      <button class="site-header__toggle" :aria-expanded="mobileOpen" aria-controls="mobile-menu"
        @click="mobileOpen = !mobileOpen">
        <span class="sr-only">Toggle menu</span>
        <span class="site-header__burger" :class="{ open: mobileOpen }" />
      </button>
    </div>

    <!-- Mobile Nav -->
    <Transition name="slide">
      <nav v-if="mobileOpen" id="mobile-menu" class="site-header__mobile" aria-label="Mobile navigation">
        <NuxtLink to="/" class="site-header__mobile-link" @click="mobileOpen = false">Home</NuxtLink>
        <NuxtLink to="/blog" class="site-header__mobile-link" @click="mobileOpen = false">Blog</NuxtLink>
        <NuxtLink to="/about" class="site-header__mobile-link" @click="mobileOpen = false">About</NuxtLink>
      </nav>
    </Transition>
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(247, 245, 240, 0.92);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--clr-border);
}

.site-header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 4rem;
}

.site-header__logo {
  font-family: var(--font-display);
  font-size: 1.4rem;
  color: var(--clr-ink);
  letter-spacing: -0.02em;
}

.site-header__logo:hover {
  opacity: 1;
}

.site-header__nav {
  display: flex;
  gap: 2rem;
}

.site-header__link {
  font-size: 0.875rem;
  font-weight: 400;
  color: var(--clr-muted);
  letter-spacing: 0.04em;
  text-transform: uppercase;
  transition: color 0.2s;
}

.site-header__link:hover,
.router-link-active.site-header__link {
  color: var(--clr-ink);
  opacity: 1;
}

.site-header__toggle {
  display: none;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.5rem;
}

.site-header__burger,
.site-header__burger::before,
.site-header__burger::after {
  display: block;
  width: 22px;
  height: 2px;
  background: var(--clr-ink);
  transition: transform 0.25s;
}

.site-header__burger {
  position: relative;
}

.site-header__burger::before,
.site-header__burger::after {
  content: '';
  position: absolute;
  left: 0;
}

.site-header__burger::before {
  top: -6px;
}

.site-header__burger::after {
  top: 6px;
}

.site-header__burger.open {
  background: transparent;
}

.site-header__burger.open::before {
  transform: rotate(45deg) translate(4px, 4px);
}

.site-header__burger.open::after {
  transform: rotate(-45deg) translate(4px, -4px);
}

/* Mobile menu */
.site-header__mobile {
  display: flex;
  flex-direction: column;
  border-top: 1px solid var(--clr-border);
  background: var(--clr-bg);
  padding: 1.5rem var(--gap) 2rem;
  gap: 1.25rem;
}

.site-header__mobile-link {
  font-size: 1.1rem;
  color: var(--clr-ink);
}

.slide-enter-active,
.slide-leave-active {
  transition: opacity 0.2s, transform 0.2s;
}

.slide-enter-from,
.slide-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

@media (max-width: 640px) {
  .site-header__nav {
    display: none;
  }

  .site-header__toggle {
    display: block;
  }
}
</style>
