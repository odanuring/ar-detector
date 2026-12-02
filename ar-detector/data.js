// ===== DATA 5 DETECTOR =====
// Mau ganti teks? Edit di sini aja. Semua halaman otomatis ikut berubah.
// "model" = nama file 3D (.glb) di folder models/
const DETECTORS = [
  {
    id: 1,
    nama: "Smoke Detector (Detektor Asap)",
    model: "models/smoke.glb",
    fungsi: "Mendeteksi asap sejak awal kebakaran dan membunyikan alarm sebelum api membesar.",
    cara: "Di dalamnya ada sensor (jenis fotoelektrik atau ionisasi). Saat partikel asap masuk, sensor merasakan perubahan cahaya atau arus listrik, lalu alarm menyala.",
    lokasi: "Kamar tidur, koridor, ruang kelas, kantor, dan langit-langit ruangan."
  },
  {
    id: 2,
    nama: "Heat Detector (Detektor Panas)",
    model: "models/heat.glb",
    fungsi: "Mendeteksi kenaikan suhu akibat api, dipakai di tempat yang banyak asap atau uap biasa.",
    cara: "Alarm menyala saat suhu mencapai batas tertentu (sekitar 57-60°C), atau saat suhu naik terlalu cepat dalam waktu singkat.",
    lokasi: "Dapur, garasi, ruang boiler, ruang mesin, dan area berdebu."
  },
  {
    id: 3,
    nama: "Flame Detector (Detektor Api)",
    model: "models/flame.glb",
    fungsi: "Mendeteksi cahaya api secara langsung dengan respons sangat cepat.",
    cara: "Sensor ultraviolet (UV) dan/atau inframerah (IR) menangkap pancaran cahaya khas api, lalu mengirim sinyal alarm ke panel kontrol.",
    lokasi: "SPBU, pabrik kimia, hanggar pesawat, gudang bahan bakar, dan area terbuka."
  },
  {
    id: 4,
    nama: "Gas Detector (Detektor Gas)",
    model: "models/gas.glb",
    fungsi: "Mendeteksi kebocoran gas mudah terbakar atau beracun sebelum terjadi ledakan atau keracunan.",
    cara: "Sensor gas bereaksi saat konsentrasi gas (misalnya LPG atau metana) di udara melewati batas aman. Hasilnya diubah menjadi sinyal listrik dan alarm berbunyi.",
    lokasi: "Dapur, ruang tabung gas LPG, ruang genset, laboratorium, dan pabrik."
  },
  {
    id: 5,
    nama: "Beam Smoke Detector (Detektor Asap Sinar)",
    model: "models/beam.glb",
    fungsi: "Mendeteksi asap di ruangan yang sangat luas dan tinggi memakai satu perangkat yang mencakup area besar.",
    cara: "Pemancar mengirim sinar inframerah ke penerima di seberang ruangan. Kalau asap menghalangi sinar sehingga cahaya yang diterima berkurang, alarm menyala.",
    lokasi: "Gudang besar, aula, atrium, pusat perbelanjaan, dan bandara."
  }
];
