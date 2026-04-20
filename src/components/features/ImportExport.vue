<template>
  <div class="import-export">
    <div class="export-section">
      <h3>导出数据</h3>
      <p>导出您的账户数据以便备份</p>
      <FluentButton @click="exportData">下载备份文件</FluentButton>
    </div>
    
    <div class="import-section">
      <h3>导入数据</h3>
      <p>从备份文件恢复您的账户数据</p>
      <input 
        type="file" 
        ref="fileInput" 
        accept=".json" 
        @change="handleFileUpload"
        style="display: none;"
      >
      <FluentButton @click="selectFile">选择文件</FluentButton>
      <FluentButton 
        variant="secondary" 
        @click="confirmImport" 
        :disabled="!importDataReady"
      >
        导入数据
      </FluentButton>
    </div>
    
    <div v-if="importPreview" class="import-preview">
      <h4>预览数据</h4>
      <p>将导入 {{ importPreview.accounts.length }} 个账户</p>
    </div>
    
    <div class="actions">
      <FluentButton variant="secondary" @click="closeImportExport">关闭</FluentButton>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import FluentButton from '../common/FluentButton.vue'
import { APP_CONSTANTS } from '../../utils/constants'

const emit = defineEmits(['close'])

const fileInput = ref(null)
const importDataReady = ref(false)
const importPreview = ref(null)

const exportData = () => {
  try {
    // 从本地存储获取账户数据
    const accountsStr = localStorage.getItem(APP_CONSTANTS.STORAGE_KEY) || '[]'
    const accounts = JSON.parse(accountsStr)
    
    // 创建导出数据对象
    const exportData = {
      version: '1.0',
      timestamp: new Date().toISOString(),
      accounts: accounts,
      count: accounts.length
    }
    
    // 创建并下载文件
    const dataStr = JSON.stringify(exportData, null, 2)
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr)
    
    const exportFile = document.createElement('a')
    exportFile.setAttribute('href', dataUri)
    exportFile.setAttribute('download', `2fa-backup-${new Date().toISOString().slice(0, 10)}.json`)
    document.body.appendChild(exportFile)
    exportFile.click()
    document.body.removeChild(exportFile)
    
    alert('数据导出成功！')
  } catch (error) {
    console.error('导出数据失败:', error)
    alert('导出数据失败: ' + error.message)
  }
}

const selectFile = () => {
  fileInput.value.click()
}

const handleFileUpload = (event) => {
  const file = event.target.files[0]
  if (!file) return
  
  const reader = new FileReader()
  reader.onload = (e) => {
    try {
      const content = e.target.result
      const data = JSON.parse(content)
      
      // 验证数据格式
      if (!data.version || !Array.isArray(data.accounts)) {
        throw new Error('无效的备份文件格式')
      }
      
      importPreview.value = data
      importDataReady.value = true
    } catch (error) {
      console.error('读取文件失败:', error)
      alert('读取文件失败: ' + error.message)
      importDataReady.value = false
      importPreview.value = null
    }
  }
  reader.readAsText(file)
}

const confirmImport = () => {
  if (!importPreview.value) return
  
  try {
    // 确认导入
    if (confirm(`确定要导入 ${importPreview.value.accounts.length} 个账户吗？这将覆盖现有数据。`)) {
      // 保存到本地存储
      localStorage.setItem(APP_CONSTANTS.STORAGE_KEY, JSON.stringify(importPreview.value.accounts))
      
      alert('数据导入成功！')
      emit('close')
    }
  } catch (error) {
    console.error('导入数据失败:', error)
    alert('导入数据失败: ' + error.message)
  }
}

const closeImportExport = () => {
  emit('close')
}
</script>

<style scoped>
.import-export {
  display: flex;
  flex-direction: column;
  gap: var(--fluent-space-lg);
  min-width: 400px;
}

.export-section, .import-section {
  display: flex;
  flex-direction: column;
  gap: var(--fluent-space-sm);
}

.import-preview {
  padding: var(--fluent-space-md);
  background-color: var(--fluent-layer);
  border-radius: var(--fluent-radius-sm);
}

.actions {
  display: flex;
  justify-content: flex-end;
  gap: var(--fluent-space-sm);
  margin-top: var(--fluent-space-md);
}
</style>