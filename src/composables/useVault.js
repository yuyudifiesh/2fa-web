import { ref } from 'vue';
import { encryptData, decryptData } from '../utils/crypto';

// Vault状态
const isInitialized = ref(false);
const isLocked = ref(true);

export function useVault() {
  // 初始化保险库
  const initialize = async () => {
    const hasMasterPassword = localStorage.getItem('masterPasswordHash');
    if (hasMasterPassword) {
      isLocked.value = true;
    } else {
      isLocked.value = false;
    }
    isInitialized.value = true;
  };

  // 解锁保险库
  const unlock = async (password) => {
    try {
      // 验证密码
      const isValid = await verifyPassword(password);
      if (isValid) {
        isLocked.value = false;
        return true;
      } else {
        throw new Error('密码错误');
      }
    } catch (error) {
      console.error('解锁失败:', error);
      throw error;
    }
  };

  // 锁定保险库
  const lock = () => {
    isLocked.value = true;
  };

  // 保存加密数据
  const saveEncryptedData = async (key, data, password) => {
    if (!password) {
      throw new Error('需要密码才能加密数据');
    }
    
    try {
      const encryptedData = await encryptData(data, password);
      localStorage.setItem(key, encryptedData);
    } catch (error) {
      console.error('加密数据失败:', error);
      throw error;
    }
  };

  // 加载加密数据
  const loadEncryptedData = async (key, password) => {
    if (!password) {
      throw new Error('需要密码才能解密数据');
    }
    
    const encryptedData = localStorage.getItem(key);
    if (!encryptedData) {
      return null;
    }
    
    try {
      const decryptedData = await decryptData(encryptedData, password);
      return decryptedData;
    } catch (error) {
      console.error('解密数据失败:', error);
      throw error;
    }
  };

  return {
    isInitialized,
    isLocked,
    initialize,
    unlock,
    lock,
    saveEncryptedData,
    loadEncryptedData
  };
}

// 从utils/crypto导入验证函数
async function verifyPassword(password) {
  const storedHash = localStorage.getItem('masterPasswordHash');
  if (!storedHash) {
    // 如果没有设置主密码，则视为验证通过
    return true;
  }
  
  const inputHash = await createHash(password);
  return inputHash === storedHash;
}

async function createHash(str) {
  // 将字符串编码为UTF-8
  const encoder = new TextEncoder();
  const data = encoder.encode(str);
  
  // 使用Web Crypto API生成哈希
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  
  // 将结果转换为十六进制字符串
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}