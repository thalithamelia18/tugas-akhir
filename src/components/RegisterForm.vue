<script setup lang="ts">
import { ref } from 'vue'
import { registerUser } from '../api'

const name = ref('')
const email = ref('')
const password = ref('')
const message = ref('')
const isError = ref(false)

async function submit() {
  const result = await registerUser({
    name: name.value,
    email: email.value,
    password: password.value,
  })
  isError.value = !result.ok
  message.value = result.ok ? 'Registrasi berhasil!' : (result.error ?? 'Gagal')
  if (result.ok) {
    name.value = ''
    email.value = ''
    password.value = ''
  }
}
</script>

<template>
  <form class="card" @submit.prevent="submit">
    <h2>Daftar Akun</h2>
    <input v-model="name" placeholder="Nama" required />
    <input v-model="email" type="email" placeholder="Email" required />
    <input v-model="password" type="password" placeholder="Password (min. 6 huruf)" minlength="6" required />
    <button type="submit">Daftar</button>
    <p v-if="message" :class="isError ? 'error' : 'success'">{{ message }}</p>
  </form>
</template>