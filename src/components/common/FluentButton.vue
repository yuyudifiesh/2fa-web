<template>
  <button 
    :class="[
      'fluent-btn',
      `fluent-btn--${variant}`,
      `fluent-btn--${size}`,
      { 'fluent-btn--disabled': disabled }
    ]"
    :disabled="disabled"
    :loading="loading ? 'true' : undefined"
  >
    <span class="fluent-btn__content">
      <slot />
    </span>
    <span v-if="loading" class="fluent-btn__spinner"></span>
  </button>
</template>

<script setup>
defineProps({
  variant: {
    type: String,
    default: 'secondary'
  },
  size: {
    type: String,
    default: 'md'
  },
  disabled: {
    type: Boolean,
    default: false
  },
  loading: {
    type: Boolean,
    default: false
  }
})
</script>

<style scoped>
.fluent-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--fluent-space-xs);
  border: none;
  border-radius: var(--fluent-radius-sm);
  cursor: pointer;
  font-size: var(--fluent-font-size-sm);
  font-weight: 400;
  transition: 
    background-color var(--fluent-duration-fast) var(--fluent-easing),
    transform var(--fluent-duration-fast) var(--fluent-easing),
    box-shadow var(--fluent-duration-fast) var(--fluent-easing);
  outline: none;
  position: relative;
  overflow: hidden;
}

.fluent-btn:focus-visible {
  box-shadow: 0 0 0 2px var(--fluent-surface), 0 0 0 4px var(--fluent-brand);
}

/* Variant styles */
.fluent-btn--primary {
  background-color: var(--fluent-brand);
  color: var(--fluent-text-on-brand);
}

.fluent-btn--primary:hover:not(.fluent-btn--disabled) {
  background-color: var(--fluent-brand-hover);
}

.fluent-btn--primary:active:not(.fluent-btn--disabled) {
  background-color: var(--fluent-brand-pressed);
  transform: scale(0.98);
}

.fluent-btn--secondary {
  background-color: transparent;
  color: var(--fluent-text-primary);
  border: 1px solid var(--fluent-border);
}

.fluent-btn--secondary:hover:not(.fluent-btn--disabled) {
  background-color: var(--fluent-layer-hover);
  border-color: var(--fluent-border-hover);
}

.fluent-btn--ghost {
  background-color: transparent;
  color: var(--fluent-text-primary);
  border: 1px solid transparent;
}

.fluent-btn--ghost:hover:not(.fluent-btn--disabled) {
  background-color: var(--fluent-layer-hover);
}

.fluent-btn--danger {
  background-color: transparent;
  color: var(--fluent-error);
  border: 1px solid var(--fluent-border);
}

.fluent-btn--danger:hover:not(.fluent-btn--disabled) {
  background-color: var(--fluent-error-bg);
  border-color: var(--fluent-error);
}

/* Size styles */
.fluent-btn--sm {
  padding: 6px var(--fluent-space-sm);
  font-size: var(--fluent-font-size-xs);
}

.fluent-btn--md {
  padding: 10px var(--fluent-space-md);
  font-size: var(--fluent-font-size-sm);
}

.fluent-btn--lg {
  padding: 12px var(--fluent-space-lg);
  font-size: var(--fluent-font-size-md);
}

/* Disabled state */
.fluent-btn--disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none !important;
}

/* Loading spinner */
.fluent-btn__spinner {
  width: 16px;
  height: 16px;
  border: 2px solid transparent;
  border-top: 2px solid currentColor;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

.fluent-btn--sm .fluent-btn__spinner {
  width: 12px;
  height: 12px;
}

.fluent-btn--lg .fluent-btn__spinner {
  width: 20px;
  height: 20px;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
</style>