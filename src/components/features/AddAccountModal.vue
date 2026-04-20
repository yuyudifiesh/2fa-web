<template>
  <FluentDialog 
    :visible="visible" 
    title="添加新账户" 
    @cancel="closeModal"
  >
    <div class="modal-content">
      <div class="tab-container">
        <div class="tabs">
          <button 
            :class="['tab', { active: activeTab === 'scan' }]" 
            @click="activeTab = 'scan'"
          >
            扫描二维码
          </button>
          <button 
            :class="['tab', { active: activeTab === 'manual' }]" 
            @click="activeTab = 'manual'"
          >
            手动输入
          </button>
        </div>
        
        <div v-show="activeTab === 'scan'" class="tab-content">
          <div v-if="!scanning" class="scan-instruction">
            <p>将摄像头对准二维码进行扫描</p>
            <FluentButton @click="startScanning">开启摄像头</FluentButton>
          </div>
          
          <div v-else class="scanner-container">
            <div class="video-wrapper">
              <video ref="videoRef" class="scanner-video" autoplay playsinline muted></video>
            </div>
            <FluentButton variant="secondary" @click="stopScanning">停止扫描</FluentButton>
          </div>
          
          <div v-if="scanResult" class="scan-result">
            <p>扫描成功！检测到账户：</p>
            <div class="account-preview">
              <strong>{{ scanResult.label || scanResult.issuer || '新账户' }}</strong>
            </div>
            <FluentButton @click="addScannedAccount">添加账户</FluentButton>
          </div>
        </div>
        
        <div v-show="activeTab === 'manual'" class="tab-content">
          <FluentInput 
            v-model="manualAccount.name" 
            label="账户名称" 
            placeholder="例如：Google, GitHub"
          />
          <FluentInput 
            v-model="manualAccount.secret" 
            label="密钥" 
            placeholder="请输入密钥"
            :error="!isValidSecret(manualAccount.secret) && manualAccount.secret ? '密钥无效' : ''"
          />
          <FluentButton 
            :disabled="!manualAccount.name || !isValidSecret(manualAccount.secret)"
            @click="addManualAccount"
          >
            添加账户
          </FluentButton>
        </div>
      </div>
    </div>
  </FluentDialog>
</template>

<script setup>
import { ref, watch } from 'vue'
import FluentDialog from '../common/FluentDialog.vue'
import FluentButton from '../common/FluentButton.vue'
import FluentInput from '../common/FluentInput.vue'
import { parseOtpAuthUri, isValidSecret } from '../../utils/otpParser'
import jsQR from 'jsqr'

const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close', 'account-added'])

const activeTab = ref('scan')
const scanning = ref(false)
const scanResult = ref(null)
const videoRef = ref(null)
const qrWorker = ref(null)

const manualAccount = ref({
  name: '',
  secret: ''
})

// 初始化时重置表单
watch(() => props.visible, (newVal) => {
  if (!newVal) {
    activeTab.value = 'scan'
    scanning.value = false
    scanResult.value = null
    manualAccount.value = { name: '', secret: '' }
    
    if (qrWorker.value) {
      stopScanning()
    }
  } else if (activeTab.value === 'scan') {
    // 延迟启动摄像头，确保对话框完全打开
    setTimeout(() => {
      if (newVal) startScanning()
    }, 300)
  }
})

// 扫描相关方法
const startScanning = async () => {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ 
      video: { 
        facingMode: "environment",
        width: { ideal: 1280 },
        height: { ideal: 720 }
      } 
    })
    
    if (videoRef.value) {
      videoRef.value.srcObject = stream
      
      // 等待视频元素加载元数据
      videoRef.value.onloadedmetadata = () => {
        videoRef.value.play()
        scanning.value = true
        
        // 启动扫描循环
        if (qrWorker.value) {
          cancelAnimationFrame(qrWorker.value)
        }
        // 立即开始扫描
        qrWorker.value = requestAnimationFrame(scanFrame)
      }
    }
  } catch (err) {
    console.error("Error accessing camera:", err)
    alert("无法访问摄像头，请确保已授予相应权限。\n\n错误：" + err.message)
  }
}

const scanFrame = () => {
  if (!videoRef.value || videoRef.value.readyState !== 4) {
    // 如果视频还没准备好，继续尝试
    qrWorker.value = requestAnimationFrame(scanFrame)
    return
  }
  
  // 获取视频尺寸
  const video = videoRef.value
  const canvas = document.createElement('canvas')
  canvas.width = video.videoWidth
  canvas.height = video.videoHeight
  const ctx = canvas.getContext('2d')
  
  // 在画布上绘制视频帧
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height)
  
  // 获取图像数据
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
  
  // 尝试解码二维码
  const code = jsQR(imageData.data, imageData.width, imageData.height)
  
  if (code) {
    console.log("Detected QR code: ", code.data)
    try {
      // 尝试解析otpauth URI
      const parsed = parseOtpAuthUri(code.data)
      console.log("Parsed account: ", parsed)
      scanResult.value = parsed
      stopScanning()
    } catch (err) {
      // 记录无效二维码的错误，但继续扫描
      console.warn('Invalid QR code scanned:', err.message, 'Data:', code.data)
      // 继续扫描下一帧
      qrWorker.value = requestAnimationFrame(scanFrame)
    }
  } else {
    // 没有检测到二维码，继续扫描下一帧
    qrWorker.value = requestAnimationFrame(scanFrame)
  }
}

const stopScanning = () => {
  if (qrWorker.value) {
    cancelAnimationFrame(qrWorker.value)
    qrWorker.value = null
  }
  
  if (videoRef.value && videoRef.value.srcObject) {
    const tracks = videoRef.value.srcObject.getTracks()
    tracks.forEach(track => track.stop())
    videoRef.value.srcObject = null
  }
  
  scanning.value = false
}

// 添加账户方法
const addScannedAccount = () => {
  if (!scanResult.value) return
  
  const account = {
    id: Math.random().toString(36).substring(2, 10),
    name: scanResult.value.label || scanResult.value.issuer || '新账户',
    issuer: scanResult.value.issuer || '',
    secret: scanResult.value.secret,
    algorithm: scanResult.value.algorithm || 'SHA1',
    digits: scanResult.value.digits || 6,
    period: scanResult.value.period || 30,
    createdAt: new Date().toISOString()
  }
  
  emit('account-added', account)
  closeModal()
}

const addManualAccount = () => {
  if (!manualAccount.value.name || !isValidSecret(manualAccount.value.secret)) {
    return
  }
  
  const account = {
    id: Math.random().toString(36).substring(2, 10),
    name: manualAccount.value.name,
    issuer: '',
    secret: manualAccount.value.secret.toUpperCase().replace(/\s/g, ''),
    algorithm: 'SHA1',
    digits: 6,
    period: 30,
    createdAt: new Date().toISOString()
  }
  
  emit('account-added', account)
  closeModal()
}

const closeModal = () => {
  if (qrWorker.value) {
    stopScanning()
  }
  emit('close')
}
</script>

<style scoped>
.modal-content {
  min-width: 400px;
}

.tab-container {
  width: 100%;
}

.tabs {
  display: flex;
  border-bottom: 1px solid var(--fluent-border);
  margin-bottom: var(--fluent-space-md);
}

.tab {
  padding: var(--fluent-space-sm) var(--fluent-space-md);
  border: none;
  background: none;
  cursor: pointer;
  font-size: var(--fluent-font-size-sm);
  color: var(--fluent-text-secondary);
  border-bottom: 2px solid transparent;
}

.tab.active {
  color: var(--fluent-text-primary);
  border-bottom: 2px solid var(--fluent-brand);
}

.tab-content {
  min-height: 200px;
}

.scan-instruction {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--fluent-space-md);
  padding: var(--fluent-space-lg) 0;
}

.scanner-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--fluent-space-md);
}

.video-wrapper {
  width: 100%;
  max-width: 300px;
  aspect-ratio: 1/1;
  border: 1px solid var(--fluent-border);
  border-radius: var(--fluent-radius-sm);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #000;
}

.scanner-video {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.scan-result {
  margin-top: var(--fluent-space-md);
  padding: var(--fluent-space-md);
  background-color: var(--fluent-layer);
  border-radius: var(--fluent-radius-sm);
  text-align: center;
}
</style>