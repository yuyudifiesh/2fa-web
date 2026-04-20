<template>
  <div class="account-list">
    <div v-if="accounts.length === 0" class="empty-state">
      <h2>暂无账户</h2>
      <p>添加您的第一个账户以开始使用双因素认证</p>
      <FluentButton variant="primary" @click="addAccount">添加账户</FluentButton>
    </div>
    
    <div v-else class="accounts-grid">
      <AccountItem 
        v-for="account in accounts" 
        :key="account.id" 
        :account="account"
        @remove="removeAccount"
      />
    </div>
    
    <AddAccountModal 
      :visible="showAddModal" 
      @close="closeModal"
      @account-added="onAccountAdded"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import AccountItem from './AccountItem.vue'
import AddAccountModal from './AddAccountModal.vue'
import FluentButton from '../common/FluentButton.vue'
import { useAccounts } from '../../composables/useAccounts'

const props = defineProps({
  showAddModal: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close-add-modal'])

const { accounts, loadAccounts, addAccountToList, removeAccountFromList } = useAccounts()

const addAccount = () => {
  emit('close-add-modal', true)
}

const closeModal = () => {
  emit('close-add-modal', false)
}

const onAccountAdded = (account) => {
  addAccountToList(account)
  closeModal()
}

const removeAccount = (accountId) => {
  removeAccountFromList(accountId)
}

onMounted(async () => {
  await loadAccounts()
})
</script>

<style scoped>
.account-list {
  width: 100%;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--fluent-space-xl) 0;
  text-align: center;
  color: var(--fluent-text-secondary);
}

.empty-state h2 {
  margin: 0 0 var(--fluent-space-sm) 0;
  color: var(--fluent-text-primary);
  font-size: var(--fluent-font-size-lg);
}

.accounts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: var(--fluent-space-md);
}

@media (max-width: 768px) {
  .accounts-grid {
    grid-template-columns: 1fr;
  }
}
</style>