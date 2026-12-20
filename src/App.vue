<script setup lang="ts">
import { ref, onMounted } from 'vue'
import RegisterForm from './components/RegisterForm.vue'
import TransactionForm from './components/TransactionForm.vue'
import TransactionList from './components/TransactionList.vue'
import { getTransactions, deleteTransaction } from './api'
import type { Transaction } from './types'

const items = ref<Transaction[]>([])

async function load() {
  items.value = await getTransactions()
}

async function remove(id: number) {
  await deleteTransaction(id)
  await load()
}

onMounted(load)
</script>

<template>
  <main class="container">
    <h1>Pencatat Keuangan</h1>
    <RegisterForm />
    <TransactionForm @added="load" />
    <TransactionList :items="items" @remove="remove" />
  </main>
</template>