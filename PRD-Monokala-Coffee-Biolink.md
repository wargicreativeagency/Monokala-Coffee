# PRD UI/UX Design — Website Biolink Monokala Coffee

**Versi:** 1.0\
**Status:** Draft siap masuk tahap desain\
**Jenis produk:** Website biolink / landing page satu halaman\
**Brand:** Monokala Coffee

## 1. Ringkasan Produk

Website biolink Monokala Coffee adalah halaman ringkas yang menjadi pusat akses pelanggan dari Instagram, TikTok, dan media digital lainnya. Pengunjung dapat melihat suasana kafe melalui foto atau video, menghubungi kafe melalui WhatsApp, membuka akun sosial, serta mendapatkan petunjuk lokasi melalui Google Maps.

Halaman mengutamakan pengalaman mobile, waktu muat cepat, identitas visual yang kuat, dan CTA yang mudah ditemukan tanpa membuat pengunjung harus menelusuri banyak halaman.

## 2. Latar Belakang dan Masalah

Pelanggan yang menemukan Monokala Coffee dari media sosial membutuhkan cara cepat untuk melihat suasana, bertanya, dan menemukan lokasi. Tautan yang tersebar di berbagai tempat dapat membuat langkah tersebut terasa tidak praktis. Biolink ini menyatukan kebutuhan tersebut dalam satu URL yang mudah dibagikan.

## 3. Tujuan dan Ukuran Keberhasilan

### Tujuan

- Menjadi halaman tujuan utama dari bio media sosial Monokala Coffee.
- Mengarahkan pengunjung ke WhatsApp, Instagram, TikTok, dan Google Maps.
- Menampilkan suasana Monokala Coffee melalui media visual.
- Membuat akses lokasi jelas dan dapat dibuka langsung di Google Maps.

### Indikator keberhasilan

- Seluruh tombol kontak dan peta dapat diklik dan membuka tujuan yang benar.
- Pengunjung dapat menemukan CTA WhatsApp dan Maps tanpa kebingungan.
- Konten utama tetap nyaman digunakan pada layar ponsel dan desktop.
- Media visual tidak menghalangi akses terhadap informasi atau CTA.

## 4. Pengguna Utama

| Pengguna                                     | Kebutuhan utama                                              | Tindakan yang diharapkan             |
| -------------------------------------------- | ------------------------------------------------------------ | ------------------------------------ |
| Calon pengunjung dari Instagram/TikTok       | Melihat suasana dan memastikan kafe menarik untuk dikunjungi | Memutar/menonton media, membuka Maps |
| Pelanggan yang ingin bertanya                | Menghubungi kafe secara cepat                                | Membuka chat WhatsApp                |
| Pengunjung yang ingin melihat konten terbaru | Membuka profil sosial resmi                                  | Membuka Instagram atau TikTok        |

## 5. Ruang Lingkup

### Termasuk dalam MVP

- Satu halaman biolink responsif.
- Identitas nama dan logo Monokala Coffee.
- Foto atau video suasana kafe.
- Tombol WhatsApp ke **081224686117**.
- Tombol Instagram dan TikTok.
- Bagian lokasi dengan tombol atau kartu peta yang membuka Google Maps.
- Footer ringkas dengan nama brand dan hak cipta.

### Di luar ruang lingkup MVP

- Pemesanan meja atau transaksi online.
- Menu digital lengkap, katalog produk, dan pembayaran.
- Login pengguna, CMS, atau dashboard admin.
- Ulasan pelanggan dan program loyalitas.

## 6. Struktur Halaman dan Konten

Urutan konten dari atas ke bawah:

1. **Header brand** — logo (jika tersedia) dan nama “Monokala Coffee”.
2. **Hero visual** — foto/video suasana kafe, dengan identitas brand yang tetap terbaca.
3. **CTA kontak dan sosial** — WhatsApp, Instagram, dan TikTok.
4. **Lokasi** — judul singkat, alamat (jika sudah tersedia), peta/thumbnail opsional, serta tombol “Buka Google Maps”.
5. **Footer** — “© Monokala Coffee” dan tahun berjalan.

Konten dapat disusun dengan tombol kontak tepat setelah hero supaya akses utama tetap cepat. Pada layar ponsel, seluruh tombol dibuat lebar dan mudah diketuk.

## 7. Persyaratan Fungsional

| ID    | Kebutuhan        | Persyaratan                                                                                                                     |
| ----- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| FR-01 | Identitas brand  | Menampilkan nama Monokala Coffee dan logo jika aset tersedia.                                                                   |
| FR-02 | Media hero       | Menampilkan satu foto atau video utama. Video dapat autoplay dalam keadaan muted, loop, dan playsinline jika browser mendukung. |
| FR-03 | WhatsApp         | Tombol membuka chat ke nomor 081224686117 melalui `https://wa.me/6281224686117`. Pesan awal opsional dan dapat dikonfigurasi.   |
| FR-04 | Instagram        | Tombol membuka profil Instagram resmi Monokala Coffee pada tab atau aplikasi yang sesuai. URL profil harus dapat dikonfigurasi. |
| FR-05 | TikTok           | Tombol membuka profil TikTok resmi Monokala Coffee pada tab atau aplikasi yang sesuai. URL profil harus dapat dikonfigurasi.    |
| FR-06 | Google Maps      | CTA lokasi membuka URL Google Maps resmi menuju pin lokasi kafe. URL lokasi harus dapat dikonfigurasi.                          |
| FR-07 | Tautan eksternal | Tautan dibuka dengan perilaku aman; pada web desktop dapat dibuka di tab baru.                                                  |
| FR-08 | Status interaksi | Tombol memiliki state hover, focus, pressed, dan disabled bila diperlukan.                                                      |

## 8. Alur Pengguna Utama

- Pengunjung membuka biolink dari profil sosial.
- Pengunjung melihat nama brand dan media suasana.
- Pengunjung memilih kebutuhan: chat WhatsApp, melihat Instagram/TikTok, atau membuka Maps.
- Browser membuka aplikasi atau halaman tujuan yang relevan.

Aksi utama yang disarankan: **Buka Google Maps** untuk pengunjung yang siap datang dan **Chat WhatsApp** untuk pengunjung yang masih membutuhkan informasi.

## 9. Arahan UI/UX

### Gaya visual

- Kesan: hangat, nyaman, modern, dan berkarakter coffee shop.
- Komposisi sederhana dengan hierarki jelas dan ruang kosong cukup.
- Gunakan foto/video asli Monokala Coffee sebagai aset utama agar halaman terasa autentik.
- Hindari menumpuk ornamen atau teks di atas media yang mengurangi keterbacaan.

### Warna brand

| Peran               | Warna     | Penggunaan                             |
| ------------------- | --------- | -------------------------------------- |
| Primary             | `#243A52` | Tombol utama, heading, elemen navigasi |
| Base                | `#FFFCFB` | Latar utama dan area konten            |
| Tertiary olive      | `#626F47` | Aksen, label, atau elemen pendukung    |
| Tertiary terracotta | `#CA7842` | Aksen hangat dan sorotan sekunder      |

Catatan: nilai terracotta yang diberikan tertulis dua kali (`#ca7842#ca7842`); dokumen ini memakai satu nilai `#CA7842`.

### Tipografi dan komponen

- Gunakan sans-serif yang mudah dibaca untuk seluruh informasi fungsional.
- Nama brand dapat memakai display font yang sesuai dengan identitas Monokala, selama tetap terbaca.
- Tombol memiliki label teks yang jelas; jangan mengandalkan ikon saja.
- Ikon sosial dan WhatsApp berfungsi sebagai pendamping label, bukan pengganti label.
- Radius sudut dan bayangan digunakan secukupnya agar halaman tetap ringan.

## 10. Perilaku Media Autoplay

- Jika hero berupa video, gunakan `muted`, `autoplay`, `loop`, dan `playsinline`.
- Tampilkan poster/fallback image sebelum video siap.
- Jangan memulai audio secara otomatis.
- Sediakan kontrol play/pause yang mudah dijangkau jika video menjadi konten utama.
- Hormati preferensi `prefers-reduced-motion`; pada kondisi tersebut gunakan gambar poster atau video yang tidak bergerak otomatis.
- Jika video gagal dimuat atau autoplay diblokir browser, halaman tetap menampilkan gambar poster.

## 11. Responsif dan Aksesibilitas

- Terapkan pendekatan mobile-first; dukung lebar layar mulai 320 px hingga desktop.
- Tombol utama memiliki area sentuh yang nyaman, dengan tinggi target sekitar 44 px atau lebih.
- Teks utama dan tombol harus memiliki kontras memadai terhadap latar.
- Semua aksi dapat dijalankan dengan keyboard; fokus keyboard terlihat jelas.
- Gunakan teks alternatif untuk foto informatif; media dekoratif dapat memakai alt kosong.
- Berikan label aksesibel pada ikon, tombol peta, dan kontrol video.
- Jangan menyampaikan informasi penting hanya melalui warna.

## 12. Kebutuhan Teknis dan Nonfungsional

- Halaman harus cepat dimuat pada koneksi seluler; kompres gambar dan sediakan ukuran responsif.
- Gunakan format video web yang didukung browser umum dan poster image berukuran ringan.
- Struktur HTML semantik, metadata title/description, favicon, dan Open Graph untuk pratinjau tautan.
- Tautan eksternal menggunakan pengaturan keamanan yang sesuai saat membuka tab baru.
- Pastikan layout tidak bergeser drastis saat media dimuat dengan menetapkan rasio/aspek media.
- Hindari meminta izin lokasi pengguna; navigasi dilakukan melalui tautan Google Maps.
- Analytics klik CTA dapat ditambahkan bila akun analitik tersedia dan kebijakan privasi sudah ditetapkan.

## 13. Kriteria Penerimaan

- Nama Monokala Coffee tampil jelas pada tampilan mobile dan desktop.
- Foto/video hero tampil dengan crop yang baik dan tidak menutupi konten penting.
- Video, bila digunakan, tidak mengeluarkan audio otomatis dan fallback poster tampil jika video tidak tersedia.
- Tombol WhatsApp membuka chat ke nomor **+62 812-2468-6117**.
- Tombol Instagram dan TikTok membuka URL profil resmi yang telah dikonfirmasi.
- Tombol lokasi membuka pin Monokala Coffee di Google Maps, bukan hanya halaman pencarian umum.
- CTA dapat digunakan dengan keyboard dan memiliki focus state yang terlihat.
- Tidak ada elemen yang terpotong atau menyebabkan scroll horizontal pada viewport ponsel.
- Warna yang dipakai mengikuti token brand pada bagian 9.

## 14. Konten/Aset yang Perlu Dilengkapi

1. Logo Monokala Coffee (format SVG/PNG transparan bila tersedia).
2. URL profil Instagram resmi.
3. URL profil TikTok resmi.
4. URL share Google Maps yang mengarah tepat ke pin kafe.
5. Alamat tertulis untuk ditampilkan pada bagian lokasi (opsional tetapi disarankan).
6. Foto atau video hero pilihan; idealnya video vertikal 9:16 atau media yang aman dicrop untuk mobile dan desktop.
7. Pesan pembuka WhatsApp (opsional).

## 15. Catatan Implementasi Tautan

- WhatsApp: `https://wa.me/6281224686117`
- Instagram: `[https://www.instagram.com/monokalacoffee/]`
- TikTok: `[https://www.tiktok.com/@monokalacoffe]`
- Google Maps: `[https://maps.app.goo.gl/ToxTvUMyXaXxFcjn9]`

Tautan Google Maps yang final sebaiknya memakai URL share dari pin bisnis Monokala Coffee agar pengunjung langsung diarahkan ke lokasi yang tepat.
