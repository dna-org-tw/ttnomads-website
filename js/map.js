(() => {
  const list = document.querySelector("[data-places]");
  const countEl = document.querySelector("[data-place-count]");
  const search = document.querySelector("[data-search]");
  const chips = document.querySelectorAll("[data-layer]");
  if (!list) return;

  const lang = document.documentElement.lang === "en" ? "en" : "zh";
  const labels = {
    ttnomads: { zh: "社群收錄", en: "Community picks" },
    friendly: { zh: "遠距工作友善", en: "Work-friendly" },
    meetup: { zh: "認識人的場地", en: "Meet people" },
    more: { zh: "旅居生活推薦", en: "Local-life picks" },
  };
  const copy = {
    zh: { all: "全部", open: "地圖", n: (n) => `${n} 處` },
    en: { all: "All", open: "Map", n: (n) => `${n} places` },
  }[lang];

  let data = { layers: [] };
  let layer = "all";
  let q = "";

  const mapsLink = (p) => {
    if (p.lat && p.lng) {
      return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.lat + "," + p.lng)}`;
    }
    if (p.address) {
      return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.address)}`;
    }
    return "";
  };

  const flatten = () => {
    const rows = [];
    for (const l of data.layers) {
      for (const p of l.places) rows.push({ ...p, layer: l.id });
    }
    return rows;
  };

  const render = () => {
    const rows = flatten().filter((p) => {
      if (layer !== "all" && p.layer !== layer) return false;
      if (!q) return true;
      const hay = `${p.name} ${p.address} ${p.region} ${p.type} ${p.intro}`.toLowerCase();
      return hay.includes(q);
    });
    list.replaceChildren();
    rows.slice(0, 120).forEach((p) => {
      const item = document.createElement("article");
      item.className = "place";
      const href = mapsLink(p);
      const meta = [labels[p.layer]?.[lang] || p.layer, p.region, p.type, p.address]
        .filter(Boolean)
        .join(" · ");
      const box = document.createElement("div");
      const h = document.createElement("h3");
      h.textContent = p.name;
      const pEl = document.createElement("p");
      pEl.textContent = meta;
      box.append(h, pEl);
      item.appendChild(box);
      if (href) {
        const a = document.createElement("a");
        a.href = href;
        a.target = "_blank";
        a.rel = "noopener";
        a.textContent = copy.open;
        item.appendChild(a);
      }
      list.appendChild(item);
    });
    if (countEl) countEl.textContent = copy.n(rows.length);
  };

  fetch("data/map.json")
    .then((r) => r.json())
    .then((json) => {
      data = json;
      render();
    })
    .catch(() => {
      if (countEl) countEl.textContent = lang === "en" ? "Map data could not load." : "地圖資料讀取失敗。";
    });

  chips.forEach((btn) => {
    btn.addEventListener("click", () => {
      layer = btn.getAttribute("data-layer") || "all";
      chips.forEach((b) => b.classList.toggle("is-on", b === btn));
      render();
    });
  });
  search?.addEventListener("input", () => {
    q = search.value.trim().toLowerCase();
    render();
  });
})();
