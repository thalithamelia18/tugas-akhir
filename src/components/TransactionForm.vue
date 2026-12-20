<script setup lang="ts">
import { ref } from 'vue'
import { addTransaction } from '../api'

const emit = defineEmits<{ added: [] }>()

const title = ref('')
const amount = ref<number | null>(null)
const type = ref<'income' | 'expense'>('expense')

async function submit() {
  if (!title.value.trim() || !amount.value) return
  await addTransaction({
    title: title.value.trim(),
    amount: amount.value,
    type: type.value,
  })
  title.value = ''
  amount.value = null
  emit('added')
}
</script>

<template>
  <form class="card" @submit.prevent="submit">
    <h2>Tambah Transaksi</h2>
    <input v-model="title" placeholder="Judul (misal: Makan siang)" required />
    <input v-model.number="amount" type="number" min="1" placeholder="Jumlah (Rp)" required />
    <select v-model="type">
      <option value="income">Pemasukan</option>
      <option value="expense">Pengeluaran</option>
    </select>
    <button type="submit">Simpan</button>
  </form>
</template>