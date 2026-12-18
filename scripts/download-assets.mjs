import fs from 'node:fs/promises';
import path from 'node:path';

const PROJECT_DIR = 'C:\\Users\\K\\Downloads\\Project\\Al-Wildan-Recreate';
const PUBLIC_DIR = path.join(PROJECT_DIR, 'public');
const MANIFEST_PATH = 'C:\\Users\\K\\Documents\\Obsidian Vault\\Al-Wildan\\references\\asset-manifest.txt';
const ORIGIN = 'https://web.alwildan.sch.id';

const EXTRA_URLS = [
  `${ORIGIN}/geo/campus-kab.json`,
  `${ORIGIN}/geo/campus-map.json`,
  `${ORIGIN}/logo-512.png`,
  `${ORIGIN}/social/social.json`,
];

async function downloadOne(url) {
  const parsed = new URL(url);
  const relPath = parsed.pathname.replace(/^\/+/, '');
  const dest = path.join(PUBLIC_DIR, relPath);

  try {
    const stat = await fs.stat(dest);
    if (stat.size > 0) return { url, status: 'cached', bytes: stat.size };
  } catch {
    // file does not exist yet
  }

  await fs.mkdir(path.dirname(dest), { recursive: true });

  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(url, {
        headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' },
      });
      if (!res.ok) {
        if (attempt === 3) return { url, status: `http-${res.status}`, bytes: 0 };
        continue;
      }
      const buf = Buffer.from(await res.arrayBuffer());
      await fs.writeFile(dest, buf);
      return { url, status: 'downloaded', bytes: buf.length };
    } catch (err) {
      if (attempt === 3) return { url, status: `error:${err.message}`, bytes: 0 };
    }
  }
  return { url, status: 'failed', bytes: 0 };
}

async function runPool(urls, concurrency = 8) {
  const results = [];
  let idx = 0;
  async function worker() {
    while (idx < urls.length) {
      const current = urls[idx++];
      results.push(await downloadOne(current));
    }
  }
  await Promise.all(Array.from({ length: concurrency }, worker));
  return results;
}

const rawManifest = await fs.readFile(MANIFEST_PATH, 'utf8');
const manifestUrls = rawManifest
  .split(/\r?\n/)
  .map((l) => l.trim())
  .filter((l) => l.startsWith('http'));

const allUrls = Array.from(new Set([...manifestUrls, ...EXTRA_URLS]));
console.log(`Manifest URLs: ${manifestUrls.length}, Total initial URLs: ${allUrls.length}`);

const results = await runPool(allUrls, 8);

// Inspect social.json for any additional local /social/* media assets
const socialJsonPath = path.join(PUBLIC_DIR, 'social', 'social.json');
let socialExtraResults = [];
try {
  const socialText = await fs.readFile(socialJsonPath, 'utf8');
  const socialMatches = Array.from(
    new Set(
      [...socialText.matchAll(/"(\/(?:social|media|brand)\/[^"]+)"/g)].map((m) => `${ORIGIN}${m[1]}`)
    )
  ).filter((u) => !allUrls.includes(u));
  if (socialMatches.length > 0) {
    console.log(`Found ${socialMatches.length} extra assets in social.json`);
    socialExtraResults = await runPool(socialMatches, 8);
  }
} catch {
  // social.json not present
}

const combined = [...results, ...socialExtraResults];
const failed = combined.filter((r) => r.status !== 'downloaded' && r.status !== 'cached');
const downloaded = combined.filter((r) => r.status === 'downloaded');
const cached = combined.filter((r) => r.status === 'cached');
const totalBytes = combined.reduce((sum, r) => sum + r.bytes, 0);

console.log(`Done! Downloaded: ${downloaded.length}, Cached: ${cached.length}, Failed: ${failed.length}, Total MB: ${(totalBytes / 1024 / 1024).toFixed(2)}`);
if (failed.length > 0) {
  console.error('Failed URLs:');
  for (const f of failed) console.error(`  ${f.status} ${f.url}`);
  process.exitCode = 1;
}
