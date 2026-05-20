// info.js — populates the information page with Presidents, Confederates, and notable statues.

(function () {
  function init() {
    populateList("president-list", "presidentCount", (s) => s.president);
    populateList("confederate-list", "confederateCount", (s) => s.confederate);
    populateNotable();
  }

  function populateList(listId, countId, predicate) {
    const list = document.getElementById(listId);
    const matches = window.STATUES.filter(predicate).sort((a, b) => a.birthYear - b.birthYear);
    document.getElementById(countId).textContent = matches.length;

    matches.forEach((s) => {
      const li = document.createElement("li");
      li.innerHTML = `
        <strong>${s.name}</strong> (${s.birthYear}) —
        ${s.stateName}.
        <span style="color:var(--ink-soft); font-size:13px;">${s.notes || ""}</span>
        <br/>
        <a href="${window.wikiPageUrl(s.wikiSlug)}" target="_blank" rel="noopener noreferrer" style="font-size:13px;">Wikipedia →</a>
      `;
      list.appendChild(li);
    });
  }

  function populateNotable() {
    const host = document.getElementById("notable-grid");
    window.NOTABLE.forEach((n) => {
      const statue = window.STATUES.find((s) => s.wikiSlug === n.slug && s.state === n.state);
      if (!statue) return;

      const card = document.createElement("div");
      card.className = "notable-card";

      const imgWrap = document.createElement("div");
      imgWrap.className = "img-placeholder";
      imgWrap.innerHTML = '<span class="loading">Loading</span>';

      const body = document.createElement("div");
      const cats = statue.categories.map((c) => {
        const cat = window.CATEGORIES[c];
        return cat ? `<span class="chip" style="background:${cat.color}">${cat.label}</span>` : "";
      }).join(" ");
      body.innerHTML = `
        <h3>${statue.name}</h3>
        <p class="meta">${statue.stateName} · b. ${statue.birthYear}</p>
        <div class="chips" style="margin-bottom:10px;">${cats}</div>
        <p class="blurb">${n.blurb}</p>
        <a class="wiki-link" href="${window.wikiPageUrl(statue.wikiSlug)}" target="_blank" rel="noopener noreferrer">Read on Wikipedia →</a>
      `;

      card.appendChild(imgWrap);
      card.appendChild(body);
      host.appendChild(card);

      const photoUrl = window.STATUE_IMAGES && window.STATUE_IMAGES[statue.state + "|" + statue.name];
      if (photoUrl) {
        const img = document.createElement("img");
        img.alt = "Statue of " + statue.name;
        img.loading = "lazy";
        img.onerror = () => { imgWrap.innerHTML = '<span style="color:var(--ink-soft);font-size:13px;">Photo failed to load</span>'; };
        img.src = photoUrl;
        imgWrap.replaceWith(img);
      } else {
        imgWrap.innerHTML = '<span style="color:var(--ink-soft);font-size:13px;">No photo available</span>';
      }
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
