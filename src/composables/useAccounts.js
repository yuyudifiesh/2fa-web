import { ref } from 'vue';
import { APP_CONSTANTS } from '../utils/constants';

// 响应式账户列表
const accounts = ref([]);

export function useAccounts() {
  // 加载账户列表
  const loadAccounts = async () => {
    try {
      // 尝试从localStorage获取账户数据
      const stored = localStorage.getItem(APP_CONSTANTS.STORAGE_KEY);
      if (stored) {
        accounts.value = JSON.parse(stored);
      } else {
        accounts.value = [];
      }
    } catch (error) {
      console.error('Error loading accounts:', error);
      accounts.value = [];
    }
  };

  // 添加账户到列表
  const addAccountToList = (account) => {
    // 检查是否已存在相同的账户
    const exists = accounts.value.some(acc => acc.secret === account.secret);
    if (exists) {
      console.warn('Account with this secret already exists');
      return;
    }

    // 添加新账户
    accounts.value.push(account);
    
    // 保存到localStorage
    try {
      localStorage.setItem(APP_CONSTANTS.STORAGE_KEY, JSON.stringify(accounts.value));
    } catch (error) {
      console.error('Error saving accounts:', error);
    }
  };

  // 从列表中移除账户
  const removeAccountFromList = (accountId) => {
    const index = accounts.value.findIndex(acc => acc.id === accountId);
    if (index !== -1) {
      accounts.value.splice(index, 1);
      
      // 保存到localStorage
      try {
        localStorage.setItem(APP_CONSTANTS.STORAGE_KEY, JSON.stringify(accounts.value));
      } catch (error) {
        console.error('Error saving accounts:', error);
      }
    }
  };

  // 更新账户信息
  const updateAccount = (accountId, updatedData) => {
    const index = accounts.value.findIndex(acc => acc.id === accountId);
    if (index !== -1) {
      accounts.value[index] = { ...accounts.value[index], ...updatedData };
      
      // 保存到localStorage
      try {
        localStorage.setItem(APP_CONSTANTS.STORAGE_KEY, JSON.stringify(accounts.value));
      } catch (error) {
        console.error('Error saving accounts:', error);
      }
    }
  };

  return {
    accounts,
    loadAccounts,
    addAccountToList,
    removeAccountFromList,
    updateAccount
  };
}