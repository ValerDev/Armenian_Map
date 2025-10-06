(function () {
  const svg = document.getElementById("armenia-map");
  const regions = Array.from(svg.querySelectorAll(".region"));
  const tooltip = document.getElementById("tooltip");
  const list = document.getElementById("regions-list");
  let activeId = null;

  regions.forEach((r) => {
    const id = r.id || Math.random().toString(36).slice(2);
    const name = r.dataset.name || id;

    const btn = document.createElement("button");
    btn.textContent = name;
    btn.addEventListener("click", () => selectRegion(id));
    list.appendChild(btn);

    r.addEventListener("mouseenter", (e) => showTooltip(e, name));
    r.addEventListener("mousemove", (e) => moveTooltip(e));
    r.addEventListener("mouseleave", () => hideTooltip());

    r.addEventListener("click", (e) => {
      e.stopPropagation();
      activateRegion(id, name);
    });
  });

  document.addEventListener("click", () => {
    clearActive();
  });

  function showTooltip(e, text) {
    tooltip.style.display = "block";
    tooltip.textContent = text;
    moveTooltip(e);
  }
  function moveTooltip(e) {
    tooltip.style.left = e.clientX + "px";
    tooltip.style.top = e.clientY - 8 + "px";
  }
  function hideTooltip() {
    tooltip.style.display = "none";
  }

  function activateRegion(id, name) {
    clearActive();
    activeId = id;
    const el = document.getElementById(id);
    if (el) el.classList.add("active");

    console.log("Region clicked:", id, name);
    try {
      if (typeof window.onRegionClick === "function")
        window.onRegionClick(id, name);
    } catch (err) {
      console.error(err);
    }
  }

  function clearActive() {
    regions.forEach((r) => r.classList.remove("active"));
    activeId = null;
  }

  function selectRegion(id) {
    const el = document.getElementById(id);
    if (!el) return;
    const name = el.dataset.name || id;
    activateRegion(id, name);
    el.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  window.armeniaMap = {
    getRegions: () => regions.map((r) => ({ id: r.id, name: r.dataset.name })),
    selectRegion,
    clearActive,
  };

  window.onRegionClick = function (id, name) {
    alert("Clicked on: " + name + " (id=" + id + ")");
  };
})();
