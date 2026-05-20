import puppeteer from "puppeteer";
const b = await puppeteer.launch({ headless: "new" });
const p = await b.newPage();
await p.setViewport({ width: 1400, height: 1100 });
await p.goto("http://localhost:8765/info.html", { waitUntil: "networkidle0" });
await new Promise((r) => setTimeout(r, 2500));
await p.screenshot({ path: "test/screenshots/info-updated.png", fullPage: true });
await b.close();
console.log("done");
