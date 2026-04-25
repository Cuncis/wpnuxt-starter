<!-- components/blocks/CoreParagraph.vue -->
<!--
  Override WPNuxt's built-in CoreParagraph Gutenberg block renderer.
  Place any block component here to customize how it renders.
  Naming convention: PascalCase of the block name.
  e.g. core/paragraph → CoreParagraph.vue
       core/heading   → CoreHeading.vue
       acf/hero       → AcfHero.vue
-->
<script setup lang="ts">
defineProps<{
  // The raw attributes passed from Gutenberg
  attributes?: {
    content?: string
    textAlign?: string
    dropCap?: boolean
    fontSize?: string
  }
}>()
</script>

<template>
  <p
    class="wp-paragraph"
    :class="{
      'drop-cap': attributes?.dropCap,
      [`text-${attributes?.textAlign}`]: attributes?.textAlign,
      [`size-${attributes?.fontSize}`]: attributes?.fontSize,
    }"
    v-html="attributes?.content"
  />
</template>

<style scoped>
.wp-paragraph {
  margin-bottom: 1.4em;
  line-height: 1.75;
}

/* Drop cap */
.drop-cap::first-letter {
  float: left;
  font-family: var(--font-display);
  font-size: 4.2em;
  line-height: 0.75;
  margin: 0.1em 0.12em 0 0;
  color: var(--clr-accent);
}

/* Text alignment */
.text-center { text-align: center; }
.text-right  { text-align: right; }
.text-left   { text-align: left; }

/* Font sizes */
.size-small  { font-size: 0.875rem; }
.size-large  { font-size: 1.2rem; }
.size-x-large { font-size: 1.4rem; }
</style>
