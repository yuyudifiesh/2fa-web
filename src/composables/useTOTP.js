import { ref, computed, onMounted, onUnmounted } from 'vue';
import * as OTPAuth from 'otpauth';

// 当前时间偏移量（用于同步）
const timeOffset = ref(0);

export function useTOTP(account) {
  const code = ref('');
  const timeRemaining = ref(0);
  
  // 更新TOTP码
  const updateCode = () => {
    try {
      const authenticator = new OTPAuth.Authenticator({
        algorithm: account.algorithm || 'SHA1',
        digits: account.digits || 6,
        period: account.period || 30,
        secret: OTPAuth.Secret.fromBase32(account.secret)
      });
      
      // 获取当前时间（考虑时间偏移）
      const currentTime = Date.now() + timeOffset.value;
      const epoch = Math.floor(currentTime / 1000);
      
      code.value = authenticator.generate(epoch);
      
      // 计算剩余时间
      const period = account.period || 30;
      timeRemaining.value = period - (epoch % period);
    } catch (error) {
      console.error('Error generating TOTP code:', error);
      code.value = '------';
      timeRemaining.value = 0;
    }
  };

  // 设置时间偏移
  const setTimeOffset = (offset) => {
    timeOffset.value = offset;
    updateCode();
  };

  // 初始化定时器
  let timer = null;

  onMounted(() => {
    // 立即更新一次
    updateCode();
    
    // 设置定时器每秒更新一次剩余时间
    timer = setInterval(() => {
      const period = account.period || 30;
      const epoch = Math.floor((Date.now() + timeOffset.value) / 1000);
      timeRemaining.value = period - (epoch % period);
      
      // 如果剩余时间为0，则更新代码
      if (timeRemaining.value === period) {
        updateCode();
      }
    }, 1000);
  });

  onUnmounted(() => {
    if (timer) {
      clearInterval(timer);
    }
  });

  return {
    code: computed(() => code.value),
    timeRemaining: computed(() => timeRemaining.value),
    updateCode,
    setTimeOffset
  };
}

// 生成新的TOTP账户
export function createTOTPAccount(options = {}) {
  return {
    id: options.id || Math.random().toString(36).substring(2, 10),
    name: options.name || 'New Account',
    issuer: options.issuer || '',
    secret: options.secret || '',
    algorithm: options.algorithm || 'SHA1',
    digits: options.digits || 6,
    period: options.period || 30,
    createdAt: options.createdAt || new Date().toISOString(),
    lastUsedAt: options.lastUsedAt || new Date().toISOString()
  };
}