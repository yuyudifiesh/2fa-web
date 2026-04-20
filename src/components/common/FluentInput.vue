<template>
  <div class="fluent-input-container">
    <label v-if="label" :for="id" class="fluent-input-label">{{ label }}</label>
    <input
      :id="id"
      :ref="inputRef"
      v-model="modelValue"
      :type="type"
      :placeholder="placeholder"
      :class="[
        'fluent-input',
        { 'fluent-input--error': error, 'fluent-input--focused': isFocused }
      ]"
      :disabled="disabled"
      @focus="handleFocus"
      @blur="handleBlur"
    />
    <div v-if="error" class="fluent-input-error">{{ error }}</div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  modelValue: {
    type: [String, Number],
    default: ''
  },
  label: {
    type: String,
    default: null
  },
  placeholder: {
    type: String,
    default: ''
  },
  type: {
    type: String,
    default: 'text'
  },
  disabled: {
    type: Boolean,
    default: false
  },
  error: {
    type: String,
    default: null
  },
  id: {
    type: String,
    default: () => `fluent-input-${Math.random().toString(36).substr(2, 9)}`
  }
})

const emit = defineEmits(['update:modelValue'])

const inputRef = ref(null)
const isFocused = ref(false)

const handleFocus = () => {
  isFocused.value = true
}

const handleBlur = () => {
  isFocused.value = false
}

const modelValue = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
})
</script>

<style scoped>
.fluent-input-container {
  display: flex;
  flex-direction: column;
  width: 100%;
}

.fluent-input-label {
  margin-bottom: var(--fluent-space-xs);
  color: var(--fluent-text-secondary);
  font-size: var(--fluent-font-size-sm);
}

.fluent-input {
  padding: 10px var(--fluent-space-sm);
  border: 1px solid var(--fluent-border);
  border-radius: var(--fluent-radius-sm);
  background-color: var(--fluent-surface);
  color: var(--fluent-text-primary);
  font-size: var(--fluent-font-size-sm);
  transition: 
    border-color var(--fluent-duration-fast) var(--fluent-easing),
    box-shadow var(--fluent-duration-fast) var(--fluent-easing);
  outline: none;
}

.fluent-input:focus,
.fluent-input--focused {
  border-color: var(--fluent-brand);
  box-shadow: 0 0 0 2px var(--fluent-surface), 0 0 0 4px var(--fluent-brand-light);
}

.fluent-input:disabled {
  background-color: var(--fluent-layer);
  cursor: not-allowed;
  opacity: 0.6;
}

.fluent-input--error {
  border-color: var(--fluent-error);
}

.fluent-input-error {
  margin-top: var(--fluent-space-xs);
  color: var(--fluent-error);
  font-size: var(--fluent-font-size-xs);
}
</style>