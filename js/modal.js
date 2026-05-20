// Modal popup. Two statues side-by-side. Photos fetched lazily from Wikipedia REST API.

(function () {
  let modalEl, titleEl, gridEl;

  function ensureBuilt() {
    if (modalEl) return;
    modalEl = document.createElement("div");
    modalEl.className = "modal-backdrop";
    modalEl.innerHTML = `
      <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
        <div class="modal-header">
          <h2 id="modalTitle"></h2>
          <button class="modal-close" aria-label="Close">×</button>
        </div>
        <div class="statue-grid"></div>
      </div>
    `;
    document.body.appendChild(modalEl);
    titleEl = modalEl.querySelector("#modalTitle");
    gridEl = modalEl.querySelector(".statue-grid");

    modalEl.addEventListener("click", (e) => {
      if (e.target === modalEl) close();
    });
    modalEl.querySelector(".modal-close").addEventListener("click", close);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modalEl.classList.contains("open")) close();
    });
  }

  function close() {
    if (modalEl) modalEl.classList.remove("open");
  }

  // statues: array of statue objects, in display order (first → upper-right, second → lower-left)
  // stateName: the state title
  function open(stateName, statues) {
    ensureBuilt();
    titleEl.textContent = stateName;
    gridEl.innerHTML = "";

    const halfLabels = ["Upper-left half", "Lower-right half"];

    statues.forEach((s, i) => {
      const card = document.createElement("div");
      card.className = "statue-card";

      const halfTag = document.createElement("div");
      halfTag.className = "half-tag";
      halfTag.textContent = halfLabels[i] || "";

      const imgWrap = document.createElement("div");
      imgWrap.className = "img-placeholder";
      imgWrap.innerHTML = '<span class="loading">Loading photo</span>';

      const nameEl = document.createElement("h3");
      nameEl.textContent = s.name;

      const birthEl = document.createElement("p");
      birthEl.className = "birth";
      birthEl.textContent = "b. " + s.birthYear;

      const flagsEl = document.createElement("div");
      flagsEl.className = "flags";
      if (s.president)   flagsEl.innerHTML += '<span class="flag president">U.S. President</span>';
      if (s.confederate) flagsEl.innerHTML += '<span class="flag confederate">Confederate</span>';

      const chips = document.createElement("div");
      chips.className = "chips";
      s.categories.forEach((c) => {
        const cat = window.CATEGORIES[c];
        if (!cat) return;
        const span = document.createElement("span");
        span.className = "chip";
        span.style.background = cat.color;
        span.textContent = cat.label;
        chips.appendChild(span);
      });

      const notesEl = document.createElement("p");
      notesEl.className = "notes";
      notesEl.textContent = s.notes || "";

      const linkEl = document.createElement("a");
      linkEl.className = "wiki-link";
      linkEl.href = window.wikiPageUrl(s.wikiSlug);
      linkEl.target = "_blank";
      linkEl.rel = "noopener noreferrer";
      linkEl.textContent = "Read on Wikipedia →";

      card.appendChild(halfTag);
      card.appendChild(imgWrap);
      card.appendChild(nameEl);
      card.appendChild(birthEl);
      card.appendChild(flagsEl);
      card.appendChild(chips);
      card.appendChild(notesEl);
      card.appendChild(linkEl);

      gridEl.appendChild(card);

      // Statue photo: look up the curated URL by "STATE|Name".
      const photoUrl = window.STATUE_IMAGES && window.STATUE_IMAGES[s.state + "|" + s.name];
      if (photoUrl) {
        const img = document.createElement("img");
        img.alt = "Statue of " + s.name;
        img.loading = "lazy";
        img.onerror = () => { img.replaceWith(Object.assign(document.createElement("div"), { className: "img-placeholder", innerHTML: '<span>Photo failed to load</span>' })); };
        img.src = photoUrl;
        imgWrap.replaceWith(img);
      } else {
        imgWrap.innerHTML = '<span>No photo available</span>';
      }
    });

    modalEl.classList.add("open");
  }

  window.openStatueModal = open;
})();
