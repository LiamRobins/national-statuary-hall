// Fetches the best statue-photo URL for each of the 100 statues.
//
// Strategy per statue:
//   1) Try the summary endpoint thumbnail for the "Statue of X" article.
//   2) If no thumbnail, scan the article's images via prop=images. Filter out
//      flags/logos/icons; prefer files whose names contain "statue" + the person.
//   3) Resolve the picked filename → Wikimedia Commons thumbnail URL.
//   4) Print state, name, picked filename, thumbnail URL (or NONE).
//
// Writes the results to test/statue-images.json.

import fs from "fs";
import path from "path";

// Statue article slugs per state. Most are "Statue_of_<Name>"; the disambiguated
// ones come from the National Statuary Hall Collection master list on Wikipedia.
const slugs = [
  ["AL", "Helen Keller",                "Statue_of_Helen_Keller"],
  ["AL", "Joseph Wheeler",              "Statue_of_Joseph_Wheeler"],
  ["AK", "Bob Bartlett",                "Statue_of_Bob_Bartlett"],
  ["AK", "Ernest Gruening",             "Statue_of_Ernest_Gruening"],
  ["AZ", "Barry Goldwater",             "Statue_of_Barry_Goldwater"],
  ["AZ", "Eusebio Kino",                "Statue_of_Eusebio_Kino"],
  ["AR", "Johnny Cash",                 "Statue_of_Johnny_Cash"],
  ["AR", "Daisy Bates",                 "Statue_of_Daisy_Bates"],
  ["CA", "Ronald Reagan",               "Statue_of_Ronald_Reagan_(U.S._Capitol)"],
  ["CA", "Junípero Serra",              "Statue_of_Junípero_Serra_(U.S._Capitol)"],
  ["CO", "Florence R. Sabin",           "Statue_of_Florence_R._Sabin"],
  ["CO", "Jack Swigert",                "Statue_of_Jack_Swigert"],
  ["CT", "Roger Sherman",               "Statue_of_Roger_Sherman"],
  ["CT", "Jonathan Trumbull",           "Statue_of_Jonathan_Trumbull"],
  ["DE", "John M. Clayton",             "Statue_of_John_M._Clayton"],
  ["DE", "Caesar Rodney",               "Statue_of_Caesar_Rodney_(U.S._Capitol)"],
  ["FL", "John Gorrie",                 "Statue_of_John_Gorrie"],
  ["FL", "Mary McLeod Bethune",         "Statue_of_Mary_McLeod_Bethune_(U.S._Capitol)"],
  ["GA", "Crawford Long",               "Statue_of_Crawford_Long"],
  ["GA", "Alexander H. Stephens",       "Statue_of_Alexander_H._Stephens"],
  ["HI", "Father Damien",               "Statue_of_Father_Damien"],
  ["HI", "Kamehameha I",                "Statue_of_Kamehameha_I_(U.S._Capitol)"],
  ["ID", "William Borah",               "Statue_of_William_Borah"],
  ["ID", "George L. Shoup",             "Statue_of_George_L._Shoup"],
  ["IL", "James Shields",               "Statue_of_James_Shields_(U.S._Capitol)"],
  ["IL", "Frances Willard",             "Statue_of_Frances_Willard"],
  ["IN", "Oliver P. Morton",            "Statue_of_Oliver_P._Morton"],
  ["IN", "Lew Wallace",                 "Statue_of_Lew_Wallace"],
  ["IA", "Norman Borlaug",              "Statue_of_Norman_Borlaug"],
  ["IA", "Samuel J. Kirkwood",          "Statue_of_Samuel_J._Kirkwood"],
  ["KS", "Dwight D. Eisenhower",        "Statue_of_Dwight_D._Eisenhower_(U.S._Capitol)"],
  ["KS", "Amelia Earhart",              "Statue_of_Amelia_Earhart"],
  ["KY", "Henry Clay",                  "Statue_of_Henry_Clay_(U.S._Capitol)"],
  ["KY", "Ephraim McDowell",            "Statue_of_Ephraim_McDowell"],
  ["LA", "Huey Long",                   "Statue_of_Huey_Long"],
  ["LA", "Edward Douglass White",       "Statue_of_Edward_Douglass_White"],
  ["ME", "Hannibal Hamlin",             "Statue_of_Hannibal_Hamlin"],
  ["ME", "William King",                "Statue_of_William_King"],
  ["MD", "Charles Carroll of Carrollton","Statue_of_Charles_Carroll"],
  ["MD", "John Hanson",                 "Statue_of_John_Hanson"],
  ["MA", "Samuel Adams",                "Statue_of_Samuel_Adams"],
  ["MA", "John Winthrop",               "Statue_of_John_Winthrop_(U.S._Capitol)"],
  ["MI", "Lewis Cass",                  "Statue_of_Lewis_Cass"],
  ["MI", "Gerald Ford",                 "Statue_of_Gerald_Ford"],
  ["MN", "Henry Mower Rice",            "Statue_of_Henry_Mower_Rice"],
  ["MN", "Maria Sanford",               "Statue_of_Maria_Sanford"],
  ["MS", "Jefferson Davis",             "Statue_of_Jefferson_Davis_(U.S._Capitol)"],
  ["MS", "James Z. George",             "Statue_of_James_Z._George"],
  ["MO", "Harry S. Truman",             "Statue_of_Harry_S._Truman"],
  ["MO", "Francis Preston Blair Jr.",   "Statue_of_Francis_Preston_Blair_Jr."],
  ["MT", "Jeannette Rankin",            "Statue_of_Jeannette_Rankin"],
  ["MT", "Charles Marion Russell",      "Statue_of_Charles_Marion_Russell"],
  ["NE", "Standing Bear",               "Statue_of_Standing_Bear"],
  ["NE", "Willa Cather",                "Statue_of_Willa_Cather"],
  ["NV", "Pat McCarran",                "Statue_of_Pat_McCarran"],
  ["NV", "Sarah Winnemucca",            "Statue_of_Sarah_Winnemucca"],
  ["NH", "John Stark",                  "Statue_of_John_Stark"],
  ["NH", "Daniel Webster",              "Statue_of_Daniel_Webster_(U.S._Capitol)"],
  ["NJ", "Philip Kearny",               "Statue_of_Philip_Kearny"],
  ["NJ", "Richard Stockton",            "Statue_of_Richard_Stockton"],
  ["NM", "Dennis Chávez",               "Statue_of_Dennis_Chávez"],
  ["NM", "Po'pay",                      "Statue_of_Po'pay"],
  ["NY", "George Clinton",              "Statue_of_George_Clinton"],
  ["NY", "Robert R. Livingston",        "Statue_of_Robert_R._Livingston"],
  ["NC", "Billy Graham",                "Statue_of_Billy_Graham"],
  ["NC", "Zebulon Baird Vance",         "Statue_of_Zebulon_Baird_Vance"],
  ["ND", "John Burke",                  "Statue_of_John_Burke"],
  ["ND", "Sakakawea",                   "Statue_of_Sakakawea_(Crunelle)"],
  ["OH", "Thomas Edison",               "Statue_of_Thomas_Edison"],
  ["OH", "James A. Garfield",           "Statue_of_James_A._Garfield_(U.S._Capitol)"],
  ["OK", "Will Rogers",                 "Statue_of_Will_Rogers"],
  ["OK", "Sequoyah",                    "Statue_of_Sequoyah"],
  ["OR", "Jason Lee",                   "Statue_of_Jason_Lee"],
  ["OR", "John McLoughlin",             "Statue_of_John_McLoughlin"],
  ["PA", "Robert Fulton",               "Statue_of_Robert_Fulton"],
  ["PA", "Peter Muhlenberg",            "Statue_of_Peter_Muhlenberg"],
  ["RI", "Nathanael Greene",            "Statue_of_Nathanael_Greene_(U.S._Capitol)"],
  ["RI", "Roger Williams",              "Statue_of_Roger_Williams_(U.S._Capitol)"],
  ["SC", "John C. Calhoun",             "Statue_of_John_C._Calhoun"],
  ["SC", "Wade Hampton III",            "Statue_of_Wade_Hampton_III"],
  ["SD", "William Henry Harrison Beadle","Statue_of_William_Henry_Harrison_Beadle"],
  ["SD", "Joseph Ward",                 "Statue_of_Joseph_Ward"],
  ["TN", "Andrew Jackson",              "Statue_of_Andrew_Jackson_(U.S._Capitol)"],
  ["TN", "John Sevier",                 "Statue_of_John_Sevier"],
  ["TX", "Stephen F. Austin",           "Statue_of_Stephen_F._Austin"],
  ["TX", "Sam Houston",                 "Statue_of_Sam_Houston_(Ney)"],
  ["UT", "Martha Hughes Cannon",        "Statue_of_Martha_Hughes_Cannon"],
  ["UT", "Brigham Young",               "Statue_of_Brigham_Young"],
  ["VT", "Ethan Allen",                 "Statue_of_Ethan_Allen"],
  ["VT", "Jacob Collamer",              "Statue_of_Jacob_Collamer"],
  ["VA", "George Washington",           "Statue_of_George_Washington_(Houdon)"],
  ["VA", "Barbara Rose Johns",          "Statue_of_Barbara_Rose_Johns"],
  ["WA", "Mother Joseph Pariseau",      "Statue_of_Mother_Joseph"],
  ["WA", "Marcus Whitman",              "Statue_of_Marcus_Whitman"],
  ["WV", "John E. Kenna",               "Statue_of_John_E._Kenna"],
  ["WV", "Francis Harrison Pierpont",   "Statue_of_Francis_Harrison_Pierpont"],
  ["WI", "Robert M. La Follette",       "Statue_of_Robert_M._La_Follette"],
  ["WI", "Jacques Marquette",           "Statue_of_Jacques_Marquette"],
  ["WY", "Esther Hobart Morris",        "Statue_of_Esther_Hobart_Morris"],
  ["WY", "Washakie",                    "Statue_of_Washakie"]
];

const UA = "StatuaryWebsiteBuilder/1.0 (mcmuffincow@gmail.com)";

async function getSummaryThumb(slug) {
  const url = "https://en.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(slug);
  const r = await fetch(url, { headers: { "User-Agent": UA, Accept: "application/json" } });
  if (!r.ok) return null;
  const j = await r.json();
  if (j.thumbnail && j.thumbnail.source) {
    // Up-size the thumbnail. Wikimedia URLs include the size; replace "330px" with "500px".
    return { thumb: j.thumbnail.source.replace(/\/\d+px-/, "/500px-"), source: "summary" };
  }
  return null;
}

async function getArticleImages(slug) {
  const url = "https://en.wikipedia.org/w/api.php?action=query&prop=images&imlimit=50&format=json&formatversion=2&titles=" +
    encodeURIComponent(slug);
  const r = await fetch(url, { headers: { "User-Agent": UA, Accept: "application/json" } });
  if (!r.ok) return [];
  const j = await r.json();
  const page = j.query && j.query.pages && j.query.pages[0];
  if (!page || !page.images) return [];
  return page.images.map((x) => x.title); // ["File:Foo.jpg", ...]
}

function rankStatueImage(filenames, personName) {
  const personTokens = personName.toLowerCase().replace(/[^a-z\s]/g, "").split(/\s+/).filter((t) => t.length > 2);
  // Skip generic / icon / flag images.
  const skipRegexes = [
    /commons-logo/i, /flag of /i, /^File:Symbol /i, /khamsa/i, /WPVA/i,
    /coat of arms/i, /seal of /i, /\.svg$/i, /^File:Question_book/i, /icons?/i, /-icon/i,
    /^File:Edit-/i, /\bclass\b/i
  ];
  const candidates = filenames.filter((f) => !skipRegexes.some((re) => re.test(f)));
  // Score: +5 if "statue" in name, +3 per matching person token.
  const scored = candidates.map((f) => {
    const lc = f.toLowerCase();
    let score = 0;
    if (/statue/.test(lc)) score += 5;
    personTokens.forEach((t) => { if (lc.includes(t)) score += 3; });
    if (/capitol/.test(lc)) score += 2;
    return { f, score };
  }).sort((a, b) => b.score - a.score);
  return scored.length && scored[0].score > 0 ? scored[0].f : (candidates[0] || null);
}

async function getCommonsThumb(fileTitle) {
  // fileTitle like "File:Statue_of_Norman_Borlaug.jpg" → ask Commons for a 500px thumb
  const file = fileTitle.replace(/^File:/, "");
  const url = "https://en.wikipedia.org/w/api.php?action=query&titles=" +
    encodeURIComponent("File:" + file) +
    "&prop=imageinfo&iiprop=url&iiurlwidth=500&format=json&formatversion=2";
  const r = await fetch(url, { headers: { "User-Agent": UA, Accept: "application/json" } });
  if (!r.ok) return null;
  const j = await r.json();
  const p = j.query && j.query.pages && j.query.pages[0];
  if (!p || !p.imageinfo || !p.imageinfo[0]) return null;
  const info = p.imageinfo[0];
  return info.thumburl || info.url || null;
}

async function resolveOne(state, name, slug) {
  // Try summary first.
  const t = await getSummaryThumb(slug);
  if (t) return { state, name, slug, source: "summary", filename: null, url: t.thumb };
  // Fall back: scan article images.
  const files = await getArticleImages(slug);
  const pick = rankStatueImage(files, name);
  if (!pick) return { state, name, slug, source: "none", filename: null, url: null };
  const url = await getCommonsThumb(pick);
  return { state, name, slug, source: "images", filename: pick, url };
}

const out = [];
for (const [state, name, slug] of slugs) {
  try {
    const res = await resolveOne(state, name, slug);
    console.log(state, "|", name, "→", res.source, "|", res.url ? "OK" : "MISS", res.filename ? "(" + res.filename + ")" : "");
    out.push(res);
  } catch (e) {
    console.log(state, "|", name, "→ ERROR", String(e));
    out.push({ state, name, slug, source: "error", error: String(e) });
  }
  // Light throttle to be polite to Wikipedia.
  await new Promise((r) => setTimeout(r, 80));
}

fs.writeFileSync("test/statue-images.json", JSON.stringify(out, null, 2));
const misses = out.filter((x) => !x.url);
console.log("\nDONE. " + (out.length - misses.length) + "/" + out.length + " resolved. " + misses.length + " misses:");
misses.forEach((m) => console.log("  -", m.state, m.name));
