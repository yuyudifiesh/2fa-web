<template>
  <div class="scanner-view">
    <div v-if="!scanning" class="scanner-instruction">
      <h2>扫描二维码</h2>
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
      <div class="result-actions">
        <FluentButton @click="onAccountDetected">添加账户</FluentButton>
        <FluentButton variant="secondary" @click="resetScan">重新扫描</FluentButton>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import FluentButton from '../common/FluentButton.vue'
import jsQR from 'jsqr'

const emit = defineEmits(['account-detected'])

const scanning = ref(false)
const scanResult = ref(null)
const videoRef = ref(null)
const qrWorker = ref(null)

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
      
      videoRef.value.onloadedmetadata = () => {
        videoRef.value.play()
        scanning.value = true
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
    qrWorker.value = requestAnimationFrame(scanFrame)
    return
  }
  
  const video = videoRef.value
  const canvas = document.createElement('canvas')
  canvas.width = video.videoWidth
  canvas.height = video.videoHeight
  const ctx = canvas.getContext('2d')
  
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height)
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
  
  const code = jsQR(imageData.data, imageData.width, imageData.height)
  
  if (code) {
    scanResult.value = {
      label: code.data,
      issuer: '',
      secret: code.data
    }
    stopScanning()
  } else {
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

const resetScan = () => {
  scanResult.value = null
  startScanning()
}

const onAccountDetected = () => {
  emit('account-detected', scanResult.value)
}
</script>

<style scoped>
.scanner-view {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: var(--fluent-space-lg);
}

.scanner-instruction {
  text-align: center;
  margin-bottom: var(--fluent-space-lg);
}

.scanner-instruction h2 {
  color: var(--fluent-text-primary);
}

.scanner-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
}

.video-wrapper {
  width: 100%;
  max-width: 400px;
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
  width: 100%;
  max-width: 400px;
}

.result-actions {
  display: flex;
  gap: var(--fluent-space-sm);
  justify-content: center;
  margin-top: var(--fluent-space-sm);
}
</style>