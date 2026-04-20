<template>
  <div class="master-password-setup">
    <p>设置主密码以增强安全性</p>
    
    <FluentInput 
      v-model="password" 
      label="新密码" 
      type="password"
      placeholder="请输入密码"
      :error="passwordError"
    />
    
    <FluentInput 
      v-model="confirmPassword" 
      label="确认密码" 
      type="password"
      placeholder="请再次输入密码"
      :error="confirmPasswordError"
    />
    
    <div class="actions">
      <FluentButton @click="savePassword">保存</FluentButton>
      <FluentButton variant="secondary" @click="cancelSetup">取消</FluentButton>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import FluentInput from '../common/FluentInput.vue'
import FluentButton from '../common/FluentButton.vue'
import { createHash } from '../../utils/crypto'

const emit = defineEmits(['password-set', 'cancelled'])

const password = ref('')
const confirmPassword = ref('')
const passwordError = ref('')
const confirmPasswordError = ref('')

const validateInputs = () => {
  passwordError.value = ''
  confirmPasswordError.value = ''
  
  let isValid = true
  
  if (!password.value || password.value.length < 6) {
    passwordError.value = '密码至少需要6个字符'
    isValid = false
  }
  
  if (password.value !== confirmPassword.value) {
    confirmPasswordError.value = '两次输入的密码不一致'
    isValid = false
  }
  
  return isValid
}

const savePassword = async () => {
  if (!validateInputs()) {
    return
  }
  
  try {
    // 创建密码哈希
    const hash = await createHash(password.value)
    localStorage.setItem('masterPasswordHash', hash)
    
    emit('password-set')
  } catch (error) {
    console.error('设置主密码失败:', error)
    alert('设置主密码失败，请重试')
  }
}

const cancelSetup = () => {
  emit('cancelled')
}
</script>

<style scoped>
.master-password-setup {
  display: flex;
  flex-direction: column;
  gap: var(--fluent-space-md);
  min-width: 300px;
}

.actions {
  display: flex;
  gap: var(--fluent-space-sm);
  justify-content: flex-end;
  margin-top: var(--fluent-space-md);
}
</style>