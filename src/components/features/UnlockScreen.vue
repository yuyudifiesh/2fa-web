<template>
  <div class="unlock-screen">
    <FluentCard class="unlock-card">
      <h2>解锁应用</h2>
      <p>请输入主密码以访问您的账户</p>
      
      <FluentInput 
        v-model="password" 
        label="主密码" 
        type="password"
        placeholder="请输入主密码"
        :error="errorMessage"
        @keyup.enter="unlock"
      />
      
      <FluentButton 
        :loading="verifying" 
        @click="unlock"
        :disabled="verifying"
      >
        {{ verifying ? '验证中...' : '解锁' }}
      </FluentButton>
    </FluentCard>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import FluentCard from '../common/FluentCard.vue'
import FluentInput from '../common/FluentInput.vue'
import FluentButton from '../common/FluentButton.vue'
import { createHash, verifyPassword } from '../../utils/crypto'

const emit = defineEmits(['unlocked'])

const password = ref('')
const errorMessage = ref('')
const verifying = ref(false)

const unlock = async () => {
  if (!password.value) {
    errorMessage.value = '请输入密码'
    return
  }
  
  verifying.value = true
  errorMessage.value = ''
  
  try {
    const isValid = await verifyPassword(password.value)
    
    if (isValid) {
      emit('unlocked')
    } else {
      errorMessage.value = '密码错误，请重试'
    }
  } catch (error) {
    console.error('解锁验证失败:', error)
    errorMessage.value = '验证失败，请重试'
  } finally {
    verifying.value = false
  }
}
</script>

<style scoped>
.unlock-screen {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: var(--fluent-space-lg);
}

.unlock-card {
  display: flex;
  flex-direction: column;
  gap: var(--fluent-space-md);
  width: 100%;
  max-width: 400px;
  padding: var(--fluent-space-lg);
}
</style>