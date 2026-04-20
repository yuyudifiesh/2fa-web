<template>
  <div class="totp-code" @click="copyToClipboard">
    <span class="code-part">{{ code.substring(0, 3) }}</span>
    <span class="code-separator">&nbsp;</span>
    <span class="code-part">{{ code.substring(3) }}</span>
    <div v-if="copied" class="copied-toast">Copied!</div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import * as OTPAuth from 'otpauth'

const props = defineProps({
  secret: {
    type: String,
    required: true
  }
})

const copied = ref(false)
let hideCopyToastTimeout = null

const code = computed(() => {
  try {
    const authenticator = new OTPAuth.Authenticator({
      algorithm: 'SHA1',
      digits: 6,
      period: 30,
      secret: OTPAuth.Secret.fromBase32(props.secret)
    })
    
    return authenticator.generate()
  } catch (error) {
    console.error('Error generating TOTP code:', error)
    return '------'
  }
})

const copyToClipboard = async () => {
  try {
    await navigator.clipboard.writeText(code.value)
    copied.value = true
    
    if (hideCopyToastTimeout) {
      clearTimeout(hideCopyToastTimeout)
    }
    
    hideCopyToastTimeout = setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch (err) {
    console.error('Failed to copy: ', err)
  }
}

onMounted(() => {
  // 确保初始代码正确显示
  console.log('Initial TOTP code:', code.value)
})
</script>

<style scoped>
.totp-code {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: 'Consolas', 'Courier New', monospace;
  font-size: var(--fluent-font-size-2xl);
  font-weight: bold;
  color: var(--fluent-text-primary);
  background-color: var(--fluent-surface);
  padding: var(--fluent-space-sm) var(--fluent-space-md);
  border-radius: var(--fluent-radius-sm);
  cursor: pointer;
  user-select: none;
  position: relative;
  transition: background-color var(--fluent-duration-fast) var(--fluent-easing);
}

.totp-code:hover {
  background-color: var(--fluent-layer);
}

.code-part {
  letter-spacing: 2px;
}

.code-separator {
  width: var(--fluent-space-sm);
}

.copied-toast {
  position: absolute;
  bottom: calc(100% + var(--fluent-space-xs));
  left: 50%;
  transform: translateX(-50%);
  background-color: var(--fluent-success);
  color: white;
  padding: var(--fluent-space-xs) var(--fluent-space-sm);
  border-radius: var(--fluent-radius-sm);
  font-size: var(--fluent-font-size-xs);
  white-space: nowrap;
  animation: fadeInOut 2s ease;
}

@keyframes fadeInOut {
  0% { opacity: 0; }
  20% { opacity: 1; }
  80% { opacity: 1; }
  100% { opacity: 0; }
}
</style>