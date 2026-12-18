# Changelog

Seluruh perubahan penting pada proyek **Al-wildan website** dicatat di sini mengikuti format [Keep a Changelog](https://keepachangelog.com/id-ID/1.1.0/) dan [Semantic Versioning](https://semver.org/).

## [1.5.0] - 2026-12-19

### Added
- **Halaman Kebijakan Privasi & Ketentuan Layanan**: Menambahkan rute statis `/privasi/` (`src/pages/privasi/index.astro`) dan `/ketentuan/` (`src/pages/ketentuan/index.astro`) berbasis `src/layouts/LegalLayout.astro` sesuai isi resmi `web.alwildan.sch.id`, lengkap dengan tipografi SF Pro dan sinkronisasi Light/Dark Mode.

### Changed
- **Kredit Footer**: Mengubah kredit footer di `src/raw/index.html` dan `src/layouts/LegalLayout.astro` menjadi `Redesigned by Kashka Rasendriya, for the Better.`.

## [1.4.0] - 2026-12-19

### Changed
- **Hero Notched Stroke**: Bingkai Hero notched dengan stroke gradien warna logo AL-WILDAN (tanpa background dark), sinkron Light & Classic Dark Mode.
- **Classic Dark Mode**: Dark mode kembali ke gaya classic graphite (`#121214` / `#18181b`) tanpa pita warna-warni per section.
- **Full-Site Unslop Polish**: Border `1px` seragam, menghapus dot-grid, glassmorphism refleksif, animasi emoji idle, dan label A-B-C komitmen, serta menambahkan `:focus-visible`.
- **i18n 9 Bahasa & Rute Statis**: Perluasan terjemahan 9 bahasa (`ID`, `EN`, `AR` RTL, `ZH`, `KO`, `JA`, `RU`, `FR`, `ES`) + rute statis `/[lang]/` bebas 404.
- **Kaldik, Urutan Section & Scroll**: Default Kaldik otomatis di bulan hari ini; urutan section & sub-section `#experience` disamakan dengan `web.alwildan.sch.id` (8 Pilar sebelum Kurikulum TIC) dengan jarak rapi (`89px`); warna badge teks Jurusan TIC (`MQ`, `AE`, `ME`, `DI`) mengikuti warna ikon; efek smooth scroll & reveal di seluruh elemen (`61` elemen); halaman selalu mulai dari header (`scrollY: 0`).

## [1.3.0] - 2026-12-18

### Changed
- **Hero & FAQ Responsif**: Memperbaiki notch clip-path dan tata letak Hero mobile (`<=640px`), serta responsivitas penuh `#faq` di tablet dan mobile (`overflow: 0`).
- **Animasi Hero & Entrance**: Memperlambat dan menghaluskan koreografi entrance Hero (`cubic-bezier(0.16, 1, 0.3, 1)`, stagger bertahap) dan transisi morph slideshow (`920ms`), serta menambahkan staggered HUD pop-in pada Sehari 3D.
- **Performa Mobile SPMB & 3D Globe**: Menonaktifkan SMIL `<animateMotion>` sparks di mobile/touch, menambahkan RAF coalescing + scroll throttle `110ms` pada `.sj-wires`, dan menurunkan beban GPU 3D Globe di mobile (`antialias: false`, DPR cap `1.2`).
- **UI Sehari di AL-WILDAN (`#journey .sd-stage`)**: Menghapus balok hitam solid pada `.sd-hud` & `.sd-bar` dan merapikan permukaan floating HUD.
- **Sinkronisasi Dark Mode**: Menambahkan sistem pita warna 50% graphite + 50% warna logo AL-WILDAN di `[data-theme="dark"]` agar kaya visual seperti Light Mode.
- **Emoji Tombol Presisi**: Mengatasi override `margin-inline-end` pada `.aw-emoji--step` & `.aw-emoji--cefr` agar tepat di tengah.

### Added
- **Dukungan Multi-Bahasa Penuh (9 Bahasa)**: Menambahkan `public/_astro/i18n.js` untuk ID, EN, AR (RTL otomatis), ZH, KO, JA, RU, FR, dan ES (tersimpan di `localStorage` & `?lang=`).

## [1.2.0] - 2026-12-18

### Changed
- **Hero (`#top`)**: Card notched Hero menggunakan `#1D1D1F` dengan 1 soft glow bersih hanya di bawah image slideshow, jarak antar gambar kiri-tengah-kanan lebih lega (`56px`), kecepatan auto-slideshow `4 detik`, dan animasi transisi *directional morph*.
- **Pendaftaran (`#admissions`)**: Dikembalikan ke background putih (`#ffffff`) dengan highlight teks & CTA **Biru Royal** (`#1d4ed8`).
- **Perjalanan Al-Wildan (`#journey`)**: Background diubah menjadi soft mint-emerald (`#ebf9f3`) menyamai bagian Terdaftar di Cambridge dengan kartu video putih bersih.
- **Jurusan TIC (`.tic-lux`)**: Diperbaiki seluruh bug visualnya (termasuk `.plan-code` menjadi badge ringkas `44px` & kontras teks/ikon) menggunakan wadah soft sky-blue gaya Kalender Akademik (`#e6effe`) dengan kartu `.plan` putih bersih.
- **Kalender Akademik (`#kaldik`)**: `.kd-pin`, `.aw-kaldik-bar`, dan `.kd-view` disejajarkan tepat dengan container `1380px`.
- **Apple Color Emoji & Smooth Hover**: Menambahkan 4 Apple Emoji PNG lokal (`1f9f8.png`, `1f4da.png`, `1f52c.png`, `1f393.png`) di **Naik tingkat TK–SMA** dan `1f4dd.png` di tombol **Daftar Ujian Cambridge**, serta memperhalus seluruh transisi hover (`300ms cubic-bezier(0.22, 1, 0.36, 1)`).
- **Audit `avoid-ai-design` & `astro`**: Menghapus AI tells (`backdrop-blur` refleks, garis atas berwarna pada kartu, shadow glow berwarna, hover lift pada kartu non-interaktif) hingga skor scanner `P0: 0, P1: 0, stack: 1`.

## [1.1.0] - 2026-12-18

### Changed
- **Hero (`#top`)**: Mengubah background luar Hero menjadi putih/terang (`#ffffff`) pada Light Mode (logo notch teks gelap dan tombol panah notch putih dengan hover Biru AL-WILDAN), sementara card notched Hero (`.nubo-hero__stage`) tetap gelap (`#0c1222`) dengan pencahayaan serta aksen warna logo AL-WILDAN (Biru Royal, Hijau Emerald, Oranye Hangat).
- **Komposisi 50% Putih/Basic + 50% Warna Logo AL-WILDAN**:
  - `.qc` Cek Cepat: kartu putih dengan border atas & CTA Biru Royal.
  - `#experience`: pita Sky Blue lembut (`#eef4ff`), 3 kartu Kurikulum TIC berkode warna (Biru/Oranye/Hijau), panel **Jurusan TIC** Deep Royal Navy (`#10244a`), dan panel **Pengakuan Internasional** Emerald lembut (`#ecfdf5`).
  - `#commitment`: pita putih dengan 3 kartu beraksen Hijau/Biru/Oranye.
  - `#journey`: pita theater Deep Emerald (`#0b2e26`) dengan tombol play Oranye.
  - `#spmb`: pita Warm Orange lembut (`#fff7ed`), globe well Deep Navy, serta wire interaktif Biru/Oranye.
  - `#faq`: pita putih dengan tab & pil aktif Biru Royal.
  - `#kaldik`: pita Sky Blue dengan pil aktif Biru & tombol "Ke hari ini" Oranye.
  - `#admissions`: banner bold Royal Blue dengan CTA Oranye.
  - `#career`: pita Emerald lembut dengan CTA Hijau.
  - `#social`: pita putih dengan kartu beraksen Oranye (IG) & Biru (TikTok).
  - `footer.foot`: Deep Navy (`#0e1d3b`) dengan aksen Oranye/Biru.

### Added
- Version control dengan `CHANGELOG.md`, bump versi `package.json` ke `1.1.0`, serta annotated git tag `v1.1.0`.

## [1.0.0] - 2026-12-18

### Added
- Rilis awal **Al-wildan website** berbasis Astro 5 hasil *unslop redesign* dari `https://web.alwildan.sch.id/`.
- Self-hosted `SF Pro` (0 Google Fonts/JetBrains Mono) dengan *tactile surface* ala `kashka-cv`.
- Hero full-viewport (`100svh`), auto-slideshow 5 jenjang, dan floating *frosted-glass pill navbar* saat scroll.
- Default Light Mode ramah mata orang tua, 105 FAQ terfilter akurat (TK 26 / Boarding 29 / Fullday 50), Interactive Flow SPMB + 3D Globe + Simulasi Biaya 2027/2028, Kalender Akademik 12-bulan horizontal *scroll-snap*, sertifikat Cambridge ID438, 3 film pendek, 9 bahasa, floating WA bubble, serta Apple Color Emoji lokal (`public/emoji/`).
