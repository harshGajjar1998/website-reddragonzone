import { chromium } from "playwright-core";
import fs from "node:fs";
const SITE = "https://deepskyblue-alligator-608845.hostingersite.com";
const PAGES = ["/", "/gaming/", "/office/", "/gaming/keyboards/", "/gaming/mice/", "/office/combo/", "/gaming/mice/m997-ult/",
  "/gaming/keyboards/k552-kr/", "/gaming/headsets/h231w-rgb/", "/gaming/gamepads/g832/", "/office/mice/bm-4186g/", "/compare/",
  "/support/", "/support/search/?q=k552-kr", "/about-us/", "/contact-us/", "/where-to-buy/", "/blog/",
  "/blog/what-sets-redragon-switches-apart/", "/press-and-awards/", "/privacy-policy/", "/find-your-gear/", "/no-such-page/"];
const VIEWS = [[360, 740], [390, 844], [768, 1024], [1024, 768], [1280, 800], [1440, 900], [1920, 1080]];
const only = process.argv[2] ? process.argv[2].split(",") : null;

const audit = () => {
  const W = innerWidth, out = { overflow: [], overlap: [], clipped: [], images: [] };
  const live = (el) => el.getBoundingClientRect().width > 1 && !el.closest(".sr-only") && !el.closest('[aria-hidden="true"],[inert],[hidden]') && el.checkVisibility({ opacityProperty: true, visibilityProperty: true });
  const sel = (el) => {
    const parts = [];
    for (let e = el; e && e !== document.body && parts.length < 4; e = e.parentElement) {
      let s = e.tagName.toLowerCase();
      if (e.id) { parts.unshift(s + "#" + e.id); break; }
      const c = [...e.classList].filter((x) => !x.includes(":") && !x.includes("[")).slice(0, 2).join(".");
      parts.unshift(c ? s + "." + c : s);
    }
    return parts.join(">");
  };
  const txt = (el) => (el.innerText || el.alt || "").trim().replace(/\s+/g, " ").slice(0, 50);
  out.scrollWidth = document.scrollingElement.scrollWidth;
  // elements sticking out sideways (not inside a clipping box)
  if (out.scrollWidth > W + 1) {
    for (const el of document.body.querySelectorAll("*")) {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || (r.right <= W + 1 && r.left >= -1)) continue;
      let clipped = false;
      for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) {
        const cs = getComputedStyle(a);
        if (cs.overflowX !== "visible") { clipped = true; break; }
      }
      if (!clipped && live(el)) out.overflow.push(`${sel(el)} [${Math.round(r.left)}..${Math.round(r.right)}] "${txt(el)}"`);
      if (out.overflow.length > 6) break;
    }
  }
  // text boxes: elements with their own text
  const boxes = [];
  for (const el of document.body.querySelectorAll("h1,h2,h3,h4,h5,h6,p,a,button,span,li,label,dt,dd,td,th,figcaption,strong,small")) {
    const own = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    if (!own || !live(el)) continue;
    const range = document.createRange(); range.selectNodeContents(el);
    for (const r of range.getClientRects()) if (r.width > 2 && r.height > 4) boxes.push({ el, r });
    // clipped text (cut off, not an intentional clamp/ellipsis)
    const cs = getComputedStyle(el);
    if ((cs.overflow !== "visible" || cs.overflowY !== "visible") && cs.webkitLineClamp === "none" && cs.textOverflow !== "ellipsis"
        && (el.scrollHeight > el.clientHeight + 3 || el.scrollWidth > el.clientWidth + 3) && el.clientHeight > 0)
      out.clipped.push(`${sel(el)} "${txt(el)}" (${el.scrollWidth}x${el.scrollHeight} in ${el.clientWidth}x${el.clientHeight})`);
  }
  const seen = new Set();
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
    const a = boxes[i], b = boxes[j];
    if (a.el === b.el || a.el.contains(b.el) || b.el.contains(a.el)) continue;
    const x = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left), y = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top);
    if (x <= 2 || y <= 3) continue;
    const small = Math.min(a.r.width * a.r.height, b.r.width * b.r.height);
    if ((x * y) / small < 0.2) continue;
    const key = txt(a.el) + "|" + txt(b.el); if (seen.has(key)) continue; seen.add(key);
    out.overlap.push(`"${txt(a.el)}" ✕ "${txt(b.el)}" @y${Math.round(a.r.top + scrollY)} (${sel(a.el)} / ${sel(b.el)})`);
    if (out.overlap.length > 12) break;
  }
  for (const img of document.images) if (img.complete && img.naturalWidth === 0 && live(img)) out.images.push(img.currentSrc || img.src);
  out.zero = [];
  for (const img of document.images) {
    if (img.closest('[aria-hidden="true"],[inert],[hidden],.sr-only')) continue;
    const r = img.getBoundingClientRect(), cs = getComputedStyle(img);
    if (cs.display === "none" || cs.visibility === "hidden") continue;
    let shown = true; for (let e = img; e; e = e.parentElement) { const c = getComputedStyle(e); if (c.display === "none") { shown = false; break; } }
    if (shown && (r.width < 2 || r.height < 2)) out.zero.push(`${(img.currentSrc || img.src).split("/").pop().slice(0, 40)} ${Math.round(r.width)}x${Math.round(r.height)} (${sel(img)})`);
  }
  return out;
};

const browser = await chromium.launch({ executablePath: process.env.LOCALAPPDATA + "/ms-playwright/chromium-1228/chrome-win64/chrome.exe" });
const results = {};
const jobs = [];
for (const p of only ?? PAGES) for (const v of VIEWS) jobs.push([p, v]);
async function run([p, [w, h]]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: w < 768, hasTouch: w < 1024 });
  const page = await ctx.newPage();
  const errors = [], failed = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text().slice(0, 140)));
  page.on("pageerror", (e) => errors.push("JS: " + e.message.slice(0, 140)));
  page.on("response", (r) => r.status() >= 400 && failed.push(r.status() + " " + r.url().replace(SITE, "")));
  try {
    await page.goto(SITE + p, { waitUntil: "networkidle", timeout: 60000 });
    // scroll through so lazy images and in-view animations run
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += innerHeight * 0.8) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); } scrollTo(0, 0); });
    await page.waitForTimeout(1200);
    const r = await page.evaluate(audit);
    r.errors = [...new Set(errors)]; r.failed = [...new Set(failed)];
    (results[p] ??= {})[w] = r;
  } catch (e) { (results[p] ??= {})[w] = { fail: String(e).slice(0, 200) }; }
  await ctx.close();
  process.stderr.write(".");
}
const queue = [...jobs];
await Promise.all(Array.from({ length: 4 }, async () => { while (queue.length) await run(queue.shift()); }));
await browser.close();
fs.writeFileSync(only ? "layout-part.json" : "layout.json", JSON.stringify(results, null, 1));
console.log("\ndone", jobs.length);
