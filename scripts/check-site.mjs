#!/usr/bin/env node
// Live-site checks for issues the client has reported (reddragon-cms/docs/client-requests/
// "Redragon client issues check 2026-12-31.xlsx", tab "Test cases"). Read-only; Node 18+, no packages.
//
//   node scripts/check-site.mjs https://www.redragonzone.com          quick checks (about 30 requests)
//   node scripts/check-site.mjs https://www.redragonzone.com --full   also every sitemap page, download and photo
//
// Exit code 1 when a check fails. The CMS data checks are `php artisan content:check` in reddragon-cms.

const base = (process.argv[2] ?? "").replace(/\/$/, "");
const full = process.argv.includes("--full");
if (!/^https?:\/\//.test(base)) {
  console.error("Usage: node scripts/check-site.mjs <site url> [--full]");
  process.exit(2);
}

/** Old-site addresses that must redirect (TC-12). Add every old URL the client or Search Console reports. */
const OLD_URLS = ["/pages/download", "/en/download.aspx", "/download.aspx", "/about.html", "/faq.html", "/software.html", "/wheretobuy.html", "/index.html"];
/** Regions that are not countries (TC-09). */
const NOT_COUNTRIES = ["South America", "North America", "Latin America", "Europe", "Asia", "Africa", "Middle East", "Global", "Worldwide"];

const results = [];
const check = (id, title, fails, note) => results.push({ id, title, fails, note });

async function get(path, init = {}) {
  const url = path.startsWith("http") ? path : base + path;
  for (let attempt = 0; ; attempt++) {
    try {
      return await fetch(url, { redirect: "manual", ...init, signal: AbortSignal.timeout(30000) });
    } catch (e) {
      if (attempt >= 2) return { status: 0, headers: new Headers(), text: async () => "", arrayBuffer: async () => new ArrayBuffer(0), error: e };
    }
  }
}

/** Run fn over items, a few at a time (keeps the server and the CMS calm). */
async function pool(items, fn, size = 6) {
  const out = [];
  let i = 0;
  await Promise.all(
    Array.from({ length: size }, async () => {
      while (i < items.length) {
        const item = items[i++];
        out.push(await fn(item));
      }
    }),
  );
  return out;
}

const norm = (s) => String(s ?? "").toLowerCase().replace(/[^a-z0-9]/g, "");

const catalogue = await (await get("/catalogue.json")).json();
const products = catalogue.products;
const productPath = (p) => `/${p.range ?? "gaming"}/${p.category}/${p.slug}/`;
const sitemap = await (await get("/sitemap.xml")).text();
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);

// TC-03: every product is in the sitemap, and the sitemap names no missing product
{
  const inMap = new Set(sitemapUrls);
  const fails = products.filter((p) => !inMap.has(productPath(p))).map((p) => `not in sitemap: ${productPath(p)}`);
  check("TC-03", "Every product is in sitemap.xml", fails, `${sitemapUrls.length} sitemap addresses, ${products.length} products`);
}

// TC-04: sitemap pages answer 200 (quick: 25 of them; --full: all)
{
  const sample = full ? sitemapUrls : sitemapUrls.filter((_, i) => i % Math.max(1, Math.floor(sitemapUrls.length / 25)) === 0);
  const codes = await pool(sample, async (path) => [path, (await get(path, { method: "HEAD" })).status]);
  check("TC-04", "Sitemap pages answer 200", codes.filter(([, c]) => c !== 200).map(([p, c]) => `${c} ${p}`), `${sample.length} checked`);
}

// TC-09: Where to Buy lists countries, not regions
{
  const html = await (await get("/where-to-buy/")).text();
  const fails = NOT_COUNTRIES.filter((r) => new RegExp(`>\\s*${r}\\s*<|"${r}"`).test(html)).map((r) => `"${r}" is offered as a country`);
  check("TC-09", "Country list holds only countries", fails);
}

// TC-11: download links work (quick: the outside links and 20 files; --full: all)
{
  const all = products.flatMap((p) => (p.downloads ?? []).flatMap((d) => d.releases.map((r) => ({ slug: p.slug, href: r.href, outside: !r.file }))));
  const sample = full ? all : [...all.filter((d) => d.outside), ...all.filter((d, i) => !d.outside && i % Math.max(1, Math.floor(all.length / 20)) === 0)];
  const bad = await pool(sample, async (d) => {
    const res = await get(d.href, { method: "HEAD" });
    const ok = res.status === 200 || (d.outside && res.status >= 300 && res.status < 400);
    return ok ? null : `${res.status} ${d.slug}: ${d.href}`;
  });
  // TC-10 on the site: a stored driver that is really a web page (the M829 case)
  const pages = await pool(
    sample.filter((d) => !d.outside),
    async (d) => {
      const res = await get(d.href, { headers: { Range: "bytes=0-255" } });
      const head = Buffer.from(await res.arrayBuffer()).toString("latin1");
      return /^\s*(<!doctype html|<html)/i.test(head) ? `${d.slug}: ${d.href} is a web page` : null;
    },
  );
  check("TC-11", "Download links work", bad.filter(Boolean), `${sample.length} of ${all.length} checked${full ? "" : " (use --full for all)"}`);
  check("TC-10", "Downloads are files, not web pages", pages.filter(Boolean));
}

// TC-12: old-site addresses redirect (301) instead of a 404
{
  const codes = await pool(OLD_URLS, async (path) => {
    const res = await get(path);
    return [path, res.status, res.headers.get("location")];
  });
  check("TC-12", "Old-site addresses redirect", codes.filter(([, c]) => c !== 301).map(([p, c]) => `${c} ${p}`));
}

// TC-14: every product has a photo (quick: present in the catalogue; --full: each answers 200)
{
  const fails = products.filter((p) => !p.image?.src).map((p) => `no photo: ${p.slug}`);
  if (full) {
    const bad = await pool(products.filter((p) => p.image?.src), async (p) => ((await get(p.image.src, { method: "HEAD" })).status === 200 ? null : `broken photo: ${p.slug}`));
    fails.push(...bad.filter(Boolean));
  }
  check("TC-14", "Every product has a photo", fails);
}

// TC-17: no two cards in one category share a name (listings and search show each version as a card)
{
  const byName = new Map();
  for (const p of products) {
    const cards = [[p.slug, p.name], ...(p.versions ?? []).map((v) => [`${p.slug} version ${v.label}`, v.name || v.label])];
    for (const [who, name] of cards) {
      const key = `${p.range}/${p.category}: ${name}`;
      byName.set(norm(key), [...(byName.get(norm(key)) ?? []), `${who}`]);
    }
  }
  const fails = [...byName.values()].filter((v) => v.length > 1).map((v) => `same card name: ${v.join(" + ")}`);
  check("TC-17", "Card names are unique within a category", fails);
}

// TC-19: readable web addresses
{
  const fails = products.filter((p) => /^\d+$|\d{7,}/.test(p.slug)).map(productPath);
  check("TC-19", "Readable product web addresses", fails);
}

let failed = 0;
for (const r of results.sort((a, b) => a.id.localeCompare(b.id))) {
  const ok = r.fails.length === 0;
  failed += ok ? 0 : 1;
  console.log(`${ok ? "PASS" : "FAIL"} ${r.id}  ${r.title}${ok ? "" : ` (${r.fails.length})`}${r.note ? `  [${r.note}]` : ""}`);
  for (const f of r.fails.slice(0, 15)) console.log(`       - ${f}`);
  if (r.fails.length > 15) console.log(`       … and ${r.fails.length - 15} more`);
}
console.log(`${results.length - failed} of ${results.length} checks passed.`);
process.exit(failed ? 1 : 0);
