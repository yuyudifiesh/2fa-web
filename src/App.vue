<script setup>
import { ref, onMounted } from 'vue'
import AccountList from './components/features/AccountList.vue'
import AppHeader from './components/layout/AppHeader.vue'
import AppMain from './components/layout/AppMain.vue'
import SettingsPanel from './components/features/SettingsPanel.vue'
import UnlockScreen from './components/features/UnlockScreen.vue'
import { useVault } from './composables/useVault'

// 控制添加账户模态框的显示
const showAddAccount = ref(false)
const showSettings = ref(false)
const isLocked = ref(false)

// 检查是否设置了主密码保护
onMounted(() => {
  const hasMasterPassword = localStorage.getItem('masterPasswordHash')
  if (hasMasterPassword) {
    // 应用锁定状态
    isLocked.value = true
  }
})

// 处理解锁事件
const handleUnlocked = () => {
  isLocked.value = false
}

// 处理添加新账户
const handleAddAccount = () => {
  showAddAccount.value = true
}

// 处理显示设置
const handleShowSettings = () => {
  showSettings.value = true
}
</script>

<template>
  <UnlockScreen v-if="isLocked" @unlocked="handleUnlocked" />
  <div v-else class="app">
    <AppHeader 
      @add-account="handleAddAccount" 
      @show-settings="handleShowSettings"
    />
    <AppMain>
      <AccountList 
        :show-add-modal="showAddAccount" 
        @close-add-modal="showAddAccount = false" 
      />
      <SettingsPanel v-if="showSettings" />
    </AppMain>
  </div>
</template>

<style>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
</style>