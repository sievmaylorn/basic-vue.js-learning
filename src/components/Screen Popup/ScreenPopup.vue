
<script setup lang="ts">
import { ref } from 'vue'

interface Customer {
  id: number
  name: string
  email: string
}

type PopupType = 'add' | 'edit' | 'delete' | null

const customers = ref<Customer[]>([
  { id: 1, name: 'Dara', email: 'dara@gmail.com' },
  { id: 2, name: 'Sokha', email: 'sokha@gmail.com' },
])

// Control popup
const popupType = ref<PopupType>(null)

// Customer selected for editing or deleting
const selectedCustomer = ref<Customer | null>(null)

// Form data
const form = ref({
  name: '',
  email: '',
})

// Open Add Popup
function openAddPopup() {
  popupType.value = 'add'
  selectedCustomer.value = null
  form.value = { name: '', email: '' }
}

// Open Edit Popup
function openEditPopup(customer: Customer) {
  popupType.value = 'edit'
  selectedCustomer.value = customer
  form.value = {
    name: customer.name,
    email: customer.email,
  }
}

// Open Delete Popup
function openDeletePopup(customer: Customer) {
  popupType.value = 'delete'
  selectedCustomer.value = customer
}

// Close Popup
function closePopup() {
  popupType.value = null
  selectedCustomer.value = null
}

// Save Customer
function saveCustomer() {
  if (!form.value.name || !form.value.email) {
    alert('Please fill in all fields')
    return
  }

  if (popupType.value === 'add') {
    customers.value.push({
      id: Date.now(),
      name: form.value.name,
      email: form.value.email,
    })
  }

  if (popupType.value === 'edit' && selectedCustomer.value) {
    selectedCustomer.value.name = form.value.name
    selectedCustomer.value.email = form.value.email
  }

  closePopup()
}

// Delete Customer
function deleteCustomer() {
  if (!selectedCustomer.value) return

  customers.value = customers.value.filter(
    customer => customer.id !== selectedCustomer.value?.id
  )

  closePopup()
}
</script>

<template>
  <div class="page">
    <div class="header">
      <div>
        <h1>Customer Management</h1>
        <p>Manage your customers</p>
      </div>

      <button class="add-btn" @click="openAddPopup">
        + Add Customer
      </button>
    </div>

    <!-- Customer Table -->
    <div class="table-card">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          <tr v-for="customer in customers" :key="customer.id">
            <td>{{ customer.id }}</td>
            <td>{{ customer.name }}</td>
            <td>{{ customer.email }}</td>
            <td>
              <button
                class="edit-btn"
                @click="openEditPopup(customer)"
              >
                Edit
              </button>

              <button
                class="delete-btn"
                @click="openDeletePopup(customer)"
              >
                Delete
              </button>
            </td>
          </tr>

          <tr v-if="customers.length === 0">
            <td colspan="4" class="empty">
              No customers found.
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Screen Popup / Modal -->
    <div
      v-if="popupType !== null"
      class="modal-overlay"
      @click.self="closePopup"
    >
      <div class="modal">

        <!-- Add / Edit Popup -->
        <template v-if="popupType === 'add' || popupType === 'edit'">
          <h2>
            {{ popupType === 'add' ? 'Add Customer' : 'Edit Customer' }}
          </h2>

          <p class="description">
            Please enter customer information.
          </p>

          <form @submit.prevent="saveCustomer">
            <label>Name</label>
            <input
              v-model="form.name"
              type="text"
              placeholder="Enter customer name"
            />

            <label>Email</label>
            <input
              v-model="form.email"
              type="email"
              placeholder="Enter customer email"
            />

            <div class="modal-actions">
              <button type="button" class="cancel-btn" @click="closePopup">
                Cancel
              </button>

              <button type="submit" class="save-btn">
                {{ popupType === 'add' ? 'Save' : 'Update' }}
              </button>
            </div>
          </form>
        </template>

        <!-- Delete Confirmation Popup -->
        <template v-else-if="popupType === 'delete'">
          <h2>Delete Customer?</h2>

          <p class="description">
            Are you sure you want to delete
            <strong>{{ selectedCustomer?.name }}</strong>?
          </p>

          <div class="modal-actions">
            <button class="cancel-btn" @click="closePopup">
              Cancel
            </button>

            <button class="delete-btn" @click="deleteCustomer">
              Yes, Delete
            </button>
          </div>
        </template>

      </div>
    </div>
  </div>
</template>

<style scoped>
* {
  box-sizing: border-box;
}

.page {
  min-height: 100vh;
  padding: 40px;
  background: #f3f4f6;
  font-family: Arial, sans-serif;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
}

h1 {
  margin: 0;
  color: #1f2937;
}

.header p,
.description {
  color: #6b7280;
}

button {
  padding: 9px 15px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
}

.add-btn,
.save-btn {
  background: #2563eb;
  color: white;
}

.table-card {
  background: white;
  border-radius: 10px;
  padding: 20px;
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
}

th,
td {
  padding: 15px;
  border-bottom: 1px solid #e5e7eb;
}

th {
  color: #6b7280;
}

.edit-btn {
  background: #dbeafe;
  color: #1d4ed8;
  margin-right: 8px;
}

.delete-btn {
  background: #fee2e2;
  color: #dc2626;
}

.empty {
  text-align: center;
  color: #9ca3af;
}

/* Popup background */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
}

/* Popup box */
.modal {
  width: 100%;
  max-width: 450px;
  padding: 25px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
}

.modal h2 {
  margin-top: 0;
  color: #1f2937;
}

.modal form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.modal label {
  font-weight: 600;
}

.modal input {
  padding: 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 14px;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 20px;
}

.cancel-btn {
  background: #e5e7eb;
  color: #374151;
}

@media (max-width: 600px) {
  .page {
    padding: 20px;
  }

  .header {
    align-items: flex-start;
    gap: 15px;
    flex-direction: column;
  }
}
</style>
