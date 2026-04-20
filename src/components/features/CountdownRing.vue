<template>
  <div class="countdown-ring">
    <svg class="ring-svg" viewBox="0 0 64 64">
      <!-- 背景圆环 -->
      <circle
        class="ring-bg"
        cx="32"
        cy="32"
        r="28"
        fill="none"
        stroke="var(--fluent-surface)"
        stroke-width="6"
      />
      
      <!-- 进度圆环 -->
      <circle
        class="ring-progress"
        cx="32"
        cy="32"
        r="28"
        fill="none"
        stroke="var(--ring-color, var(--fluent-brand))"
        stroke-width="6"
        :stroke-dasharray="circumference"
        :stroke-dashoffset="strokeDashoffset"
        transform="rotate(-90 32 32)"
        stroke-linecap="round"
      />
    </svg>
    
    <!-- 中心显示剩余秒数 -->
    <div class="countdown-text">{{ remainingSeconds }}</div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  duration: {
    type: Number,
    default: 30 // TOTP默认30秒周期
  }
})

const timeRemaining = ref(props.duration)
let intervalId = null

// 计算圆周长
const circumference = 2 * Math.PI * 28

// 计算进度偏移量
const strokeDashoffset = computed(() => {
  const progress = timeRemaining.value / props.duration
  return circumference * (1 - progress)
})

// 计算颜色
const ringColor = computed(() => {
  if (timeRemaining.value > 10) {
    return 'var(--fluent-brand)'
  } else if (timeRemaining.value > 5) {
    return 'var(--fluent-warning)'
  } else {
    return 'var(--fluent-error)'
  }
})

// 剩余秒数
const remainingSeconds = computed(() => timeRemaining.value)

// 更新倒计时
const updateTime = () => {
  const now = Date.now()
  const secondsSinceEpoch = Math.floor(now / 1000)
  const timeLeft = props.duration - (secondsSinceEpoch % props.duration)
  
  timeRemaining.value = timeLeft
  
  // 更新颜色变量
  document.documentElement.style.setProperty('--ring-color', ringColor.value)
}

onMounted(() => {
  // 立即更新一次
  updateTime()
  
  // 每秒更新
  intervalId = setInterval(updateTime, 1000)
})

onUnmounted(() => {
  if (intervalId) {
    clearInterval(intervalId)
  }
})
</script>

<style scoped>
.countdown-ring {
  position: relative;
  width: 64px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.ring-svg {
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);
}

.ring-progress {
  transition: stroke-dashoffset 0.3s ease;
}

.countdown-text {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: var(--fluent-font-size-sm);
  font-weight: bold;
  color: var(--fluent-text-primary);
}
</style>