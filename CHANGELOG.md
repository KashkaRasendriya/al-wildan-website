# Changelog

All notable changes to the **AL-WILDAN Website Redesign** project are documented in this file.

## [1.0.0] - 2026-12-20

### Added
- **Official Launch Release**: Complete modern redesign of AL-WILDAN Islamic School website built with Astro 5 (`/` plus 8 localized redirect routes `/en/`, `/ar/`, `/zh/`, `/ko/`, `/ja/`, `/ru/`, `/fr/`, `/es/` and static legal pages `/privasi/` & `/ketentuan/`).
- **Default Dark Mode & Light Mode Switcher**: Neutral classic graphite dark theme (`#121214` / `#18181b` / `#19191c`) by default with smooth switching to a 50/50 brand Light Mode palette.
- **NuboBot Notched Hero & 3-Card Slideshow**: Gradient stroke frame matching the AL-WILDAN logo palette, staggered entrance, radial glow, and interactive slideshow.
- **9-Language Client-Side i18n**: Full-site translation across ID, EN, AR (auto-RTL), ZH, KO, JA, RU, FR, and ES powered by `MutationObserver` and pattern translators (`Intl.RelativeTimeFormat`, dates, tuition fees, and school levels) covering `#spmb`, `#journey`, `#kaldik`, `#social`, `#career`, `#qc-bar`, and `#faq`.
- **Interactive School Features**:
  - 2027/2028 SPMB tuition fee simulator & campus finder.
  - 2026/2027 12-month academic calendar (`#kaldik`) centered on today without scroll jump.
  - 105 categorized FAQs (TK 26, Boarding 29, Fullday 50).
  - 7-blade click-to-open camera aperture lens on `#career` revealing open positions.
  - Three.js 3D `sehari-scene` & `campus-globe`, Cambridge ID438 modal, and 3 short films.
- **Automatic Cache-Busting & Cache Headers**: Build-time SHA-256 `?v=<8-hex>` query hashing on all `/_astro/*` and `/fonts/sf-pro.css` assets, paired with `vercel.json` `must-revalidate` rules for HTML routes and `immutable` caching for versioned assets.
