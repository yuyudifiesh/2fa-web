<template>
  <header class="app-header">
    <div class="header-content">
      <h1 class="title">2FA 认证器</h1>
      <div class="header-actions">
        <button class="settings-btn" @click="emit('show-settings')">
          <FluentIcon icon-name="settings" :size="20" />
          <span>设置</span>
        </button>
        <button class="add-btn" @click="emit('add-account')">
          添加账户
        </button>
      </div>
    </div>
  </header>
</template>

<script setup>
import FluentIcon from '../common/FluentIcon.vue'

const emit = defineEmits(['add-account', 'show-settings'])
</script>

<style scoped>
.app-header {
  background-color: var(--fluent-surface);
  border-bottom: 1px solid var(--fluent-border);
  padding: 0 var(--fluent-space-md);
  box-shadow: 0 2px 4px rgba(0,0,0,0.04);
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-content {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 60px;
}

.title {
  margin: 0;
  font-size: var(--fluent-font-size-lg);
  color: var(--fluent-text-primary);
}

.header-actions {
  display: flex;
  gap: var(--fluent-space-sm);
}

.settings-btn, .add-btn {
  display: inline-flex;
  align-items: center;
  gap: var(--fluent-space-xs);
  border: none;
  border-radius: var(--fluent-radius-sm);
  padding: 8px var(--fluent-space-md);
  cursor: pointer;
  font-size: var(--fluent-font-size-sm);
  transition: background-color var(--fluent-duration-fast) var(--fluent-easing);
}

.settings-btn {
  background-color: transparent;
  color: var(--fluent-text-primary);
}

.settings-btn:hover {
  background-color: var(--fluent-layer-hover);
}

.add-btn {
  background-color: var(--fluent-brand);
  color: var(--fluent-text-on-brand);
}

.add-btn:hover {
  background-color: var(--fluent-brand-hover);
}

.add-btn:active {
  background-color: var(--fluent-brand-pressed);
}
</style>