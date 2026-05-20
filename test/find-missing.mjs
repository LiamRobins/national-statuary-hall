// Search Wikimedia Commons for the residual problem statues.
//
// Targets: statues either not resolved by the main script OR resolved to a
// clearly wrong image (Statue of Liberty, Michelangelo's David, a bio portrait).

const UA = "StatuaryWebsiteBuilder/1.0 (mcmuffincow@gmail.com)";
const targets = [
  "Johnny Cash statue Capitol Arkansas",
  "Mary McLeod Bethune statue Capitol Florida",
  "Martha Hughes Cannon statue Capitol Utah",
  "Harry Truman statue Capitol",
  "Willa Cather statue Capitol",
  "Sarah Winnemucca statue Capitol",
  "Billy Graham statue Capitol",
  "Barbara Rose Johns statue Capitol"
];

for (const q of targets) {
  const url = "https://commons.wikimedia.org/w/api.php?action=query&list=search&srsearch=" +
    encodeURIComponent(q) + "&srnamespace=6&srlimit=8&format=json&formatversion=2";
  const r = await fetch(url, { headers: { "User-Agent": UA, Accept: "application/json" } });
  const j = await r.json();
  console.log("\n=== " + q + " ===");
  (j.query.search || []).forEach((h) => console.log("  ", h.title));
}
