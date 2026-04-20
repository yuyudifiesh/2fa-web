<template>
  <main class="app-main">
    <div class="main-content">
      <slot />
    </div>
  </main>
</template>

<script setup>
</script>

<style scoped>
.app-main {
  flex: 1;
  padding: var(--fluent-space-md) 0;
  background-color: var(--fluent-canvas);
}

.main-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--fluent-space-md);
  width: 100%;
}
</style>