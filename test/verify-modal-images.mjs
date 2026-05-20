// Robustly verify that opening modals for a sample of states actually loads images.
import puppeteer from "puppeteer";
import fs from "fs";
import path from "path";

const BASE = "http://localhost:8765";
const OUT = "test/screenshots";
fs.mkdirSync(OUT, { recursive: true });

const browser = await puppeteer.launch({ headless: "new" });
const page = await browser.newPage();
await page.setViewport({ width: 1500, height: 1100 });
await page.goto(BASE + "/map-categories.html", { waitUntil: "networkidle0" });

// Test a representative set: AOC overrides, Commons overrides, summary thumbs.
const tests = ["FL", "VA", "AR", "MO", "NV", "NC", "UT", "IA", "HI", "AL"];
const broken = [];

for (const state of tests) {
  try {
    // Use evaluate to fire the click programmatically — avoids viewport/coord issues.
    await page.evaluate((st) => {
      const el = document.querySelector(`.state-group[data-state='${st}']`);
      if (el) el.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    }, state);
    await page.waitForSelector(".modal-backdrop.open", { timeout: 5000 });
    await new Promise((r) => setTimeout(r, 2500)); // images load
    const result = await page.$$eval(".modal .statue-card", (cards) => cards.map((c) => ({
      name: c.querySelector("h3").textContent,
      hasImg: !!c.querySelector("img"),
      imgLoaded: c.querySelector("img") && c.querySelector("img").complete && c.querySelector("img").naturalWidth > 0,
      imgSrc: c.querySelector("img") ? c.querySelector("img").src : null,
      placeholderText: c.querySelector(".img-placeholder") ? c.querySelector(".img-placeholder").textContent.trim() : null
    })));
    result.forEach((r) => {
      const status = r.imgLoaded ? "OK" : (r.hasImg ? "IMG-FAILED" : "PLACEHOLDER");
      console.log("  " + state, r.name, "→", status, r.imgSrc ? `(${r.imgSrc.slice(0, 80)}...)` : (r.placeholderText || ""));
      if (!r.imgLoaded) broken.push({ state, ...r });
    });
    if (state === "FL" || state === "UT" || state === "VA") {
      await page.screenshot({ path: path.join(OUT, `modal-${state}.png`), fullPage: false });
    }
    await page.evaluate(() => document.querySelector(".modal-close").click());
    await new Promise((r) => setTimeout(r, 200));
  } catch (e) {
    console.log("  " + state, "ERROR:", String(e).slice(0, 100));
    broken.push({ state, error: String(e) });
  }
}
console.log("\nBroken: " + broken.length);
await browser.close();
