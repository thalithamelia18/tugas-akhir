<script setup>
import { ref, onMounted } from 'vue'

// Alamat backend Hono kamu
const API_URL = 'http://127.0.0.1:8787'

// ref = "kotak" data yang kalau isinya berubah, tampilan ikut berubah
const produk = ref([])
const loading = ref(true)
const error = ref('')
const pesan = ref('')

// Ubah 28000000 jadi "Rp 28.000.000"
function formatRupiah(angka) {
  return 'Rp ' + angka.toLocaleString('id-ID')
}

// Dijalankan sekali saat halaman muncul: ambil data dari backend
onMounted(async () => {
  try {
    const res = await fetch(API_URL + '/api/produk')
    produk.value = await res.json()
  } catch (e) {
    error.value = 'Gagal mengambil data. Pastikan backend sedang jalan.'
  } finally {
    loading.value = false
  }
})

// Tombol beli: tampilkan pesan, hilang sendiri setelah 3 detik
function beli(item) {
  pesan.value = 'Berhasil membeli ' + item.nama + '! Pembayaran: imajinasi.'
  setTimeout(() => (pesan.value = ''), 3000)
}
</script>

<template>
  <header class="header">
    <h1>Toko Halu</h1>
    <p class="saldo">Saldo halu: <strong>Rp 999.999.999.999</strong></p>
  </header>

  <section class="hero">
    <h2>Belanja barang mahal, bayarnya pakai imajinasi.</h2>
    <p>Semua barang di sini bisa kamu beli. Dompet tetap aman.</p>
  </section>

  <main>
    <p v-if="loading" class="pesan-status">Memuat produk...</p>
    <p v-else-if="error" class="pesan-status">{{ error }}</p>

    <div v-else class="grid">
      <!-- v-for: bikin satu kartu untuk setiap produk -->
      <article v-for="item in produk" :key="item.id" class="kartu">
        <div class="ikon" aria-hidden="true">{{ item.ikon }}</div>
        <h3>{{ item.nama }}</h3>
        <p class="deskripsi">{{ item.deskripsi }}</p>
        <p class="harga">{{ formatRupiah(item.harga) }}</p>
        <button type="button" @click="beli(item)">Beli (halu)</button>
      </article>
    </div>
  </main>

  <div v-if="pesan" class="pesan" role="status">{{ pesan }}</div>
</template>