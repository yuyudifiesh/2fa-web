<template>
  <FluentCard class="account-item">
    <div class="account-header">
      <div class="account-info">
        <h3 class="account-name">{{ account.name }}</h3>
        <p v-if="account.issuer" class="account-issuer">{{ account.issuer }}</p>
      </div>
      <button class="remove-btn" @click="removeAccount" aria-label="Remove account">
        <FluentIcon icon-name="dismiss" :size="16" color="var(--fluent-text-secondary)" />
      </button>
    </div>
    
    <div class="account-content">
      <TOTPCode :secret="account.secret" />
      <CountdownRing :duration="account.period || 30" />
    </div>
  </FluentCard>
</template>

<script setup>
import FluentCard from '../common/FluentCard.vue'
import TOTPCode from './TOTPCode.vue'
import CountdownRing from './CountdownRing.vue'
import FluentIcon from '../common/FluentIcon.vue'

const props = defineProps({
  account: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['remove'])

const removeAccount = () => {
  emit('remove', props.account.id)
}
</script>

<style scoped>
.account-item {
  display: flex;
  flex-direction: column;
  gap: var(--fluent-space-sm);
}

.account-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.account-info {
  flex: 1;
}

.account-name {
  margin: 0 0 4px 0;
  font-size: var(--fluent-font-size-md);
  color: var(--fluent-text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.account-issuer {
  margin: 0;
  font-size: var(--fluent-font-size-sm);
  color: var(--fluent-text-secondary);
}

.remove-btn {
  background: none;
  border: none;
  color: var(--fluent-text-secondary);
  cursor: pointer;
  padding: 4px;
  border-radius: var(--fluent-radius-sm);
  display: flex;
  align-items: center;
  justify-content: center;
}

.remove-btn:hover {
  background-color: var(--fluent-layer-hover);
  color: var(--fluent-text-primary);
}

.account-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--fluent-space-sm);
}

.account-content .totp-code {
  margin-bottom: var(--fluent-space-xs);
}
</style>