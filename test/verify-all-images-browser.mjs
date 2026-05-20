// Browser-based verification: visit every state's modal and confirm the image loads.
import puppeteer from "puppeteer";

const BASE = "http://localhost:8765";
const browser = await puppeteer.launch({ headless: "new" });
const page = await browser.newPage();
await page.setViewport({ width: 1400, height: 1100 });

await page.goto(BASE + "/map-categories.html", { waitUntil: "networkidle0" });

const states = await page.$$eval(".state-group", (els) => els.map((e) => e.getAttribute("data-state")));
console.log("Found " + states.length + " state groups");

const broken = [];
for (const state of states) {
  await page.click(`.state-group[data-state='${state}']`);
  await page.waitForSelector(".modal-backdrop.open");
  // Give images up to 6s to load.
  await new Promise((r) => setTimeout(r, 1500));
  const results = await page.$$eval(".modal .statue-card", (cards) => {
    return cards.map((c) => {
      const name = c.querySelector("h3").textContent;
      const img = c.querySelector("img");
      const placeholder = c.querySelector(".img-placeholder");
      return {
        name,
        loaded: img ? img.complete && img.naturalWidth > 0 : false,
        src: img ? img.src : null,
        hasPlaceholder: !!placeholder,
        placeholderText: placeholder ? placeholder.textContent.trim() : null
      };
    });
  });
  results.forEach((r) => {
    if (!r.loaded) {
      broken.push({ state, ...r });
      console.log("  BROKEN  ", state, r.name, "→", r.placeholderText || "(no img)");
    }
  });
  await page.click(".modal-close");
  await new Promise((r) => setTimeout(r, 100));
}

console.log("\n" + (states.length * 2 - broken.length) + "/" + (states.length * 2) + " images verified");
if (broken.length) {
  console.log("\nBroken:");
  broken.forEach((b) => console.log("  ", b.state, b.name, "→", b.src || b.placeholderText));
}

await browser.close();
process.exit(broken.length ? 1 : 0);
