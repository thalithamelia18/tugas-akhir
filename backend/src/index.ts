import { Hono } from 'hono'
import { cors } from 'hono/cors'

const app = new Hono()

// Izinkan frontend (Vue) mengambil data dari backend ini
app.use('/api/*', cors())

// Data produk (nanti dipindah ke database)
const produk = [
  { id: 1, nama: 'iPhone 18 Pro Max', ikon: '📱', harga: 28000000, deskripsi: 'Layar paling jernih, kamera paling tajam.' },
  { id: 2, nama: 'Lamborghini Revuelto', ikon: '🏎️', harga: 10000000000, deskripsi: 'Mobil sport hybrid. Parkir di garasi imajinasi.' },
  { id: 3, nama: 'Jam Patek Philippe', ikon: '⌚', harga: 5000000000, deskripsi: 'Jam tangan yang lebih mahal dari rumah.' },
  { id: 4, nama: 'Pulau Pribadi', ikon: '🏝️', harga: 150000000000, deskripsi: 'Satu pulau, satu pantai, satu kamu.' },
  { id: 5, nama: 'Jet Pribadi', ikon: '✈️', harga: 800000000000, deskripsi: 'Berangkat kapan saja, tanpa antre.' },
  { id: 6, nama: 'Kastil di Eropa', ikon: '🏰', harga: 300000000000, deskripsi: 'Lengkap dengan menara dan taman.' },
]

app.get('/', (c) => c.text('API Toko Halu jalan!'))
app.get('/api/produk', (c) => c.json(produk))

export default app