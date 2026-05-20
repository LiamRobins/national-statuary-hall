// table.js — sortable & filterable table of all 100 statues.

(function () {
  let sortKey = "state";
  let sortDir = 1; // 1 = ascending, -1 = descending
  let filters = { search: "", category: "", state: "", flag: "" };

  function init() {
    // Populate state filter.
    const stateSel = document.getElementById("filterState");
    const states = [...new Set(window.STATUES.map((s) => s.stateName))].sort();
    states.forEach((s) => {
      const o = document.createElement("option"); o.value = s; o.textContent = s; stateSel.appendChild(o);
    });
    // Populate category filter.
    const catSel = document.getElementById("filterCategory");
    Object.keys(window.CATEGORIES).forEach((k) => {
      const o = document.createElement("option"); o.value = k; o.textContent = window.CATEGORIES[k].label; catSel.appendChild(o);
    });

    document.getElementById("filterSearch").addEventListener("input", (e) => { filters.search = e.target.value.toLowerCase(); render(); });
    catSel.addEventListener("change", (e) => { filters.category = e.target.value; render(); });
    stateSel.addEventListener("change", (e) => { filters.state = e.target.value; render(); });
    document.getElementById("filterFlag").addEventListener("change", (e) => { filters.flag = e.target.value; render(); });

    document.querySelectorAll(".statues-table thead th[data-sort]").forEach((th) => {
      th.addEventListener("click", () => {
        const key = th.getAttribute("data-sort");
        if (sortKey === key) sortDir = -sortDir;
        else { sortKey = key; sortDir = 1; }
        render();
      });
    });

    render();
  }

  function compare(a, b) {
    const av = a[sortKey], bv = b[sortKey];
    if (typeof av === "number") return (av - bv) * sortDir;
    if (typeof av === "boolean") return ((av ? 1 : 0) - (bv ? 1 : 0)) * sortDir;
    return String(av).localeCompare(String(bv)) * sortDir;
  }

  function filterRow(s) {
    if (filters.search && !s.name.toLowerCase().includes(filters.search) &&
        !s.stateName.toLowerCase().includes(filters.search)) return false;
    if (filters.category && !s.categories.includes(filters.category)) return false;
    if (filters.state && s.stateName !== filters.state) return false;
    if (filters.flag === "president" && !s.president) return false;
    if (filters.flag === "confederate" && !s.confederate) return false;
    return true;
  }

  function render() {
    document.querySelectorAll(".statues-table thead th[data-sort]").forEach((th) => {
      const arrow = th.querySelector(".sort-arrow");
      if (arrow) arrow.textContent = th.getAttribute("data-sort") === sortKey ? (sortDir > 0 ? "▲" : "▼") : "";
    });

    const tbody = document.querySelector(".statues-table tbody");
    tbody.innerHTML = "";
    const rows = window.STATUES.filter(filterRow).sort(compare);
    document.getElementById("rowCount").textContent = rows.length + " of " + window.STATUES.length;

    rows.forEach((s) => {
      const tr = document.createElement("tr");
      tr.style.cursor = "pointer";

      const cats = s.categories.map((c) => {
        const cat = window.CATEGORIES[c];
        return cat ? `<span class="chip" style="background:${cat.color}">${cat.label}</span>` : "";
      }).join(" ");

      let flags = "";
      if (s.president)   flags += '<span class="flag president">President</span> ';
      if (s.confederate) flags += '<span class="flag confederate">Confederate</span>';

      tr.innerHTML = `
        <td>${s.stateName}</td>
        <td>${s.name}</td>
        <td class="year">${s.birthYear}</td>
        <td><div class="chips">${cats}</div></td>
        <td class="center">${flags || "—"}</td>
      `;

      tr.addEventListener("click", () => {
        const peers = window.STATUES_BY_STATE[s.state].slice().sort((a, b) => a.name.localeCompare(b.name));
        window.openStatueModal(s.stateName, peers);
      });
      tbody.appendChild(tr);
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
