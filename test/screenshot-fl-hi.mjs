// Crop close-ups of Florida and Hawaii to evaluate the new diagonal direction.
import puppeteer from "puppeteer";
import fs from "fs";
import path from "path";

const OUT = "test/screenshots";
fs.mkdirSync(OUT, { recursive: true });

const browser = await puppeteer.launch({ headless: "new" });
const page = await browser.newPage();
await page.setViewport({ width: 1400, height: 1100 });

await page.goto("http://localhost:8765/map-categories.html", { waitUntil: "networkidle0" });
await new Promise((r) => setTimeout(r, 500));

// Full map
await page.screenshot({ path: path.join(OUT, "cat-full-trbl.png"), fullPage: true });

// Florida bbox (in page coords)
const flBox = await page.$eval(".state-group[data-state='FL']", (el) => {
  const r = el.getBoundingClientRect();
  return { x: Math.max(0, r.x - 20), y: Math.max(0, r.y - 20), width: r.width + 40, height: r.height + 40 };
});
await page.screenshot({ path: path.join(OUT, "cat-fl-trbl.png"), clip: flBox });

const hiBox = await page.$eval(".state-group[data-state='HI']", (el) => {
  const r = el.getBoundingClientRect();
  return { x: Math.max(0, r.x - 20), y: Math.max(0, r.y - 20), width: r.width + 40, height: r.height + 40 };
});
await page.screenshot({ path: path.join(OUT, "cat-hi-trbl.png"), clip: hiBox });

await page.goto("http://localhost:8765/map-age.html", { waitUntil: "networkidle0" });
await new Promise((r) => setTimeout(r, 500));
await page.screenshot({ path: path.join(OUT, "age-full-trbl.png"), fullPage: true });

console.log("captured: cat-full-trbl, cat-fl-trbl, cat-hi-trbl, age-full-trbl");
await browser.close();
