// ===== 1. DATA PRODUK =====
// Array berisi object. Mau tambah barang? Tinggal copy satu blok { ... } lalu ubah isinya.
const produk = [
  { nama: "iPhone 18 Pro Max", ikon: "📱", harga: 28000000,    deskripsi: "Layar paling jernih, kamera paling tajam, halu paling lancar." },
  { nama: "Lamborghini Revuelto", ikon: "🏎️", harga: 10000000000, deskripsi: "Mobil sport hybrid. Parkirnya di garasi imajinasi." },
  { nama: "Jam Patek Philippe", ikon: "⌚", harga: 5000000000,  deskripsi: "Jam tangan yang harganya lebih mahal dari rumah." },
  { nama: "Pulau Pribadi", ikon: "🏝️", harga: 150000000000, deskripsi: "Satu pulau, satu pantai, satu kamu." },
  { nama: "Jet Pribadi", ikon: "✈️", harga: 800000000000,   deskripsi: "Berangkat kapan saja, tanpa antre check-in." },
  { nama: "Kastil di Eropa", ikon: "🏰", harga: 300000000000, deskripsi: "Lengkap dengan menara dan taman luas." }
];

// ===== 2. FUNGSI UBAH ANGKA JADI FORMAT RUPIAH =====
// 28000000 -> "Rp 28.000.000"
function formatRupiah(angka) {
  return "Rp " + angka.toLocaleString("id-ID");
}

// ===== 3. TAMPILKAN PRODUK KE HALAMAN =====
const wadah = document.getElementById("daftar-produk");

produk.forEach(function (item, index) {
  // Bikin satu kartu untuk setiap barang
  const kartu = document.createElement("article");
  kartu.className = "kartu";
  kartu.innerHTML =
    '<div class="ikon" aria-hidden="true">' + item.ikon + "</div>" +
    "<h3>" + item.nama + "</h3>" +
    '<p class="deskripsi">' + item.deskripsi + "</p>" +
    '<p class="harga">' + formatRupiah(item.harga) + "</p>" +
    '<button type="button" data-index="' + index + '">Beli (halu)</button>';
  wadah.appendChild(kartu);
});

// ===== 4. TOMBOL BELI =====
const kotakPesan = document.getElementById("pesan");
let timerPesan;

wadah.addEventListener("click", function (e) {
  // Cek: yang diklik memang tombol?
  if (e.target.tagName !== "BUTTON") return;

  const item = produk[e.target.dataset.index];
  kotakPesan.textContent = "Berhasil membeli " + item.nama + "! Pembayaran: imajinasi.";
  kotakPesan.classList.add("tampil");

  // Pesan hilang sendiri setelah 3 detik
  clearTimeout(timerPesan);
  timerPesan = setTimeout(function () {
    kotakPesan.classList.remove("tampil");
  }, 3000);
});