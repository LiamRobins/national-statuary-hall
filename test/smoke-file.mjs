import puppeteer from "puppeteer";
import path from "path";
import { pathToFileURL } from "url";

const browser = await puppeteer.launch({ headless: "new" });
const page = await browser.newPage();

const errors = [];
page.on("pageerror", (e) => errors.push(String(e)));
page.on("console", (m) => { if (m.type() === "error") errors.push("console: " + m.text()); });

const url = pathToFileURL(path.resolve("map-categories.html")).href;
console.log("Loading:", url);
await page.goto(url, { waitUntil: "networkidle0", timeout: 15000 });

const groupCount = await page.$$eval(".state-group", (els) => els.length);
console.log("state-groups rendered:", groupCount);

if (errors.length) {
  console.log("\nErrors:");
  errors.forEach((e) => console.log("  -", e));
}

await browser.close();
process.exit(errors.length || groupCount !== 50 ? 1 : 0);
