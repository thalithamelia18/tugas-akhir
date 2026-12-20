<script setup lang="ts">
import { computed } from 'vue'
import type { Transaction } from '../types'

const props = defineProps<{ items: Transaction[] }>()
const emit = defineEmits<{ remove: [id: number] }>()

const income = computed(() =>
  props.items.filter((t) => t.type === 'income').reduce((sum, t) => sum + t.amount, 0),
)
const expense = computed(() =>
  props.items.filter((t) => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0),
)
const balance = computed(() => income.value - expense.value)

const rupiah = (n: number) => 'Rp ' + n.toLocaleString('id-ID')
</script>

<template>
  <section class="card">
    <h2>Daftar Transaksi</h2>

    <div class="summary">
      <div>Pemasukan: <strong class="success">{{ rupiah(income) }}</strong></div>
      <div>Pengeluaran: <strong class="error">{{ rupiah(expense) }}</strong></div>
      <div>Saldo: <strong>{{ rupiah(balance) }}</strong></div>
    </div>

    <p v-if="items.length === 0">Belum ada transaksi.</p>

    <ul>
      <li v-for="t in items" :key="t.id">
        <span>{{ t.title }}</span>
        <span :class="t.type === 'income' ? 'success' : 'error'">
          {{ t.type === 'income' ? '+' : '-' }} {{ rupiah(t.amount) }}
        </span>
        <button class="small" @click="emit('remove', t.id)">Hapus</button>
      </li>
    </ul>
  </section>
</template>