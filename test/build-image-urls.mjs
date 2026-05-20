// Final resolver: produces a state+name → image-URL mapping for all 100 statues.
//
// Sources (in priority order):
//   1) Explicit override (Commons file or AOC URL) — used for 8 statues where
//      the heuristic resolver picked the wrong file or no file at all.
//   2) Wikipedia REST summary thumbnail.
//   3) Wikipedia article-image fallback (already resolved in test/statue-images.json).

import fs from "fs";

const UA = "StatuaryWebsiteBuilder/1.0 (mcmuffincow@gmail.com)";

// Explicit overrides — keyed by "STATE|Name".
// AOC URLs go straight in; Commons file titles get resolved to a 500px thumb URL.
const overrides = {
  "AR|Johnny Cash":            { commons: "File:U.S. Capitol Johnny Cash Statue.jpg" },
  "FL|Mary McLeod Bethune":    { url: "https://www.aoc.gov/sites/default/files/2023-01/20230119_Bethune.jpg" },
  "MO|Harry S. Truman":        { commons: "File:U.S. Capitol Harry S. Truman Statue.jpg" },
  "NE|Willa Cather":           { commons: "File:U.S. Capitol Willa Cather Statue.jpg" },
  "NV|Sarah Winnemucca":       { commons: "File:U.S. Capitol Sarah Winnemucca Statue.jpg" },
  "NC|Billy Graham":           { commons: "File:U.S. Capitol Billy Graham Jr. Statue.jpg" },
  "UT|Martha Hughes Cannon":   { commons: "File:U.S. Capitol Dr. Martha Hughes Cannon Statue.jpg" },
  "VA|Barbara Rose Johns":     { url: "https://www.aoc.gov/sites/default/files/2025-12/20251222_JOHNS-1333w.jpg" },
  "NM|Po'pay":                 { commons: "File:U.S. Capitol Po’pay Statue.jpg" } // curly apostrophe in filename
};

async function commonsThumb(fileTitle, width = 500) {
  const url = "https://en.wikipedia.org/w/api.php?action=query&titles=" +
    encodeURIComponent(fileTitle) +
    "&prop=imageinfo&iiprop=url&iiurlwidth=" + width +
    "&format=json&formatversion=2";
  const r = await fetch(url, { headers: { "User-Agent": UA, Accept: "application/json" } });
  if (!r.ok) return null;
  const j = await r.json();
  const p = j.query && j.query.pages && j.query.pages[0];
  if (!p || !p.imageinfo || !p.imageinfo[0]) return null;
  return p.imageinfo[0].thumburl || p.imageinfo[0].url || null;
}

const existing = JSON.parse(fs.readFileSync("test/statue-images.json", "utf-8"));

const out = {};
for (const entry of existing) {
  const key = entry.state + "|" + entry.name;
  const override = overrides[key];
  let url = null;
  let source = null;

  if (override) {
    if (override.url) {
      url = override.url;
      source = "aoc";
    } else if (override.commons) {
      url = await commonsThumb(override.commons);
      source = "commons-override";
    }
  } else if (entry.url) {
    url = entry.url;
    source = entry.source;
  }

  out[key] = { url, source };
  console.log(entry.state, entry.name, "→", source || "MISS", url ? "" : "(NO URL)");
}

fs.writeFileSync("test/final-statue-images.json", JSON.stringify(out, null, 2));
const missing = Object.keys(out).filter((k) => !out[k].url);
console.log("\nDONE. Misses:", missing.length, missing.length ? missing : "");
