<template>
  <div class="fluent-card" :class="{ 'fluent-card--hoverable': hoverable }">
    <slot />
  </div>
</template>

<script setup>
defineProps({
  hoverable: {
    type: Boolean,
    default: false
  }
})
</script>

<style scoped>
.fluent-card {
  background-color: var(--fluent-surface);
  border-radius: var(--fluent-radius-md);
  box-shadow: var(--fluent-shadow-card);
  padding: var(--fluent-space-md);
  transition: box-shadow var(--fluent-duration-normal) var(--fluent-easing);
}

.fluent-card--hoverable:hover {
  box-shadow: var(--fluent-shadow-elevated);
}

.fluent-card--hoverable {
  cursor: pointer;
}
</style>