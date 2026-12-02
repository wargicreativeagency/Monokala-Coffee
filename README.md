# Monokala Coffee Biolink

Landing page statis dengan React 19, TypeScript, Vite 8, dan Phosphor Icons. Proyek ini menggunakan Node.js 22.12+ atau 24 LTS.

## Jalankan secara lokal

```sh
npm ci
npm run dev
```

Tautan WhatsApp, Instagram, TikTok, dan Google Maps ada di `src/links.ts`. Untuk menambahkan pesan WhatsApp, tambahkan parameter `?text=` dengan pesan yang sudah dikodekan sebagai URL.

## Build produksi

Isi `SITE_URL` di `.env.local` dengan URL publik halaman (sertakan garis miring penutup jika memakai subdirektori). Vite menggunakannya untuk URL kanonis dan gambar Open Graph.

```sh
npm run build
npm run preview
```

Publikasikan isi `dist/` ke hosting statis. Untuk hosting di subdirektori, sesuaikan `SITE_URL` dan jalankan `npm run build -- --base=/nama-subdirektori/`.
