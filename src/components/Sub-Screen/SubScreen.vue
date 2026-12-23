
<script setup lang="ts">
import { ref } from 'vue'

// SC: Main Screen
type TabType = 'personal' | 'account' | 'transaction'

// Current Active SS
const activeTab = ref<TabType>('personal')

// Customer Data
const customer = {
  id: 'CUS-001',
  name: 'John Smith',
  email: 'john@gmail.com',
  phone: '012 345 678',
  accountNumber: '1234567890',
  balance: 2500.50
}
</script>

<template>
  <div class="app">

    <!-- SC: Main Screen -->
    <header>
      <h1>MyBank</h1>
      <p>Customer Management</p>
    </header>

    <main>
      <div class="customer-card">
        <span>Customer ID: {{ customer.id }}</span>
        <h2>{{ customer.name }}</h2>
        <span class="status">Active Customer</span>
      </div>

      <!-- SS Navigation -->
      <div class="screen-card">
        <h2>Customer Details</h2>

        <div class="tabs">
          <button
            :class="{ active: activeTab === 'personal' }"
            @click="activeTab = 'personal'"
          >
            Personal Info
          </button>

          <button
            :class="{ active: activeTab === 'account' }"
            @click="activeTab = 'account'"
          >
            Account Info
          </button>

          <button
            :class="{ active: activeTab === 'transaction' }"
            @click="activeTab = 'transaction'"
          >
            Transactions
          </button>
        </div>

        <!-- SS01 -->
        <section v-if="activeTab === 'personal'">
          <h3>Personal Information</h3>

          <div class="info">
            <p><strong>Name:</strong> {{ customer.name }}</p>
            <p><strong>Email:</strong> {{ customer.email }}</p>
            <p><strong>Phone:</strong> {{ customer.phone }}</p>
          </div>
        </section>

        <!-- SS02 -->
        <section v-else-if="activeTab === 'account'">
          <h3>Account Information</h3>

          <div class="info">
            <p><strong>Account:</strong> {{ customer.accountNumber }}</p>
            <p><strong>Balance:</strong> ${{ customer.balance.toFixed(2) }}</p>
            <p><strong>Status:</strong> Active</p>
          </div>
        </section>

        <!-- SS03 -->
        <section v-else-if="activeTab === 'transaction'">
          <h3>Transaction History</h3>

          <div class="info">
            <p>Deposit: +$500</p>
            <p>Withdrawal: -$100</p>
            <p>Transfer: -$200</p>
          </div>
        </section>

      </div>
    </main>
  </div>
</template>

<style scoped>
* {
  box-sizing: border-box;
}

.app {
  min-height: 100vh;
  background: #f1f5f9;
  font-family: Arial, sans-serif;
  color: #1e293b;
}

header {
  background: #172554;
  color: white;
  padding: 25px 8%;
}

header h1 {
  margin: 0;
}

header p {
  color: #bfdbfe;
  margin-bottom: 0;
}

main {
  max-width: 900px;
  margin: 40px auto;
  padding: 0 20px;
}

.customer-card,
.screen-card {
  background: white;
  padding: 25px;
  border-radius: 12px;
  margin-bottom: 20px;
  box-shadow: 0 2px 10px #0000000a;
}

.customer-card h2 {
  margin: 10px 0;
}

.status {
  color: #15803d;
  background: #dcfce7;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 12px;
}

.tabs {
  display: flex;
  gap: 10px;
  border-bottom: 1px solid #e2e8f0;
  margin: 20px 0;
  flex-wrap: wrap;
}

.tabs button {
  background: white;
  border: none;
  padding: 12px 16px;
  cursor: pointer;
  color: #64748b;
  border-bottom: 3px solid transparent;
}

.tabs button:hover {
  color: #2563eb;
}

.tabs button.active {
  color: #2563eb;
  border-bottom-color: #2563eb;
  font-weight: bold;
}

section {
  padding: 15px 5px;
  min-height: 180px;
}

section h3 {
  margin-bottom: 20px;
  color: #1e40af;
}

.info {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 15px;
}

.info p {
  padding: 15px;
  background: #f8fafc;
  border-radius: 8px;
}

@media (max-width: 600px) {
  .info {
    grid-template-columns: 1fr;
  }
}
</style>
