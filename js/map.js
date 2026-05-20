// Map rendering. Two modes: "categories" and "age".
//
// For each state:
//   - The path is split diagonally (top-left → bottom-right).
//   - Upper-right half = first statue (alphabetical by name).
//   - Lower-left half  = second statue.
//   - Each half is colored by category (with stripes if 2 categories) or by birth year (solid).
//
// Click a state → opens the modal via window.openStatueModal.

(function () {
  const SVG_NS = "http://www.w3.org/2000/svg";

  // ── color utilities ───────────────────────────────────────────────────

  function lerp(a, b, t) { return a + (b - a) * t; }
  function hexToRgb(h) {
    h = h.replace("#", "");
    return { r: parseInt(h.substr(0, 2), 16), g: parseInt(h.substr(2, 2), 16), b: parseInt(h.substr(4, 2), 16) };
  }
  function rgbToHex(r, g, b) {
    const c = (v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0");
    return "#" + c(r) + c(g) + c(b);
  }
  // Viridis-like 5-stop ramp (perceptually decent for sequential data).
  const AGE_RAMP = ["#2c0850", "#34608b", "#38a98a", "#b8d249", "#fed976"];
  function ageColor(year, minYear, maxYear) {
    const t = (year - minYear) / (maxYear - minYear);
    const segments = AGE_RAMP.length - 1;
    const f = Math.max(0, Math.min(0.9999, t)) * segments;
    const i = Math.floor(f);
    const local = f - i;
    const a = hexToRgb(AGE_RAMP[i]);
    const b = hexToRgb(AGE_RAMP[i + 1]);
    return rgbToHex(lerp(a.r, b.r, local), lerp(a.g, b.g, local), lerp(a.b, b.b, local));
  }

  // ── SVG load ──────────────────────────────────────────────────────────

  function loadBaseSVG() {
    // Source comes from window.US_STATES_SVG (inlined in js/us-states-svg.js so
    // the page works when opened via file:// without a local server).
    const text = window.US_STATES_SVG;
    if (!text) throw new Error("US_STATES_SVG not loaded — include js/us-states-svg.js before js/map.js");
    const doc = new DOMParser().parseFromString(text, "image/svg+xml");
    return doc.documentElement;
  }

  // ── main render ───────────────────────────────────────────────────────

  // mode: "categories" | "age"
  // Async to preserve the existing .then/.catch call sites in the HTML pages.
  async function render(hostEl, mode) {
    const svg = loadBaseSVG();

    // Strip the embedded <style>. The Wikipedia SVG relied on it for state fill +
    // inter-state border strokes — we apply our own styling explicitly below.
    svg.querySelectorAll("style").forEach((n) => n.remove());

    // Make sure the SVG scales responsively. The downloaded file has width/height
    // attributes but no viewBox.
    if (!svg.getAttribute("viewBox")) {
      const w = svg.getAttribute("width") || "959";
      const h = svg.getAttribute("height") || "593";
      svg.setAttribute("viewBox", "0 0 " + w + " " + h);
    }
    svg.removeAttribute("width");
    svg.removeAttribute("height");

    // Ensure a <defs> for clip-paths / patterns we add.
    let defs = svg.querySelector("defs");
    if (!defs) {
      defs = document.createElementNS(SVG_NS, "defs");
      svg.insertBefore(defs, svg.firstChild);
    }

    // Remove DC circle/path entirely — it isn't a state in this Collection.
    svg.querySelectorAll(".dc, .dccircle, .dcline").forEach((n) => n.remove());

    // Re-apply essential strokes that the deleted <style> used to provide.
    //   - .separator1: inset-box lines around Alaska & Hawaii
    //   - dual-class river borders (e.g. "oh-wv", "ar-mo")
    svg.querySelectorAll(".separator1").forEach((n) => {
      n.setAttribute("fill", "none");
      n.setAttribute("stroke", "#b0b0b0");
      n.setAttribute("stroke-width", "1.5");
    });
    // Dual-class state borders use a class containing a hyphen.
    svg.querySelectorAll("path[class*='-']").forEach((n) => {
      n.setAttribute("fill", "none");
      n.setAttribute("stroke", "#ffffff");
      n.setAttribute("stroke-width", "1");
    });

    // Mount the SVG into the page so we can call getBBox().
    hostEl.innerHTML = "";
    hostEl.appendChild(svg);

    const ageRange = (() => {
      const ys = window.STATUES.map((s) => s.birthYear);
      return { min: Math.min(...ys), max: Math.max(...ys) };
    })();

    // Find every state path. They live inside <g class="state"> with class equal
    // to the lowercase state abbreviation.
    const paths = svg.querySelectorAll("path[class]");
    paths.forEach((path) => {
      const cls = path.getAttribute("class");
      if (!cls) return;
      const code = cls.trim().toUpperCase();
      const statues = window.STATUES_BY_STATE[code];
      if (!statues) return; // skip paths not matching a known state

      // Stable display order: alphabetical by name. First → upper-left.
      const ordered = statues.slice().sort((a, b) => a.name.localeCompare(b.name));

      // bbox is in path coordinates.
      const bb = path.getBBox();

      // The diagonal cuts from top-right → bottom-left (TR → BL).
      // This gives more natural splits for states like Florida (panhandle vs.
      // peninsula) and Hawaii (across the island chain rather than along it).
      //   upper-left  half: TL, TR, BL  (contains the TL corner)
      //   lower-right half: TR, BR, BL  (contains the BR corner)
      const ulPolyPts = `${bb.x},${bb.y} ${bb.x + bb.width},${bb.y} ${bb.x},${bb.y + bb.height}`;
      const lrPolyPts = `${bb.x + bb.width},${bb.y} ${bb.x + bb.width},${bb.y + bb.height} ${bb.x},${bb.y + bb.height}`;

      const ulClipId = `clip-${code}-UL`;
      const lrClipId = `clip-${code}-LR`;
      addClipPath(defs, ulClipId, ulPolyPts);
      addClipPath(defs, lrClipId, lrPolyPts);

      // Determine fills for each half.
      const fillUL = computeHalfFill(ordered[0], mode, ageRange, defs);
      const fillLR = computeHalfFill(ordered[1], mode, ageRange, defs);

      // Build a group to replace the path with two clipped copies + outline.
      const group = document.createElementNS(SVG_NS, "g");
      group.setAttribute("class", "state-group");
      group.setAttribute("data-state", code);
      const title = document.createElementNS(SVG_NS, "title");
      title.textContent = ordered.map((s) => s.name).join(" / ") + " — " + ordered[0].stateName;
      group.appendChild(title);

      // Upper-left half.
      const halfUL = path.cloneNode(false);
      halfUL.removeAttribute("class");
      halfUL.setAttribute("class", "state-half");
      halfUL.setAttribute("clip-path", `url(#${ulClipId})`);
      halfUL.setAttribute("fill", fillUL);
      halfUL.removeAttribute("stroke");
      // Lower-right half.
      const halfLR = path.cloneNode(false);
      halfLR.removeAttribute("class");
      halfLR.setAttribute("class", "state-half");
      halfLR.setAttribute("clip-path", `url(#${lrClipId})`);
      halfLR.setAttribute("fill", fillLR);
      halfLR.removeAttribute("stroke");
      // Outline on top (no fill).
      const outline = path.cloneNode(false);
      outline.removeAttribute("class");
      outline.setAttribute("class", "state-outline");
      outline.setAttribute("fill", "none");
      outline.setAttribute("stroke", "#ffffff");
      outline.setAttribute("stroke-width", "1");
      // Invisible hit area covering the whole state for clicks.
      const hit = path.cloneNode(false);
      hit.removeAttribute("class");
      hit.setAttribute("class", "state-hit");
      hit.setAttribute("fill", "rgba(0,0,0,0)");
      hit.setAttribute("stroke", "none");

      group.appendChild(halfUL);
      group.appendChild(halfLR);
      group.appendChild(outline);
      group.appendChild(hit);

      group.addEventListener("click", () => {
        window.openStatueModal(ordered[0].stateName, ordered);
      });

      path.parentNode.replaceChild(group, path);
    });

    return svg;
  }

  function computeHalfFill(statue, mode, ageRange, defs) {
    if (mode === "age") {
      return ageColor(statue.birthYear, ageRange.min, ageRange.max);
    }
    // categories mode
    const cats = (statue.mapCategories || statue.categories);
    if (cats.length === 1) {
      return window.CATEGORIES[cats[0]].color;
    }
    // 2 categories → stripe pattern
    const c1 = cats[0], c2 = cats[1];
    const id = `stripe-${c1}-${c2}`;
    ensureStripePattern(defs, id, window.CATEGORIES[c1].color, window.CATEGORIES[c2].color);
    return `url(#${id})`;
  }

  function addClipPath(defs, id, polyPoints) {
    const cp = document.createElementNS(SVG_NS, "clipPath");
    cp.setAttribute("id", id);
    cp.setAttribute("clipPathUnits", "userSpaceOnUse");
    const poly = document.createElementNS(SVG_NS, "polygon");
    poly.setAttribute("points", polyPoints);
    cp.appendChild(poly);
    defs.appendChild(cp);
  }

  function ensureStripePattern(defs, id, colorA, colorB) {
    if (defs.querySelector(`#${CSS.escape(id)}`)) return;
    // 8px-wide pattern, 2 stripes of 4px each, rotated +45° so stripes run TL→BR
    // (the opposite diagonal from the TR→BL cut).
    const pat = document.createElementNS(SVG_NS, "pattern");
    pat.setAttribute("id", id);
    pat.setAttribute("patternUnits", "userSpaceOnUse");
    pat.setAttribute("width", "8");
    pat.setAttribute("height", "8");
    pat.setAttribute("patternTransform", "rotate(45)");
    const a = document.createElementNS(SVG_NS, "rect");
    a.setAttribute("x", "0"); a.setAttribute("y", "0");
    a.setAttribute("width", "4"); a.setAttribute("height", "8");
    a.setAttribute("fill", colorA);
    const b = document.createElementNS(SVG_NS, "rect");
    b.setAttribute("x", "4"); b.setAttribute("y", "0");
    b.setAttribute("width", "4"); b.setAttribute("height", "8");
    b.setAttribute("fill", colorB);
    pat.appendChild(a); pat.appendChild(b);
    defs.appendChild(pat);
  }

  // ── legends ──────────────────────────────────────────────────────────

  function renderCategoryLegend(hostEl) {
    hostEl.innerHTML = "";
    Object.keys(window.CATEGORIES).forEach((k) => {
      const c = window.CATEGORIES[k];
      const item = document.createElement("div");
      item.className = "item";
      item.innerHTML = `<span class="swatch" style="background:${c.color}"></span>${c.label}`;
      hostEl.appendChild(item);
    });
    const note = document.createElement("div");
    note.className = "note";
    note.textContent =
      "States are split top-right ↙ bottom-left. Upper-left half = first statue alphabetically; " +
      "lower-right half = second. Stripes (running ↘) indicate a statue belonging to two categories.";
    hostEl.appendChild(note);
  }

  function renderAgeLegend(hostEl) {
    const ys = window.STATUES.map((s) => s.birthYear);
    const min = Math.min(...ys), max = Math.max(...ys);
    hostEl.innerHTML = `
      <div style="display:flex; flex-direction:column; gap:4px;">
        <div class="gradient-bar"></div>
        <div class="gradient-labels"><span>${min}</span><span>${Math.round((min+max)/2)}</span><span>${max}</span></div>
      </div>
      <div class="note">
        States are split top-right ↙ bottom-left. Each half is colored by the birth year of that statue's subject —
        darker purple = older (16th–17th century), brighter yellow = more recent (early 20th century).
      </div>
    `;
  }

  window.StatueMap = { render, renderCategoryLegend, renderAgeLegend };
})();
