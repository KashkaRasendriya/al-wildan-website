import assert from 'node:assert/strict';
import fs from 'node:fs/promises';

const REF_HTML = 'C:\\Users\\K\\Documents\\Obsidian Vault\\Al-Wildan\\references\\index.html';
const OUT_HTML = 'C:\\Users\\K\\Downloads\\Project\\Al-Wildan-Recreate\\src\\raw\\index.html';

let html = await fs.readFile(REF_HTML, 'utf8');

// 1. Default dark theme on root <html>
assert.ok(html.includes('<html lang="id" dir="ltr">'), 'Expected <html lang="id" dir="ltr">');
html = html.replace('<html lang="id" dir="ltr">', '<html lang="id" dir="ltr" data-theme="dark">');

// 2. Replace Google Font Inter with self-hosted SF Pro (Strict SF Pro only, zero external fonts)
const oldFont = 'https://fonts.googleapis.com/css2?family=Inter:wght@400..800&amp;display=swap';
assert.ok(html.includes(oldFont), 'Expected Inter font stylesheet link');
html = html.replace(oldFont, '/fonts/sf-pro.css');
html = html.replace(/<link[^>]*fonts\.googleapis\.com[^>]*>/g, '');
html = html.replace(/<link[^>]*fonts\.gstatic\.com[^>]*>/g, '');
html = html.replace(/\s+https:\/\/fonts\.googleapis\.com/g, '');
html = html.replace(/\s+https:\/\/fonts\.gstatic\.com/g, '');

// 3. Inject redesign.css right after Home.LnxbxLID.css
const cssLink = '<link rel="stylesheet" href="/_astro/Home.LnxbxLID.css">';
assert.ok(html.includes(cssLink), 'Expected Home.LnxbxLID.css link');
html = html.replace(cssLink, `${cssLink}<link rel="stylesheet" href="/_astro/redesign.css">`);

// 4. Extract original lang dropdown & theme button from original <header class="top">
const headerStart = html.indexOf('<header class="top">');
const headerEnd = html.indexOf('</header>', headerStart);
assert.ok(headerStart !== -1 && headerEnd !== -1, 'Expected <header class="top">...</header>');
const origHeader = html.slice(headerStart, headerEnd + '</header>'.length);

const langStart = origHeader.indexOf('<div class="lang" data-lang>');
const themeStart = origHeader.indexOf('<button class="top-cell theme"');
const ctaStart = origHeader.indexOf('<a class="top-cta');
assert.ok(langStart !== -1 && themeStart !== -1 && ctaStart !== -1, 'Expected lang, theme, and cta inside original header');

const origLangBlock = origHeader.slice(langStart, themeStart);
const origThemeBtn = origHeader.slice(themeStart, ctaStart);

// 5. Build 99% OpenBotRun-identical floating pill navbar (hidden at y=0, appears on hero scroll)
const openBotRunHeader = `<header class="top landing-header" data-aw-ob-nav data-visible="false" data-stuck="true"><div class="site-header-brand"><a class="landing-brand top-logo" href="#top" aria-label="AL-WILDAN ISLAMIC SCHOOL — beranda"><img class="landing-brand-logo" src="/logo.png" alt="AL-WILDAN" width="28" height="28"><span>AL-WILDAN</span></a></div><nav class="site-nav top-nav" aria-label="Navigasi utama" data-aw-site-nav><div class="site-nav-track"><span class="site-nav-pill" data-aw-nav-pill aria-hidden="true"></span><ul class="site-nav-list"><li class="site-nav-item"><a class="site-nav-trigger site-nav-link" href="#commitment">Komitmen</a></li><li class="site-nav-item"><a class="site-nav-trigger site-nav-link" href="#experience">Kurikulum</a></li><li class="site-nav-item"><a class="site-nav-trigger site-nav-link" href="#journey">Kehidupan</a></li><li class="site-nav-item"><a class="site-nav-trigger site-nav-link" href="#spmb">SPMB</a></li><li class="site-nav-item"><a class="site-nav-trigger site-nav-link" href="#kaldik">Kaldik</a></li><li class="site-nav-item"><a class="site-nav-trigger site-nav-link" href="#faq">FAQ</a></li></ul></div></nav><div class="site-header-actions">${origLangBlock}${origThemeBtn}<a class="landing-button-glass top-cta" data-umami-event="daftar-header" href="#spmb">Daftar SPMB</a><button class="aw-menu-btn" type="button" data-aw-menu-open aria-label="Buka menu navigasi" aria-expanded="false" aria-controls="aw-mobile-drawer"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="6" x2="20" y2="6"></line><line x1="4" y1="12" x2="20" y2="12"></line><line x1="4" y1="18" x2="20" y2="18"></line></svg></button></div></header>`;

const mobileDrawer = `<div class="aw-drawer-backdrop" data-aw-drawer-backdrop data-open="false"></div><aside class="aw-drawer" id="aw-mobile-drawer" data-aw-drawer data-open="false" aria-hidden="true" aria-label="Navigasi utama mobile"><div class="aw-drawer-head"><span class="aw-drawer-brand"><img src="/logo.png" alt="AL-WILDAN" width="28" height="28">AL-WILDAN</span><button class="aw-drawer-close" type="button" data-aw-menu-close aria-label="Tutup menu navigasi"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg></button></div><nav class="aw-drawer-nav" aria-label="Menu mobile"><a href="#top">Beranda</a><a href="#commitment">Komitmen &amp; Nilai</a><a href="#experience">Kurikulum TIC &amp; Cambridge</a><a href="#journey">Kehidupan Siswa</a><a href="#spmb">SPMB &amp; Simulasi Biaya</a><a href="#kaldik">Kalender Akademik</a><a href="#faq">FAQ (105 Pertanyaan)</a><a href="https://event.alwildan.sch.id/" target="_blank" rel="noopener">Acara</a><a href="https://cefr.alwildan.sch.id/" target="_blank" rel="noopener">Ujian Cambridge</a><a href="#career">Karier</a></nav><div class="aw-drawer-foot"><a class="aw-drawer-cta" href="#spmb">Daftar SPMB 2027/2028</a></div></aside>`;

html = html.slice(0, headerStart) + openBotRunHeader + mobileDrawer + html.slice(headerEnd + '</header>'.length);

// 6. Replace Hero section with EXACT NuboBot / Siteglade notched frame adapted for AL-WILDAN
const heroStart = html.indexOf('<section class="hero" id="top"');
const heroEnd = html.indexOf('</section><div class="frame">', heroStart);
assert.ok(heroStart !== -1 && heroEnd !== -1, 'Expected Hero section');

const nubobotSchoolHero = `<section class="hero nubo-hero" id="top" data-stack="0" aria-labelledby="hero-title">
  <div class="nubo-hero__frame" data-aw-nubo-frame style="--nubo-hero-glow:#5B9BFF">
    <a class="sgm-logo" href="#top" aria-label="AL-WILDAN ISLAMIC SCHOOL">
      <img src="/logo.png" alt="Logo AL-WILDAN" width="32" height="32">
      <span>AL-WILDAN</span>
    </a>
    <div class="nubo-hero__stage" data-aw-nubo-stage>
      <div class="sgm-header sgm-header--frame">
        <div class="sgm-header-bar">
          <button class="sgm-menu-toggle" type="button" data-aw-menu-open-hero aria-label="Buka menu navigasi">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16"></path><path d="M4 18h16"></path><path d="M4 6h16"></path></svg>
          </button>
          <nav class="sgm-nav" aria-label="Navigasi hero">
            <div class="sgm-nav-side sgm-nav-side--start">
              <a class="sgm-nav-trigger" data-current="true" href="#commitment">Komitmen</a>
              <a class="sgm-nav-trigger" href="#experience">Kurikulum</a>
              <a class="sgm-nav-trigger" href="#journey">Kehidupan</a>
            </div>
            <div class="sgm-nav-side sgm-nav-side--end">
              <a class="sgm-nav-trigger" href="#spmb">SPMB</a>
              <a class="sgm-nav-trigger" href="#kaldik">Kaldik</a>
            </div>
          </nav>
          <div class="sgm-header-actions">
            <a class="sgm-round" href="#faq" aria-label="FAQ 105 Pertanyaan" title="FAQ">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><path d="M12 17h.01"></path></svg>
            </a>
            <a class="sgm-cta" data-umami-event="hero-top-cta" href="#spmb">
              <span class="sgm-cta-label">Daftar SPMB</span>
              <span class="sgm-cta-icon" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h10v10"></path><path d="M7 17 17 7"></path></svg>
              </span>
            </a>
          </div>
        </div>
      </div>

      <div class="aw-nubo-body">
        <div class="aw-nubo-head">
          <p class="aw-nubo-eyebrow">Sekolah Islam Internasional Bermanhaj Salaf · Cambridge ID438</p>
          <h1 class="aw-nubo-title" id="hero-title">AL-WILDAN</h1>
        </div>

        <div class="aw-nubo-carousel">
          <button class="aw-nubo-card aw-nubo-card--side" type="button" data-aw-slot="left" aria-label="Lihat program sebelumnya">
            <img src="/media/524586eb3565-1280.webp" alt="Akreditasi Internasional" width="480" height="360">
            <span class="aw-nubo-card-tag">Akreditasi</span>
          </button>
          <div class="aw-nubo-card aw-nubo-card--center" data-aw-slot="center">
            <img src="/media/ed400cf10da6-960.webp" alt="PG &amp; TK AL-WILDAN" width="720" height="450">
            <span class="aw-nubo-card-tag">PG · TK A · TK B</span>
          </div>
          <button class="aw-nubo-card aw-nubo-card--side" type="button" data-aw-slot="right" aria-label="Lihat program berikutnya">
            <img src="/media/78788cdaee66-960.webp" alt="SD Fullday Kurikulum TIC" width="480" height="360">
            <span class="aw-nubo-card-tag">SD · Kelas 1–6</span>
          </button>
        </div>

        <div class="aw-nubo-bottom">
          <div class="aw-nubo-copy">
            <p>Cerdaskan anak dengan Al-Qur&#39;an, muliakan anak dengan ilmu. Menumbuhkan iman, menginspirasi pikiran, dan membentuk generasi masa depan di 28 kampus Fullday &amp; Boarding.</p>
            <div class="aw-nubo-actions">
              <a class="aw-nubo-cta" data-umami-event="hero-utama" href="#spmb">Daftar SPMB 2027/2028</a>
              <a class="aw-nubo-icon-btn" href="#experience" aria-label="Jelajahi Kurikulum" title="Kurikulum TIC">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"></path></svg>
              </a>
              <a class="aw-nubo-icon-btn" href="https://www.instagram.com/alwildan_islamicschool/" target="_blank" rel="noopener" aria-label="Instagram AL-WILDAN" title="Instagram">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a class="aw-nubo-icon-btn" href="https://cefr.alwildan.sch.id/" target="_blank" rel="noopener" aria-label="Ujian Cambridge CEFR" title="Cambridge CEFR">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg>
              </a>
            </div>
          </div>
          <div class="aw-nubo-caption">
            <span class="aw-nubo-counter" data-aw-nubo-counter>01 / 05</span>
            <strong data-aw-nubo-title>PG &amp; TK AL-WILDAN</strong>
            <p data-aw-nubo-desc>Fondasi iman, adab Islami, tahfizh bertahap, serta phonics &amp; numerasi dalam kelas kecil penuh perhatian.</p>
          </div>
        </div>
      </div>
    </div>

    <button class="nubo-hero__turn nubo-hero__turn--previous" type="button" data-aw-nubo-prev aria-label="Program sebelumnya">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"></path></svg>
    </button>
    <button class="nubo-hero__turn nubo-hero__turn--next" type="button" data-aw-nubo-next aria-label="Program berikutnya">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"></path></svg>
    </button>
    <a class="nubo-hero__down" href="#commitment" aria-label="Gulir ke bagian berikutnya">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M19 12l-7 7-7-7"></path></svg>
    </a>
  </div>
</section>`;

html = html.slice(0, heroStart) + nubobotSchoolHero + html.slice(heroEnd + '</section>'.length);

// 7. Reorder sections inside <div class="frame"> to logical school website flow (per Ms.Designcritics):
//    Hero -> Cek Cepat (.qc) -> 01 Komitmen (#commitment) -> 02 Kurikulum TIC & Cambridge + 8 Pilar (#experience)
//    -> 03 Kehidupan Siswa (#journey) -> 04 SPMB (#spmb) -> 05 Kaldik (#kaldik) -> 06 FAQ (#faq)
//    -> 07 Final CTA (#admissions) -> Karier (#career) -> Social (#social) -> Footer
function extractSection(src, startMarker, endMarker) {
  const s = src.indexOf(startMarker);
  const e = src.indexOf(endMarker, s);
  assert.ok(s !== -1 && e !== -1, `Expected block ${startMarker} .. ${endMarker}`);
  return src.slice(s, e);
}

const exMarker = '<section id="experience"';
const cmMarker = '<section id="commitment"';
const jnMarker = '<section id="journey"';
const spmbMarker = '<section class="sj" id="spmb"';
const faqMarker = '<section class="fq" id="faq"';
const kdMarker = '<section class="kd" id="kaldik"';
const adMarker = '<section class="final" id="admissions"';

const exStart = html.indexOf(exMarker);
const adStart = html.indexOf(adMarker);
assert.ok(exStart !== -1 && adStart !== -1, 'Expected #experience through #admissions');

let experienceSec = extractSection(html, exMarker, cmMarker);
let commitmentSec = extractSection(html, cmMarker, jnMarker);
let journeySec = extractSection(html, jnMarker, spmbMarker);
let spmbSec = extractSection(html, spmbMarker, faqMarker);
let faqSec = extractSection(html, faqMarker, kdMarker);
let kaldikSec = extractSection(html, kdMarker, adMarker);

// Inside #experience, move .tic + .trust BEFORE .cells so parents see Curriculum & Cambridge before 8 Pillars
const cellsIdx = experienceSec.indexOf('<div class="cells">');
const ticIdx = experienceSec.indexOf('<div class="tic" data-tic>');
const exCloseIdx = experienceSec.lastIndexOf('</section>');
if (cellsIdx !== -1 && ticIdx !== -1 && exCloseIdx !== -1 && cellsIdx < ticIdx) {
  const beforeCells = experienceSec.slice(0, cellsIdx);
  const cellsBlock = experienceSec.slice(cellsIdx, ticIdx);
  const ticAndTrustBlock = experienceSec.slice(ticIdx, exCloseIdx);
  const pillsHeader = `<div class="aw-pillars-head"><p class="mono tic-eyebrow"><i></i>8 Pilar Pengalaman Belajar</p><h3>Lingkungan belajar yang <em>terarah dan menenangkan.</em></h3></div>`;
  experienceSec = beforeCells + ticAndTrustBlock + pillsHeader + cellsBlock + '</section>';
}

// Update section numbering labels cleanly to match 01..06 structure
spmbSec = spmbSec.replace('<span>04 / Perjalanan Pendaftaran</span>', '<span>04 / SPMB &amp; Simulasi Biaya</span>');

// Inject Kaldik 12-month horizontal timeline toolbar with "Ke hari ini" quick jump button inside #kaldik before .kd-app
const kdAppIdx = kaldikSec.indexOf('<div class="kd-app"');
assert.ok(kdAppIdx !== -1, 'Expected .kd-app inside #kaldik');
const kaldikToolbar = `<div class="aw-kaldik-bar"><div class="aw-kaldik-pills" data-aw-kaldik-pills aria-label="Navigasi 12 bulan Kaldik"></div><div class="aw-kaldik-controls"><button type="button" class="aw-kaldik-nav-btn" data-aw-kaldik-prev aria-label="Geser ke bulan sebelumnya"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"></path></svg></button><button type="button" class="aw-kaldik-nav-btn" data-aw-kaldik-next aria-label="Geser ke bulan berikutnya"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"></path></svg></button><button type="button" class="aw-kaldik-today" data-aw-kaldik-today><span class="aw-today-dot" aria-hidden="true"></span><span>Ke hari ini</span></button></div></div>`;
kaldikSec = kaldikSec.slice(0, kdAppIdx) + kaldikToolbar + kaldikSec.slice(kdAppIdx);

// Reassemble sections matching 01 Experience -> 02 Commitment -> 03 Journey -> 04 SPMB -> 05 FAQ -> 06 Kaldik
html = html.slice(0, exStart) + experienceSec + commitmentSec + journeySec + spmbSec + faqSec + kaldikSec + html.slice(adStart);

// 8. Remove ellipsis from FAQ search placeholder
assert.ok(html.includes('placeholder="Cari pertanyaan…"'), 'Expected FAQ search placeholder');
html = html.replace('placeholder="Cari pertanyaan…"', 'placeholder="Cari pertanyaan"');

// 9. Inject Bottom-Right Floating WhatsApp Button + Auto-Dismiss Small Bubble + redesign.js
const floatingWa = `<div class="aw-wa-float" data-aw-wa-float data-bubble="hidden"><div class="aw-wa-bubble" role="status" aria-live="polite"><strong>Layanan Informasi &amp; Pendaftaran</strong><span>Kami siap membantu · 0821 1010 6400</span></div><a class="aw-wa-btn" data-umami-event="whatsapp" href="https://wa.me/6282110106400?text=Assalamu'alaikum%2C%20saya%20ingin%20bertanya%20tentang%20AL-WILDAN%20ISLAMIC%20SCHOOL." target="_blank" rel="noopener" aria-label="Chat WhatsApp AL-WILDAN: 0821 1010 6400"><svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true"><path fill="#fff" d="M16 3.2A12.7 12.7 0 0 0 5.1 22.4L3.3 28.8l6.6-1.7A12.7 12.7 0 1 0 16 3.2Z"></path><path fill="#25D366" d="M16 5.3a10.6 10.6 0 0 0-9 16.3l.3.4-1.1 4 4.1-1.1.4.2A10.6 10.6 0 1 0 16 5.3Z"></path><path fill="#fff" d="M12.3 10c-.3-.6-.5-.6-.8-.6h-.7c-.2 0-.6.1-.9.4-.3.4-1.2 1.2-1.2 2.9s1.2 3.3 1.4 3.6c.2.2 2.4 3.8 5.9 5.2 2.9 1.1 3.5.9 4.1.9.6-.1 2-.8 2.3-1.6.3-.8.3-1.5.2-1.6l-.6-.4-2.4-1.2c-.3-.1-.6-.2-.8.2l-1.1 1.4c-.2.2-.4.3-.8.1-.3-.2-1.5-.5-2.8-1.7-1-.9-1.7-2-1.9-2.4-.2-.3 0-.5.1-.7l.6-.7.4-.6c.1-.2 0-.5 0-.6L12.3 10Z"></path></svg></a></div>`;

assert.ok(html.includes('</body>'), 'Expected </body>');
html = html.replace('</body>', `${floatingWa}<script type="module" src="/_astro/redesign.js"></script></body>`);

await fs.writeFile(OUT_HTML, html, 'utf8');
console.log('Successfully generated v3 redesigned src/raw/index.html (NuboBot notched hero + scroll-triggered OpenBotRun navbar + logical school flow).');
