# Al-wildan website

Repositori ini berisi proyek redesign dan rekonstruksi halaman utama **AL-WILDAN Islamic School** (`https://web.alwildan.sch.id/`) menggunakan **Astro 5**, dengan tujuan utama membersihkan website dari pola **AI-SLOP** serta menghadirkan tampilan yang tenang, terstruktur, cepat, dan nyaman dibaca oleh orang tua calon siswa.

---

## Perbandingan Before vs After

| Aspek | Before (Website Asli) | After (Unslop Redesign) |
| :--- | :--- | :--- |
| **Animasi & Visual Slop** | 79 `@keyframes` berlebihan, gradien pelangi, efek glow/aura, pulse-dot terus-menerus, dan border mencolok. | Seluruh visual slop dihapus; diganti dengan micro-animation halus dan *scroll-reveal* *reversible* yang tenang. |
| **Tipografi & Sistem Desain** | Campuran font eksternal (Google Fonts / JetBrains Mono) dan gaya kartu tidak seragam. | Strict self-hosted **SF Pro** (0 Google Fonts/JetBrains Mono) dengan *tactile surface* ala `kashka-cv`. |
| **Hero & Navbar** | Hero standar dengan navbar kurang seimbang dan elemen teks berlebih. | Hero full-viewport (`100svh`) dengan background luar putih (`#ffffff`) pada Light Mode dan card notched Hero tetap gelap (`#0c1222`) beraksen warna logo AL-WILDAN, navbar seimbang (3 kiri · logo tengah · 3 kanan), auto-slideshow 5 jenjang yang diperbesar, serta floating *frosted-glass pill navbar* saat scroll. |
| **Tema & Kenyamanan Mata** | Kontras dan warna kurang konsisten untuk pembacaan jangka panjang. | Default **Light Mode** dengan komposisi **50% putih/basic + 50% warna logo AL-WILDAN** (Biru Royal, Hijau Emerald, Oranye Hangat, dan Deep Navy) yang hidup, ramah mata orang tua, serta seluruh komponen/ikon teroptimalisasi. |
| **Konten, Fitur & Detail** | Nomor urut section (`01 /`..`06 /`) kaku, angka follower belum sinkron, dan ikon/emoji standar. | Seluruh fitur asli **100% terjaga**: 105 FAQ terfilter akurat (TK 26 / Boarding 29 / Fullday 50), Interactive Flow SPMB + 3D Globe + Simulasi Biaya 2027/2028, Kalender Akademik 12-bulan horizontal *scroll-snap* + tombol **"Ke hari ini"**, sertifikat Cambridge ID438, 3 film pendek, 9 bahasa, dan floating WA bubble. Nomor urut section dihapus, follower resmi tersinkronisasi (IG `120,9 rb`, TikTok `42,8 rb`), serta emoji gaya iPhone (`Apple Color Emoji` lokal di `public/emoji/`) dengan micro-animation. |
| **Responsivitas** | Terdapat beberapa pergeseran tata letak pada layar sempit. | Terverifikasi **0 overflow horizontal** di Desktop (`1708×962`), Tablet (`820×1180`), dan Mobile (`390×844`). |

---

## Cara Menjalankan Lokal

Pastikan **Node.js** dan **npm** sudah terpasang di perangkat Anda.

```bash
# 1. Install dependencies
npm install

# 2. Jalankan server development lokal
npm run dev

# 3. Build untuk produksi
npm run build

# 4. Jalankan verifikasi/tes otomatis
npm test
```

## Tautan

- **Live Deployment (Vercel):** [https://k-alwildan.vercel.app](https://k-alwildan.vercel.app)
- **Website Referensi:** [https://web.alwildan.sch.id/](https://web.alwildan.sch.id/)
