// Captures screenshots of the maps + modal for visual verification.

import puppeteer from "puppeteer";
import fs from "fs";
import path from "path";

const BASE = "http://localhost:8765";
const OUT = "test/screenshots";
fs.mkdirSync(OUT, { recursive: true });

const browser = await puppeteer.launch({ headless: "new" });
const page = await browser.newPage();
await page.setViewport({ width: 1400, height: 1100 });

// 1. Category map
await page.goto(BASE + "/map-categories.html", { waitUntil: "networkidle0" });
await new Promise((r) => setTimeout(r, 500));
await page.screenshot({ path: path.join(OUT, "01-map-categories.png"), fullPage: true });
console.log("captured: 01-map-categories.png");

// 2. Category map with modal open for Utah (3-cat case → Cannon)
await page.click(".state-group[data-state='UT']");
await page.waitForSelector(".modal-backdrop.open");
await new Promise((r) => setTimeout(r, 1500)); // wait for wiki images to load
await page.screenshot({ path: path.join(OUT, "02-modal-utah.png"), fullPage: true });
console.log("captured: 02-modal-utah.png");

// 3. Age map
await page.goto(BASE + "/map-age.html", { waitUntil: "networkidle0" });
await new Promise((r) => setTimeout(r, 500));
await page.screenshot({ path: path.join(OUT, "03-map-age.png"), fullPage: true });
console.log("captured: 03-map-age.png");

// 4. Age map with modal for Iowa (Norman Borlaug)
await page.click(".state-group[data-state='IA']");
await page.waitForSelector(".modal-backdrop.open");
await new Promise((r) => setTimeout(r, 1500));
await page.screenshot({ path: path.join(OUT, "04-modal-iowa.png"), fullPage: true });
console.log("captured: 04-modal-iowa.png");

// 5. Table
await page.goto(BASE + "/table.html", { waitUntil: "networkidle0" });
await new Promise((r) => setTimeout(r, 300));
await page.screenshot({ path: path.join(OUT, "05-table.png"), fullPage: true });
console.log("captured: 05-table.png");

// 6. Info page
await page.goto(BASE + "/info.html", { waitUntil: "networkidle0" });
await new Promise((r) => setTimeout(r, 2000)); // wait for all wiki images
await page.screenshot({ path: path.join(OUT, "06-info.png"), fullPage: true });
console.log("captured: 06-info.png");

// 7. Index landing
await page.goto(BASE + "/index.html", { waitUntil: "networkidle0" });
await new Promise((r) => setTimeout(r, 300));
await page.screenshot({ path: path.join(OUT, "07-index.png"), fullPage: true });
console.log("captured: 07-index.png");

await browser.close();
console.log("done");
