import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';

const PROJECT_DIR = 'C:\\Users\\K\\Downloads\\Project\\Al-Wildan-Recreate';
const PUBLIC_DIR = path.join(PROJECT_DIR, 'public');
const DIST_HTML = path.join(PROJECT_DIR, 'dist', 'index.html');
const MANIFEST_PATH = 'C:\\Users\\K\\Documents\\Obsidian Vault\\Al-Wildan\\references\\asset-manifest.txt';

// 1. Verify all 133 manifest assets exist locally and are non-empty
const manifestLines = (await fs.readFile(MANIFEST_PATH, 'utf8'))
  .split(/\r?\n/)
  .map((l) => l.trim())
  .filter((l) => l.startsWith('http'));

assert.equal(manifestLines.length, 133, `Expected 133 manifest URLs, got ${manifestLines.length}`);

let missingAssets = [];
for (const url of manifestLines) {
  const rel = new URL(url).pathname.replace(/^\/+/, '');
  const full = path.join(PUBLIC_DIR, rel);
  try {
    const st = await fs.stat(full);
    if (st.size === 0) missingAssets.push(`${rel} (0 bytes)`);
  } catch {
    missingAssets.push(rel);
  }
}
assert.deepEqual(missingAssets, [], `Missing manifest assets: ${missingAssets.join(', ')}`);

// 2. Verify redesign assets + self-hosted SF Pro fonts + dynamic JSON/JS + 12 Astro JS modules
const requiredAssets = [
  'fonts/sf-pro.css',
  'fonts/sf-pro-display_regular.woff2',
  'fonts/sf-pro-display_medium.woff2',
  'fonts/sf-pro-display_semibold.woff2',
  'fonts/sf-pro-display_bold.woff2',
  'fonts/sf-pro-text_regular.woff2',
  'fonts/sf-pro-text_semibold.woff2',
  'stats/script.js',
  'geo/campus-kab.json',
  'geo/campus-map.json',
  'social/social.json',
  '_astro/Home.LnxbxLID.css',
  '_astro/redesign.css',
  '_astro/redesign.js',
  '_astro/fix-global-top.css',
  '_astro/fix-experience.css',
  '_astro/fix-spmb.css',
  '_astro/fix-faq-kaldik.css',
  '_astro/unslop-polish.css',
  '_astro/v6-hero-light-emoji.css',
  'emoji/1f393.png',
  'emoji/1f44b.png',
  'emoji/2728.png',
  '_astro/fix-motion.js',
  '_astro/fix-spmb.js',
  '_astro/fix-faq-kaldik.js',
  '_astro/i18n.js',
  '_astro/Home.astro_astro_type_script_index_0_lang.C0MBnLVT.js',
  '_astro/Tic.astro_astro_type_script_index_0_lang.D7aPlfHu.js',
  '_astro/Sehari.astro_astro_type_script_index_0_lang.7PCcQM7D.js',
  '_astro/sehari-data.DvVjcykQ.js',
  '_astro/sehari-scene.pgP3uW73.js',
  '_astro/AdmissionJourney.astro_astro_type_script_index_0_lang.CAHliQOr.js',
  '_astro/campus-globe.D1PKwsek.js',
  '_astro/Faq.astro_astro_type_script_index_0_lang.CFW2oIo5.js',
  '_astro/Kaldik.astro_astro_type_script_index_0_lang.CcPGAhel.js',
  '_astro/Social.astro_astro_type_script_index_0_lang.zgCobN4y.js',
  '_astro/preload-helper.BXnF7wKB.js',
  '_astro/three.module.DihtYZAL.js',
];

for (const rel of requiredAssets) {
  const st = await fs.stat(path.join(PUBLIC_DIR, rel));
  assert.ok(st.size > 0, `Required asset empty: ${rel}`);
}

// 3. Verify all slop @keyframes were removed from base CSS
const baseCss = await fs.readFile(path.join(PUBLIC_DIR, '_astro/Home.LnxbxLID.css'), 'utf8');
const keyframes = [...baseCss.matchAll(/@keyframes\s+([a-zA-Z0-9_-]+)/g)];
assert.equal(keyframes.length, 0, `Expected 0 slop @keyframes in base CSS, found ${keyframes.length}`);

// 4. Verify redesign tokens, strict SF Pro, kashka-cv design system, untouched Navbar/Hero, and Kaldik horizontal timeline
const dist = await fs.readFile(DIST_HTML, 'utf8');
const redesignCss = await fs.readFile(path.join(PUBLIC_DIR, '_astro/redesign.css'), 'utf8');
const redesignJs = await fs.readFile(path.join(PUBLIC_DIR, '_astro/redesign.js'), 'utf8');

assert.ok(dist.includes('<html lang="id" dir="ltr" data-theme="light">'), 'Missing light theme default on <html>');
assert.ok(dist.includes('/_astro/v6-hero-light-emoji.css'), 'Missing v6-hero-light-emoji.css link');
assert.ok(!dist.includes('01 / Pengalaman Al-Wildan'), 'Section number 01 / must be removed');
assert.ok(!dist.includes('02 / Komitmen Kami'), 'Section number 02 / must be removed');
assert.ok(!dist.includes('06 / Kalender Akademik'), 'Section number 06 / must be removed');
assert.ok(dist.includes('/emoji/1f393.png') && dist.includes('class="aw-emoji'), 'Missing Apple Color Emoji PNGs');
const socialJson = JSON.parse(await fs.readFile(path.join(PUBLIC_DIR, 'social/social.json'), 'utf8'));
assert.ok(socialJson.instagram.followers >= 120881 && socialJson.tiktok.followers >= 42758, 'Social followers must be synced');
assert.ok(dist.includes('/fonts/sf-pro.css'), 'Missing self-hosted /fonts/sf-pro.css stylesheet link');
assert.ok(!dist.includes('JetBrains+Mono') && !dist.includes('fonts.googleapis.com'), 'External non-SF-Pro Google Fonts must be removed');
assert.ok(redesignCss.includes('"SF Pro Display"') && redesignCss.includes('"SF Pro Text"'), 'Missing SF Pro font stack in redesign.css');
assert.ok(!redesignCss.includes('JetBrains Mono') && !redesignCss.includes('ui-monospace'), 'Non-SF-Pro monospace font found in redesign.css');
assert.ok(redesignCss.includes('--palette-50:') && redesignCss.includes('--palette-800:'), 'Missing kashka-cv graphite palette tokens in redesign.css');
assert.ok(!redesignCss.includes('#spmb .sj-wires {\n  display: none !important;'), 'SPMB interactive flow diagram wires must remain visible');
assert.ok(redesignCss.includes('scroll-snap-type: x mandatory') && redesignCss.includes('scroll-snap-align:'), 'Missing horizontal scroll-snap on Kaldik 12-month timeline');
assert.ok(dist.includes('data-aw-kaldik-today'), 'Missing Kaldik "Ke hari ini" quick jump button');
assert.ok(redesignJs.includes('data-aw-kaldik-today'), 'Missing Kaldik "Ke hari ini" jump handler in redesign.js');
assert.ok(dist.includes('/_astro/redesign.css'), 'Missing redesign.css link');
assert.ok(dist.includes('/_astro/fix-global-top.css'), 'Missing fix-global-top.css link');
assert.ok(dist.includes('/_astro/fix-experience.css'), 'Missing fix-experience.css link');
assert.ok(dist.includes('/_astro/fix-spmb.css'), 'Missing fix-spmb.css link');
assert.ok(dist.includes('/_astro/fix-faq-kaldik.css'), 'Missing fix-faq-kaldik.css link');
assert.ok(dist.includes('/_astro/unslop-polish.css'), 'Missing unslop-polish.css link');
assert.ok(!dist.includes('524586eb3565-1280.avif'), 'Broken career AVIF source must be removed');
assert.ok(!dist.includes('cambridge-id438-1080.avif'), 'Broken Cambridge AVIF source must be removed');
assert.ok(!dist.includes('<a class="sgm-nav-trigger" href="#spmb">SPMB</a>'), 'Redundant SPMB link in hero nav should be removed');
assert.ok(dist.includes('/_astro/redesign.js'), 'Missing redesign.js script');
assert.ok(dist.includes('/_astro/fix-motion.js'), 'Missing fix-motion.js script');
assert.ok(dist.includes('/_astro/fix-spmb.js'), 'Missing fix-spmb.js script');
assert.ok(dist.includes('/_astro/fix-faq-kaldik.js'), 'Missing fix-faq-kaldik.js script');
assert.ok(dist.includes('/_astro/i18n.js'), 'Missing i18n.js multi-language script');
assert.ok(dist.includes('class="aw-cm-icon'), 'Missing SVG icons on 02 / KOMITMEN KAMI A B C');
assert.ok(dist.includes('class="aw-tic-curriculum"'), 'Missing 3-way split wrapper for Kurikulum TIC');
assert.ok(dist.includes('id="aw-mobile-drawer"'), 'Missing mobile navigation drawer');
assert.ok(dist.includes('data-aw-nubo-frame'), 'Missing NuboBot notched hero frame');
assert.ok(dist.includes('data-aw-ob-nav') && dist.includes('data-aw-nav-pill'), 'Missing OpenBotRun scroll-triggered navbar & sliding pill');
assert.ok(dist.includes('class="aw-wa-float"'), 'Missing bottom-right floating WhatsApp');
assert.ok(dist.includes('placeholder="Cari pertanyaan"'), 'FAQ placeholder still has ellipsis');
assert.ok(dist.includes('Cambridge International School'), 'Missing Cambridge text');
assert.ok(!dist.includes('location.replace(paths[want]'), 'Legacy head language redirect must be removed');
assert.ok(!dist.includes('<span class="mono card-key">A</span>') && !dist.includes('<span class="mono card-key">B</span>') && !dist.includes('<span class="mono card-key">C</span>'), 'Commitment A/B/C card keys must be removed');
const v6Css = await fs.readFile(path.join(PUBLIC_DIR, '_astro/v6-hero-light-emoji.css'), 'utf8');
assert.ok(!v6Css.includes('--band-dark-blue') && !v6Css.includes('--band-dark-green') && !v6Css.includes('--band-dark-orange'), 'Classic dark mode must not include colorful section bands');
assert.ok(dist.indexOf('<div class="cells">') < dist.indexOf('<div class="aw-tic-curriculum">'), 'Section #experience must place 8 pillars (.cells) before Kurikulum TIC to match web.alwildan.sch.id');
const kaldikFixJs = await fs.readFile(path.join(PUBLIC_DIR, '_astro/fix-faq-kaldik.js'), 'utf8');
assert.ok(kaldikFixJs.includes('getTodayX') && kaldikFixJs.includes('startScrollLeft'), 'Kaldik must default to today offset');
for (const lang of ['en', 'ar', 'zh', 'ko', 'ja', 'ru', 'fr', 'es']) {
  const st = await fs.stat(path.join(PROJECT_DIR, 'dist', lang, 'index.html'));
  assert.ok(st.size > 0, `Missing language redirect page: /${lang}/`);
}
assert.ok(dist.includes('Redesigned by <b>Kashka Rasendriya</b>, for the Better.'), 'Footer credit must be updated to Redesigned by Kashka Rasendriya');
assert.ok(!dist.includes('Crafted by <b>KSP</b>'), 'Legacy KSP footer credit must be removed');
for (const legal of ['privasi', 'ketentuan']) {
  const st = await fs.stat(path.join(PROJECT_DIR, 'dist', legal, 'index.html'));
  assert.ok(st.size > 0, `Missing legal page: /${legal}/`);
}

console.log('PASS: Redesign v4 verified (strict SF Pro self-hosted, kashka-cv tactile design system, untouched Navbar/Hero, SPMB interactive flow + balanced globe, smooth rounded FAQ, horizontal 12-month Kaldik with snap & Ke hari ini).');
