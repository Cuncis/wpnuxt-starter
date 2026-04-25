<!-- app.vue -->
<template>
  <div>
    <LayoutHeader />
    <main>
      <NuxtPage :transition="{ name: 'page', mode: 'out-in' }" />
    </main>
    <LayoutFooter />
  </div>
</template>
