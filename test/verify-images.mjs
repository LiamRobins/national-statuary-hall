// HEAD-checks every statue image URL.
import fs from "fs";

const data = JSON.parse(fs.readFileSync("test/final-statue-images.json", "utf-8"));
const UA = "StatuaryWebsiteBuilder/1.0 (mcmuffincow@gmail.com)";

let ok = 0, bad = [];
for (const [key, v] of Object.entries(data)) {
  if (!v.url) { bad.push({ key, url: null, status: "no-url" }); continue; }
  try {
    const r = await fetch(v.url, { method: "HEAD", headers: { "User-Agent": UA }, redirect: "follow" });
    if (r.ok) ok++;
    else bad.push({ key, url: v.url, status: r.status });
  } catch (e) {
    bad.push({ key, url: v.url, status: "error: " + e.message });
  }
}
console.log(ok + "/" + Object.keys(data).length + " images OK");
if (bad.length) {
  console.log("\nFailures:");
  bad.forEach((b) => console.log("  ", b.status, b.key, "→", b.url));
}
