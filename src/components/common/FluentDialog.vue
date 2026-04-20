<template>
  <teleport to="body">
    <dialog 
      ref="dialogRef" 
      class="fluent-dialog"
      :open="visible"
      @close="onCancel"
    >
      <div class="fluent-dialog__content">
        <header v-if="$slots.header || title" class="fluent-dialog__header">
          <slot name="header">
            <h3>{{ title }}</h3>
          </slot>
          <button 
            v-if="closable" 
            class="fluent-dialog__close-btn" 
            @click="onCancel"
            aria-label="关闭对话框"
          >
            ×
          </button>
        </header>
        
        <div class="fluent-dialog__body">
          <slot />
        </div>
        
        <footer v-if="$slots.footer" class="fluent-dialog__footer">
          <slot name="footer" />
        </footer>
      </div>
      
      <form method="dialog" class="fluent-dialog__backdrop" @submit.prevent="onCancel"></form>
    </dialog>
  </teleport>
</template>

<script setup>
import { ref, watch, nextTick } from 'vue'

const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  },
  title: {
    type: String,
    default: null
  },
  closable: {
    type: Boolean,
    default: true
  }
})

const emit = defineEmits(['update:visible', 'cancel'])

const dialogRef = ref(null)

watch(() => props.visible, async (newVal) => {
  await nextTick()
  
  if (newVal) {
    // 检查对话框是否已经打开
    if (!dialogRef.value?.open) {
      dialogRef.value?.showModal?.()
    }
  } else {
    dialogRef.value?.close?.()
  }
})

const onCancel = () => {
  emit('update:visible', false)
  emit('cancel')
}
</script>

<style scoped>
dialog.fluent-dialog {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  max-width: unset;
  max-height: unset;
  margin: 0;
  padding: 0;
  border: none;
  background-color: transparent;
  z-index: 1000;
}

dialog.fluent-dialog::backdrop {
  background-color: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(4px);
}

.fluent-dialog__backdrop {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: transparent;
  z-index: -1;
}

.fluent-dialog__content {
  position: relative;
  min-width: 320px;
  max-width: min(90vw, 480px);
  max-height: 90vh;
  background-color: var(--fluent-surface);
  border-radius: var(--fluent-radius-md);
  box-shadow: var(--fluent-shadow-elevated);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  animation: 
    fadeIn var(--fluent-duration-slow) var(--fluent-easing),
    slideUp 300ms var(--fluent-easing);
}

.fluent-dialog__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--fluent-space-md);
  padding-bottom: var(--fluent-space-sm);
  border-bottom: 1px solid var(--fluent-border);
}

.fluent-dialog__header h3 {
  margin: 0;
  font-size: var(--fluent-font-size-lg);
  color: var(--fluent-text-primary);
}

.fluent-dialog__close-btn {
  background: none;
  border: none;
  font-size: var(--fluent-font-size-xl);
  color: var(--fluent-text-secondary);
  cursor: pointer;
  padding: 4px;
  border-radius: var(--fluent-radius-sm);
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.fluent-dialog__close-btn:hover {
  background-color: var(--fluent-layer-hover);
  color: var(--fluent-text-primary);
}

.fluent-dialog__body {
  padding: var(--fluent-space-md);
  flex: 1;
  overflow-y: auto;
}

.fluent-dialog__footer {
  padding: var(--fluent-space-md);
  padding-top: 0;
  border-top: 1px solid var(--fluent-border);
  display: flex;
  justify-content: flex-end;
  gap: var(--fluent-space-sm);
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideUp {
  from { 
    transform: translateY(20px);
    opacity: 0;
  }
  to { 
    transform: translateY(0);
    opacity: 1;
  }
}
</style>