import puppeteer from "puppeteer";
import path from "path";
import { pathToFileURL } from "url";

const browser = await puppeteer.launch({ headless: "new" });
const page = await browser.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(String(e)));
page.on("console", (m) => { if (m.type() === "error") errors.push("console: " + m.text()); });

const url = pathToFileURL(path.resolve("map-categories.html")).href;
await page.goto(url, { waitUntil: "networkidle0", timeout: 15000 });

// Click Iowa → modal → wait for image
await page.click(".state-group[data-state='IA']");
await page.waitForSelector(".modal-backdrop.open");
await new Promise((r) => setTimeout(r, 3000)); // let Wikipedia load
const imgCount = await page.$$eval(".modal .statue-card img", (els) => els.length);
const imgSrcs = await page.$$eval(".modal .statue-card img", (els) => els.map(e => e.src));
console.log("modal img count:", imgCount);
imgSrcs.forEach((s) => console.log("  img:", s));

if (errors.length) {
  console.log("\nErrors:");
  errors.forEach((e) => console.log("  -", e));
}

await browser.close();
process.exit(errors.length || imgCount === 0 ? 1 : 0);
