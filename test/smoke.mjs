// Headless smoke test for the statuary site.
//   - Loads each page on a local server.
//   - Captures JS errors, failed requests, console warnings.
//   - Verifies map renders 50 state groups; modal opens & populates; table populates.

import puppeteer from "puppeteer";

const BASE = "http://localhost:8765";
const pages = [
  { url: "/index.html", checks: ["a.card"] },
  { url: "/map-categories.html", checks: [] },
  { url: "/map-age.html", checks: [] },
  { url: "/table.html", checks: [] },
  { url: "/info.html", checks: [] }
];

let failures = 0;

function fail(msg) { failures++; console.error("FAIL:", msg); }
function pass(msg) { console.log("PASS:", msg); }

const browser = await puppeteer.launch({ headless: "new" });
try {
  for (const p of pages) {
    const page = await browser.newPage();
    const errors = [];
    const failedReq = [];
    page.on("pageerror", (e) => errors.push(String(e)));
    page.on("requestfailed", (r) => failedReq.push(r.url() + " — " + r.failure().errorText));
    page.on("console", (msg) => {
      if (msg.type() === "error" || msg.type() === "warning") {
        console.log("  console." + msg.type() + ":", msg.text());
      }
    });

    await page.goto(BASE + p.url, { waitUntil: "networkidle0", timeout: 15000 });

    if (errors.length) errors.forEach((e) => fail(p.url + " page error: " + e));
    else pass(p.url + " loaded without JS errors");

    // Filter requestfailed to ignore the ones to wikipedia (cross-origin sometimes flagged)
    const realFailedReq = failedReq.filter((r) => !r.includes("wikipedia.org") && !r.includes("favicon"));
    if (realFailedReq.length) realFailedReq.forEach((r) => fail(p.url + " req failed: " + r));

    // Page-specific assertions
    if (p.url.startsWith("/map-")) {
      const groupCount = await page.$$eval(".state-group", (els) => els.length);
      if (groupCount !== 50) fail(p.url + " expected 50 state-groups, got " + groupCount);
      else pass(p.url + " rendered " + groupCount + " state groups");

      // Click one state and verify modal opens
      await page.click(".state-group[data-state='IA']");
      await page.waitForSelector(".modal-backdrop.open", { timeout: 3000 });
      const modalTitle = await page.$eval("#modalTitle", (el) => el.textContent);
      if (modalTitle !== "Iowa") fail(p.url + " modal title was '" + modalTitle + "', expected 'Iowa'");
      else pass(p.url + " modal opens for Iowa with correct title");
      const cardCount = await page.$$eval(".statue-card", (els) => els.length);
      if (cardCount !== 2) fail(p.url + " expected 2 statue cards in modal, got " + cardCount);
      else pass(p.url + " modal shows " + cardCount + " statue cards");
    }

    if (p.url === "/table.html") {
      // Wait a tick for table to populate
      await new Promise((r) => setTimeout(r, 200));
      const rowCount = await page.$$eval(".statues-table tbody tr", (els) => els.length);
      if (rowCount !== 100) fail("/table.html expected 100 rows, got " + rowCount);
      else pass("/table.html populated " + rowCount + " rows");
    }

    if (p.url === "/info.html") {
      await new Promise((r) => setTimeout(r, 200));
      const presCount = await page.$eval("#presidentCount", (el) => el.textContent);
      const confCount = await page.$eval("#confederateCount", (el) => el.textContent);
      if (presCount !== "7") fail("info: presidentCount = " + presCount);
      else pass("info: 7 presidents listed");
      if (confCount !== "7") fail("info: confederateCount = " + confCount);
      else pass("info: 7 confederates listed");
      const notableCount = await page.$$eval(".notable-card", (els) => els.length);
      if (notableCount !== 9) fail("info: notable count = " + notableCount);
      else pass("info: 9 notable cards");
    }

    await page.close();
  }
} finally {
  await browser.close();
}

console.log("\n" + (failures ? "FAILED (" + failures + " failures)" : "ALL CHECKS PASSED"));
process.exit(failures ? 1 : 0);
