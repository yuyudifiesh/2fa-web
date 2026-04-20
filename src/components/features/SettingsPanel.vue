<template>
  <FluentCard class="settings-panel">
    <h2>设置</h2>
    
    <div class="setting-group">
      <h3>主题设置</h3>
      <div class="theme-options">
        <label>
          <input 
            type="radio" 
            v-model="currentTheme" 
            value="light" 
            @change="applyTheme"
          >
          浅色主题
        </label>
        <label>
          <input 
            type="radio" 
            v-model="currentTheme" 
            value="dark" 
            @change="applyTheme"
          >
          深色主题
        </label>
      </div>
    </div>
    
    <div class="setting-group">
      <h3>主密码保护</h3>
      <FluentButton @click="setupMasterPassword">
        {{ hasMasterPassword ? '更改主密码' : '设置主密码' }}
      </FluentButton>
    </div>
    
    <div class="setting-group">
      <h3>数据管理</h3>
      <FluentButton @click="showImportExport = true">导入/导出数据</FluentButton>
    </div>
  </FluentCard>
  
  <FluentDialog 
    :visible="showMasterPasswordSetup" 
    title="设置主密码" 
    @cancel="showMasterPasswordSetup = false"
  >
    <MasterPasswordSetup 
      @password-set="onMasterPasswordSet" 
      @cancelled="showMasterPasswordSetup = false"
    />
  </FluentDialog>
  
  <FluentDialog 
    :visible="showImportExport" 
    title="导入/导出数据" 
    @cancel="showImportExport = false"
  >
    <ImportExport 
      @close="showImportExport = false"
    />
  </FluentDialog>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import FluentCard from '../common/FluentCard.vue'
import FluentButton from '../common/FluentButton.vue'
import FluentDialog from '../common/FluentDialog.vue'
import MasterPasswordSetup from './MasterPasswordSetup.vue'
import ImportExport from './ImportExport.vue'

const currentTheme = ref('light')
const hasMasterPassword = ref(false)
const showMasterPasswordSetup = ref(false)
const showImportExport = ref(false)

// 从本地存储加载主题设置
onMounted(() => {
  const savedTheme = localStorage.getItem('theme') || 'light'
  currentTheme.value = savedTheme
  applyTheme()
  
  // 加载主密码状态
  hasMasterPassword.value = !!localStorage.getItem('masterPasswordHash')
})

const applyTheme = () => {
  document.documentElement.setAttribute('data-theme', currentTheme.value)
  localStorage.setItem('theme', currentTheme.value)
}

const setupMasterPassword = () => {
  showMasterPasswordSetup.value = true
}

const onMasterPasswordSet = () => {
  hasMasterPassword.value = true
  showMasterPasswordSetup.value = false
}
</script>

<style scoped>
.settings-panel {
  padding: var(--fluent-space-lg);
}

.setting-group {
  margin-bottom: var(--fluent-space-lg);
}

.setting-group h3 {
  margin-top: 0;
  margin-bottom: var(--fluent-space-md);
  color: var(--fluent-text-primary);
}

.theme-options {
  display: flex;
  flex-direction: column;
  gap: var(--fluent-space-sm);
}

.theme-options label {
  display: flex;
  align-items: center;
  gap: var(--fluent-space-sm);
  cursor: pointer;
}
</style>