export const site = {
  name: "Foto Copy Mayoka",
  address: "Jl. Bondowoso–Jember, Utara Sungai, Dadapan, Kec. Grujugan, Kabupaten Bondowoso, Jawa Timur 68261",
  hours: [
    ["Senin–Sabtu", "07.00–21.00 WIB"],
    ["Minggu", "08.00–21.00 WIB"],
  ],
  whatsapp: "",
  mapsQuery: "Foto Copy Mayoka, Jl. Bondowoso - Jember, Utara Sungai, Dadapan, Grujugan, Bondowoso, Jawa Timur",
};

const query = encodeURIComponent(site.mapsQuery);
export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${query}`;
export const mapEmbed = `https://www.google.com/maps?q=${query}&hl=id&z=16&output=embed`;

export const navigation = [
  ["beranda", "Beranda"],
  ["layanan", "Layanan"],
  ["tentang", "Tentang Kami"],
  ["galeri", "Galeri"],
  ["kontak", "Kontak"],
];

export const photos = {
  cetak: "Lembar grafis kuning dan hitam keluar dari mesin cetak",
  fotokopi: "Dokumen di atas kaca mesin fotokopi",
  print: "Lembar dokumen keluar dari printer",
  atk: "Rak buku dan alat tulis",
  ruang: "Operator menyiapkan mesin fotokopi",
  buku: "Buku catatan bersampul kuning, putih, dan hitam",
  kertas: "Tumpukan kertas putih dan berwarna",
  "alat-tulis": "Pulpen, pensil, dan stabilo",
  map: "Map dokumen dengan kancing",
  sampul: "Contoh sampul dokumen dengan ilustrasi pemandangan",
  warna: "Detail tinta pada permukaan kertas",
  rak: "Susunan kertas di rak",
  susun: "Tangan merapikan hasil cetakan",
};

export type Photo = keyof typeof photos;
export type Slide = { image: Photo; label: string };

export const services = [
  {
    label: "Fotokopi Dokumen", image: "fotokopi",
    description: "Penggandaan dokumen untuk kebutuhan sekolah, kantor, dan sehari-hari.",
    prepare: "Bawa dokumen asli dan tentukan jumlah salinan untuk setiap halaman.",
  },
  {
    label: "Print Dokumen", image: "print",
    description: "Cetak tugas, laporan, surat, dan dokumen lain dari file Anda.",
    prepare: "Siapkan file, ukuran kertas, dan jumlah cetakan. Konfirmasikan format file dengan petugas.",
  },
  {
    label: "Alat Tulis & ATK", image: "atk",
    description: "Perlengkapan menulis dan kebutuhan dokumen untuk sekolah maupun kantor.",
    prepare: "Catat jenis dan jumlah barang yang Anda butuhkan. Tanyakan pilihan dan stoknya langsung di toko.",
  },
] as const;

export const products: Slide[] = [
  { image: "buku", label: "Buku tulis" },
  { image: "alat-tulis", label: "Alat tulis" },
  { image: "kertas", label: "Kertas" },
  { image: "map", label: "Map dan folder" },
];

export const gallery: Slide[] = [
  { image: "susun", label: "Merapikan hasil cetak" },
  { image: "rak", label: "Persediaan kertas" },
  { image: "atk", label: "Sudut alat tulis" },
  { image: "print", label: "Proses cetak dokumen" },
];

export const steps = [
  ["Tentukan Kebutuhan", "Pilih layanan atau produk yang Anda butuhkan."],
  ["Konfirmasi Pesanan", "Bicarakan file, jumlah, harga, dan spesifikasi dengan petugas Mayoka."],
  ["Ambil Hasil Cetak", "Pastikan waktu pengerjaan dan ambil pesanan sesuai kesepakatan."],
];

export const questions = [
  ["Apa saja layanan yang tersedia?", "Mayoka melayani fotokopi dan print dokumen serta menyediakan alat tulis untuk sekolah dan kantor."],
  ["Bagaimana cara memesan layanan cetak?", "Bawa file atau dokumen ke toko. Sampaikan jumlah dan ukuran yang Anda perlukan, lalu konfirmasikan harga dan waktu pengambilan."],
  ["Berapa harga fotokopi dan print?", "Tanyakan harga ke petugas Mayoka dengan menyebutkan jumlah halaman, jumlah salinan, dan ukuran kertas."],
  ["Format file apa yang dapat digunakan?", "Sebutkan format file Anda kepada petugas agar kami bisa memastikan file tersebut bisa dibuka dan dicetak."],
  ["Apakah menerima pesanan dalam jumlah banyak?", "Sampaikan jumlah cetakan dan tanggal pengambilan yang Anda inginkan. Petugas akan memeriksa apakah pesanan bisa selesai tepat waktu."],
  ["Berapa lama proses pengerjaan?", "Konfirmasikan waktu pengerjaan dengan petugas saat memesan, terutama jika Anda perlu mengambil hasil cetak pada hari yang sama."],
  ["Kapan Foto Copy Mayoka buka?", "Senin sampai Sabtu pukul 07.00–21.00 WIB. Hari Minggu pukul 08.00–21.00 WIB."],
  ["Di mana lokasi Foto Copy Mayoka?", `${site.address}.`],
];
