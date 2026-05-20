const UA = "StatuaryWebsiteBuilder/1.0 (mcmuffincow@gmail.com)";

const queries = [
  "Bethune Capitol statue",
  "Bethune Florida marble",
  "Bethune sculpture Mills",
  "Barbara Johns statue Virginia",
  "Barbara Johns Capitol",
  "Barbara Rose Johns sculpture"
];

for (const q of queries) {
  const url = "https://commons.wikimedia.org/w/api.php?action=query&list=search&srsearch=" +
    encodeURIComponent(q) + "&srnamespace=6&srlimit=10&format=json&formatversion=2";
  const r = await fetch(url, { headers: { "User-Agent": UA, Accept: "application/json" } });
  const j = await r.json();
  console.log("\n=== " + q + " ===");
  (j.query.search || []).slice(0, 6).forEach((h) => console.log("  ", h.title));
}
